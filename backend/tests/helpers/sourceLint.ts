import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

/**
 * Manba kodini statik tekshirish (R-SEC-06, R-SEC-07): TypeScript AST bo'yicha, regex emas.
 * Qoidalar ataylab sodda va qat'iy; istisno kerak bo'lsa — kodni xavfsiz shaklga keltirish afzal.
 */

export interface Violation {
  file: string;
  line: number;
  text: string;
  reason: string;
}

export function listTsFiles(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listTsFiles(p));
    else if (p.endsWith('.ts') && !p.endsWith('.d.ts')) out.push(p);
  }
  return out;
}

const parse = (file: string, source: string) =>
  ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function at(sf: ts.SourceFile, node: ts.Node, reason: string): Violation {
  return {
    file: sf.fileName,
    line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1,
    text: node.getText(sf).replace(/\s+/g, ' ').slice(0, 120),
    reason,
  };
}

function walk(node: ts.Node, fn: (n: ts.Node) => void): void {
  fn(node);
  node.forEachChild((c) => walk(c, fn));
}

function rootIdentifier(e: ts.Expression): ts.Identifier | null {
  let cur: ts.Expression = e;
  while (
    ts.isPropertyAccessExpression(cur) ||
    ts.isElementAccessExpression(cur) ||
    ts.isNonNullExpression(cur) ||
    ts.isParenthesizedExpression(cur) ||
    ts.isAsExpression(cur)
  ) {
    cur = cur.expression;
  }
  return ts.isIdentifier(cur) ? cur : null;
}

/** Identifikator o'rab turgan funksiyaning parametri bo'lsa — true (tashqaridan kelgan qiymat). */
function isFunctionParameter(id: ts.Identifier): boolean {
  for (let p: ts.Node | undefined = id.parent; p; p = p.parent) {
    if (ts.isFunctionLike(p)) {
      for (const param of p.parameters) {
        let hit = false;
        walk(param.name, (n) => {
          if (ts.isIdentifier(n) && n.text === id.text) hit = true;
        });
        if (hit) return true;
      }
    }
  }
  return false;
}

// ─────────────────────────────── R-SEC-06: SQL ───────────────────────────────

/** SQL kalit so'zlari (katta harf — kod konvensiyasi; o'zbekcha xabarlar bilan adashmasligi uchun). */
const SQL_KEYWORDS =
  /\b(SELECT|INSERT INTO|UPDATE|DELETE FROM|WHERE|JOIN|ORDER BY|GROUP BY|VALUES|RETURNING|ILIKE|LIMIT|OFFSET)\b/;
/** Qiymat o'rni: interpolatsiyadan oldin taqqoslash operatori (masalan `name = '${x}'`). */
const VALUE_POSITION = /(=|<>|!=|<|>|\bLIKE|\bILIKE|\bIN\s*\(|\bANY\s*\()\s*'?%?$/i;
/** Foydalanuvchi kiritmasini tashiydigan odatiy nomlar — SQL matniga to'g'ridan-to'g'ri qo'shilmaydi. */
const TAINTED =
  /^(input|body|req|request|q|query|params|filter|filters|opts|options|dto|data|payload|args|user|actor|meta|file)$/;

function sqlFragmentProblem(e: ts.Expression): string | null {
  if (ts.isParenthesizedExpression(e) || ts.isNonNullExpression(e) || ts.isAsExpression(e))
    return sqlFragmentProblem(e.expression);
  if (
    ts.isStringLiteral(e) ||
    ts.isNoSubstitutionTemplateLiteral(e) ||
    ts.isNumericLiteral(e) ||
    ts.isTemplateExpression(e) // ichki shablon o'zi alohida tekshiriladi
  )
    return null;
  if (ts.isConditionalExpression(e))
    return sqlFragmentProblem(e.whenTrue) ?? sqlFragmentProblem(e.whenFalse);
  if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.PlusToken)
    return sqlFragmentProblem(e.left) ?? sqlFragmentProblem(e.right);
  if (ts.isCallExpression(e)) {
    // `parts.join(' AND ')` — massiv elementlari o'z shablonlari sifatida tekshiriladi
    if (ts.isPropertyAccessExpression(e.expression) && e.expression.name.text === 'join')
      return sqlFragmentProblem(e.expression.expression);
    // Tayyor bo'lak ustida literal argumentli metod (`scope.replace('a', 'b')`)
    if (
      ts.isPropertyAccessExpression(e.expression) &&
      e.arguments.every((a) => ts.isStringLiteral(a) || ts.isNoSubstitutionTemplateLiteral(a))
    )
      return sqlFragmentProblem(e.expression.expression);
    // Fragment qaytaruvchi yordamchi (uning shablonlari alohida tekshiriladi)
    if (ts.isIdentifier(e.expression) && !TAINTED.test(e.expression.text)) return null;
    return `chaqiruv natijasi SQL matniga qo'shilgan: ${e.expression.getText()}`;
  }
  if (ts.isIdentifier(e)) {
    if (TAINTED.test(e.text)) return `kiritma nomi SQL matniga qo'shilgan: ${e.text}`;
    if (isFunctionParameter(e)) return `funksiya parametri SQL matniga qo'shilgan: ${e.text}`;
    return null;
  }
  if (ts.isPropertyAccessExpression(e) || ts.isElementAccessExpression(e)) {
    const root = rootIdentifier(e);
    if (!root) return `murakkab ifoda SQL matniga qo'shilgan`;
    if (TAINTED.test(root.text) || isFunctionParameter(root))
      return `tashqi qiymat SQL matniga qo'shilgan: ${e.getText()}`;
    return null;
  }
  return `ruxsat etilmagan ifoda SQL matniga qo'shilgan (${ts.SyntaxKind[e.kind]})`;
}

/** SQL bo'lagi yig'iladigan massiv nomlari (`where.push(...)`). */
const SQL_ARRAYS = /^(where|wheres|whereClauses|conditions|conds|clauses|updates|sets|filters|joins|sqlParts)$/;
/** SQL matni saqlanadigan o'zgaruvchi nomlari. */
const SQL_VARS = /(sql|where|from|clause|select|query)/i;

/** Shablon SQL'ga boradigan joydami: `query()` argumenti, SQL massiviga push, `add((i) => ...)`, SQL o'zgaruvchisi. */
function inSqlContext(node: ts.Node): boolean {
  let child: ts.Node = node;
  let p = node.parent;
  while (p && (ts.isParenthesizedExpression(p) || ts.isAsExpression(p))) {
    child = p;
    p = p.parent;
  }
  if (!p) return false;
  if (ts.isCallExpression(p) && p.arguments.includes(child as ts.Expression)) {
    const callee = p.expression;
    if (ts.isIdentifier(callee) && callee.text === 'query') return true;
    if (ts.isPropertyAccessExpression(callee)) {
      if (callee.name.text === 'query') return true;
      if (
        callee.name.text === 'push' &&
        ts.isIdentifier(callee.expression) &&
        SQL_ARRAYS.test(callee.expression.text)
      )
        return true;
    }
  }
  if (ts.isArrowFunction(p) && p.body === child) {
    const call = p.parent;
    if (call && ts.isCallExpression(call) && ts.isIdentifier(call.expression))
      return call.expression.text === 'add';
  }
  if (ts.isVariableDeclaration(p) && ts.isIdentifier(p.name)) return SQL_VARS.test(p.name.text);
  return false;
}

/**
 * SQL shablonlarida `${...}` faqat: `$${n}` parametr o'rni yoki tayyor SQL bo'lagi (konstanta, lokal o'zgaruvchi,
 * `.join()`, literal shartli ifoda). Funksiya parametri yoki kiritma (`input.x`, `q.x`, `req.x`...) — xato.
 */
export function lintSqlSource(file: string, source: string): Violation[] {
  const sf = parse(file, source);
  const out: Violation[] = [];
  walk(sf, (node) => {
    if (!ts.isTemplateExpression(node)) return;
    const literals = [node.head.text, ...node.templateSpans.map((s) => s.literal.text)];
    const placeholders = node.templateSpans.map((_, i) => literals[i]!.endsWith('$'));
    const sqlish =
      SQL_KEYWORDS.test(literals.join(' ')) || placeholders.some(Boolean) || inSqlContext(node);
    if (!sqlish) return;
    node.templateSpans.forEach((span, i) => {
      if (placeholders[i]) return; // `$${values.length}` — parametr raqami
      if (VALUE_POSITION.test(literals[i]!)) {
        out.push(at(sf, span.expression, 'qiymat o‘rnida interpolatsiya — $N parametr ishlating'));
        return;
      }
      const problem = sqlFragmentProblem(span.expression);
      if (problem) out.push(at(sf, span.expression, problem));
    });
  });
  return out;
}

// ─────────────────────────────── R-SEC-07: log ───────────────────────────────

const LOG_METHODS = /^(error|warn|info|http|verbose|debug|silly|log)$/;
/** Logga tushmasligi kerak bo'lgan nomlar (identifikator yoki xususiyat). */
const SENSITIVE =
  /^(password|passwordHash|password_hash|newPassword|token|accessToken|refreshToken|refresh_token|access_token|tokenHash|token_hash|secret|apiKey|api_key|authorization|cookie|cookies|headers|body|buffer|content|extracted_text|extractedText|initData|botToken|prompt|chunkText|chunk_text|result_json|resultJson)$/i;

function isLoggerCall(node: ts.CallExpression): boolean {
  const callee = node.expression;
  if (!ts.isPropertyAccessExpression(callee) || !LOG_METHODS.test(callee.name.text)) return false;
  const target = callee.expression;
  const name = ts.isIdentifier(target)
    ? target.text
    : ts.isPropertyAccessExpression(target)
      ? target.name.text
      : '';
  return /^(logger|log|defaultLogger)$/i.test(name);
}

/** `logger.*(...)` argumentlarida body/sarlavha/parol/token/hujjat mazmuniga ishora — xato. */
export function lintLogSource(file: string, source: string): Violation[] {
  const sf = parse(file, source);
  const out: Violation[] = [];
  walk(sf, (node) => {
    if (!ts.isCallExpression(node) || !isLoggerCall(node)) return;
    for (const arg of node.arguments) {
      walk(arg, (n) => {
        // Matn ichidagi so'zlar emas — faqat kod: identifikator, xususiyat va obyekt kalitlari
        let name: string | null = null;
        if (ts.isIdentifier(n)) name = n.text;
        else if (ts.isPropertyAssignment(n) && ts.isIdentifier(n.name)) name = n.name.text;
        if (name && SENSITIVE.test(name)) out.push(at(sf, n, `sezgir qiymat logga: ${name}`));
        if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
          const m = n.expression.name.text;
          if (m === 'get' || m === 'header')
            out.push(at(sf, n, 'so‘rov sarlavhasi logga'));
        }
      });
    }
  });
  return out;
}
