import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { testApp } from './helpers/app.js';
import { lintLogSource, lintSqlSource, listTsFiles, type Violation } from './helpers/sourceLint.js';

/**
 * R-SEC-06: SQL faqat parametrlashtirilgan — shablonga `${...}` orqali faqat `$N` o'rni yoki tayyor SQL bo'lagi.
 * R-SEC-07: sirlar logga yozilmaydi — `logger.*` argumentlarida body/sarlavha/parol/token/hujjat mazmuni yo'q.
 * Ikkalasi ham butun `src/` bo'yicha statik (AST) tekshiruv; linterning o'zi ham yomon/yaxshi namunalarda sinaladi.
 */

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');
const files = listTsFiles(SRC);
const fmt = (v: Violation[]) =>
  v.map((x) => `${path.relative(SRC, x.file)}:${x.line} ${x.reason} — ${x.text}`);

describe('R-SEC-06: SQL shablonlari', () => {
  it('linter foydalanuvchi qiymatini SQL matniga qo‘shishni ushlaydi', () => {
    const bad = `
      export async function f(input: { name: string }, q: { sort: string }, column: string) {
        await query(\`SELECT * FROM users WHERE name = '\${input.name}'\`);
        await query(\`SELECT * FROM users ORDER BY \${q.sort}\`);
        await query(\`SELECT \${column} FROM users\`);
        where.push(\`u.email = \${input.name}\`);
        where.push(\`u.full_name ILIKE '%\${q.sort}%'\`);
      }`;
    expect(lintSqlSource('bad.ts', bad)).toHaveLength(5);
  });

  it('linter tayyor bo‘laklar va $N o‘rinlarini o‘tkazadi', () => {
    const good = `
      const SELECT_COLS = 'id, name';
      export async function f(companyId: string, q: { search?: string; lock?: boolean }) {
        const where = ['company_id = $1'];
        const values: unknown[] = [companyId];
        if (q.search) { values.push(\`%\${q.search}%\`); where.push(\`name ILIKE $\${values.length}\`); }
        const whereSql = where.join(' AND ');
        await query(\`SELECT \${SELECT_COLS} FROM t WHERE \${whereSql} LIMIT $\${values.length + 1}\${q.lock ? ' FOR UPDATE' : ''}\`, values);
        throw new Error(\`Bu nom allaqachon mavjud: \${q.search}\`);
      }`;
    expect(fmt(lintSqlSource('good.ts', good))).toEqual([]);
  });

  it('src/ dagi barcha SQL shablonlari faqat parametrlashtirilgan', () => {
    const violations = files.flatMap((f) => lintSqlSource(f, fs.readFileSync(f, 'utf8')));
    expect(fmt(violations)).toEqual([]);
    expect(files.length).toBeGreaterThan(100);
  });
});

describe('R-SEC-07: loglarda sirlar yo‘q', () => {
  it('linter body/sarlavha/parol/token/mazmunni ushlaydi', () => {
    const bad = `
      logger.info('login', { body: req.body });
      logger.warn('x', { auth: req.get('authorization') });
      logger.error('y', { password });
      this.logger.debug('z', { token: t, content: file.content });`;
    const v = lintLogSource('bad.ts', bad);
    expect(v.length).toBeGreaterThanOrEqual(5);
  });

  it('linter metama’lumotni o‘tkazadi', () => {
    const good = `
      logger.info('AI ekstraksiya', { extractionId: id, companyId, status: o.status });
      logger.error('xato', { err, requestId: req.id });
      logger.info("TELEGRAM_BOT_TOKEN berilmagan");`;
    expect(fmt(lintLogSource('good.ts', good))).toEqual([]);
  });

  it('src/ dagi barcha logger chaqiruvlarida sezgir ma’lumot yo‘q', () => {
    const violations = files.flatMap((f) => lintLogSource(f, fs.readFileSync(f, 'utf8')));
    expect(fmt(violations)).toEqual([]);
  });

  it('ishlayotgan ilova: parol va token HTTP loglariga tushmaydi', async () => {
    const { app, sink } = testApp();
    const password = 'MaxfiyParol-7c1e9a';
    const token = 'eyJhbGciOiJIUzI1NiJ9.maxfiy-token-5d2b.imzo';
    await request(app)
      .post('/api/v1/auth/login')
      .set('Cookie', `refresh_token=maxfiy-cookie-91af`)
      .send({ email: 'yoq@test.uz', password });
    await request(app).get('/api/v1/auth/me').set('Authorization', `Bearer ${token}`);
    await request(app).post('/api/v1/samples').set('Authorization', `Bearer ${token}`).send({
      password,
      content: 'hujjat mazmuni maxfiy-mazmun-3e8f',
    });
    const text = sink.text();
    expect(sink.entries.length).toBeGreaterThan(0);
    for (const secret of [password, token, 'maxfiy-cookie-91af', 'maxfiy-mazmun-3e8f']) {
      expect(text).not.toContain(secret);
    }
  });
});
