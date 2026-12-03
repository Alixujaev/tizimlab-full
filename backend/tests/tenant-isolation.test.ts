import type express from 'express';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { query } from '../src/config/database.js';
import type { Role } from '../src/modules/auth/auth.types.js';
import { MockAiClient } from './helpers/ai.js';
import { testApp } from './helpers/app.js';
import {
  createCompany,
  createUser,
  loginAs,
  setupAuthDb,
  type TestCompany,
  type TestUser,
} from './helpers/auth.js';
import { describeDb } from './helpers/db.js';
import { MemoryStorage } from './helpers/memoryStorage.js';
import { protocolFlow, seedPeaks } from './helpers/p19.js';
import { textPdf } from './helpers/pdf.js';
import {
  allowedRoles,
  fillPath,
  listRoutes,
  recordMountPaths,
  routeKey,
  type RouteInfo,
} from './helpers/routes.js';

/**
 * R-TENANT-10, R-TENANT-13 (D-12): yakuniy kompaniyalararo izolyatsiya testi.
 * A kompaniyasida har turdagi resurs yaratiladi; B kompaniyasi foydalanuvchisi (route guard'i ruxsat bergan rol bilan)
 * A resursiga murojaat qiladi:
 *  - `deny`   — A resursi id'si (yoki body'dagi A havolasi) bilan → 403/404, javobda A ma'lumoti yo'q;
 *  - `list`   — ro'yxat/yig'ma → 2xx, javobda A ma'lumoti (MARKER) yo'q; nazorat: A o'zi so'rasa MARKER bor;
 *  - `noLeak` — A havolasi yo'q yig'ma/holat endpointi → 5xx emas, javobda A ma'lumoti yo'q.
 * Guard testi: ilovadagi HAR route jadvalda yoki aniq istisno ro'yxatida bo'lishi shart —
 * yangi endpoint izolyatsiya testisiz qolmaydi.
 */

recordMountPaths();

const MARKER = 'TENANTAMARKER';

/** A kompaniyasi resurslari (seed'dan). */
interface ASeed {
  substance: string;
  sample: string;
  protocol: string;
  peakFile: string;
  peakResult: string;
  reagent: string;
  reagentItem: string;
  reagentDoc: string;
  sensor: string;
  alert: string;
  study: string;
  checkpoint: string;
  equipment: string;
  nd: string;
  ndReq: string;
  consumption: string;
  oosCase: string;
  chatSession: string;
  notification: string;
  auditLog: string;
  ragJob: string;
  chemist: string;
}

type Kind = 'deny' | 'list' | 'noLeak';
interface Case {
  kind: Kind;
  params?: (a: ASeed) => Record<string, string>;
  body?: (a: ASeed) => Record<string, unknown>;
  /** multipart fayl yuborish (maydon `file`) */
  file?: boolean;
  /** query string */
  qs?: (a: ASeed) => Record<string, string>;
  /**
   * Nazorat (test bo'sh emasligi): `list` — A o'zi so'raganda MARKER ko'rinadi; `deny` GET — A o'zi so'raganda 2xx
   * (B dagi 404 noto'g'ri id tufayli emas). `deny` GET uchun standart `true`; `false` — A da ham fayl yo'q va h.k.
   */
  control?: boolean;
  /** B qaysi rol bilan so'raydi (berilmasa — guard ruxsat bergan eng yuqori rol) */
  as?: Role;
}

const id = (k: keyof ASeed) => (a: ASeed) => ({ id: a[k] });
const deny = (params?: Case['params'], extra: Partial<Case> = {}): Case => ({
  kind: 'deny',
  params,
  ...extra,
});
const list = (extra: Partial<Case> = {}): Case => ({ kind: 'list', ...extra });
const noLeak = (extra: Partial<Case> = {}): Case => ({ kind: 'noLeak', ...extra });

/**
 * Izolyatsiyaga taalluqli bo'lmagan route'lar (aniq sabab bilan). Bular kompaniya ma'lumotiga
 * id/havola orqali murojaat qilmaydi yoki kompaniya kontekstidan tashqarida.
 */
const EXEMPT: Record<string, string> = {
  'GET /health': 'ommaviy health-check',
  'GET /api/v1/health': 'ommaviy health-check',
  'POST /api/v1/auth/login': 'autentifikatsiya (kompaniya ma’lumoti yo‘q)',
  'POST /api/v1/auth/refresh': 'autentifikatsiya (o‘z sessiyasi)',
  'POST /api/v1/auth/logout': 'o‘z sessiyasi',
  'GET /api/v1/auth/me': 'o‘z profili',
  'PUT /api/v1/auth/password': 'o‘z paroli',
  'GET /api/v1/auth/profile': 'o‘z profili',
  'PATCH /api/v1/auth/profile': 'o‘z profili',
  'GET /api/v1/companies': 'faqat super_admin (kompaniyalararo boshqaruv, tenant emas)',
  'POST /api/v1/companies': 'faqat super_admin',
  'GET /api/v1/companies/:id': 'faqat super_admin',
  'PATCH /api/v1/companies/:id': 'faqat super_admin',
  'POST /api/v1/companies/:id/activate': 'faqat super_admin',
  'POST /api/v1/companies/:id/deactivate': 'faqat super_admin',
  'PATCH /api/v1/companies/:id/ai': 'faqat super_admin',
  'POST /api/v1/temperature/readings/ingest':
    'qurilma API kaliti bilan (sensor kalitiga bog‘langan, token yo‘q)',
  'POST /api/v1/telegram/link-token': 'o‘z Telegram bog‘lanishi',
  'GET /api/v1/telegram/status': 'o‘z Telegram holati',
  'POST /api/v1/telegram/unlink': 'o‘z Telegram bog‘lanishi',
  'POST /api/v1/telegram/webapp-auth': 'Telegram initData imzosi bilan (o‘z foydalanuvchisi)',
  'POST /api/v1/telegram/webhook': 'Telegram webhook (maxfiy sarlavha bilan)',
  // Faqat O'Z kompaniyasida yangi yozuv yaratadi, body'da boshqa resursga havola yo'q
  'POST /api/v1/admin/users': 'o‘z kompaniyasida yaratish, havola yo‘q',
  'POST /api/v1/substances': 'o‘z kompaniyasida yaratish, havola yo‘q',
  'POST /api/v1/equipment': 'o‘z kompaniyasida yaratish, havola yo‘q',
  'POST /api/v1/temperature/sensors': 'o‘z kompaniyasida yaratish, havola yo‘q',
  'POST /api/v1/ai/extract/sample': 'fayldan ekstraksiya, havola yo‘q',
  'POST /api/v1/ai/extract/reagent': 'fayldan ekstraksiya, havola yo‘q',
};

const TABLE: Record<string, Case> = {
  // admin
  'GET /api/v1/admin/users': list({ control: true }),
  'GET /api/v1/admin/users/stats': noLeak(),
  'GET /api/v1/admin/permissions/catalog': noLeak(),
  'GET /api/v1/admin/users/:id': deny(id('chemist')),
  'PATCH /api/v1/admin/users/:id': deny(id('chemist'), { body: () => ({ fullName: 'Hacked' }) }),
  'POST /api/v1/admin/users/:id/reset-password': deny(id('chemist'), {
    body: () => ({ newPassword: 'YangiParol123' }),
  }),
  'GET /api/v1/admin/users/:id/permissions': deny(id('chemist')),
  'PUT /api/v1/admin/users/:id/permissions': deny(id('chemist'), {
    body: () => ({ permissions: [] }),
  }),
  'GET /api/v1/admin/users/:id/logs': deny(id('chemist')),
  // substances
  'GET /api/v1/substances': list({ control: true }),
  'GET /api/v1/substances/:id': deny(id('substance')),
  'PUT /api/v1/substances/:id': deny(id('substance'), { body: () => ({ nameUz: 'Hacked' }) }),
  'DELETE /api/v1/substances/:id': deny(id('substance')),
  // samples
  'GET /api/v1/samples': list({ control: true }),
  'POST /api/v1/samples': deny(undefined, {
    as: 'kontrolyor',
    body: (a) => ({ type: 'raw_material', substanceName: 'B namuna', substanceId: a.substance }),
  }),
  'GET /api/v1/samples/:id': deny(id('sample')),
  'POST /api/v1/samples/:id/assign': deny(id('sample'), {
    body: (a) => ({ chemistId: a.chemist }),
  }),
  'POST /api/v1/samples/:id/stop': deny(id('sample'), {
    body: () => ({ reason: 'Izolyatsiya testi sababi' }),
  }),
  'POST /api/v1/samples/:id/resume': deny(id('sample'), { body: () => ({}) }),
  'POST /api/v1/samples/:id/passport': deny(id('sample'), { file: true }),
  'POST /api/v1/samples/:id/passport/review': deny(id('sample'), {
    body: () => ({ decision: 'approve' }),
  }),
  // A da pasport/fayl yuklanmagan — nazoratsiz (B baribir namunani topa olmaydi)
  'GET /api/v1/samples/:id/passport/download': deny(id('sample'), { control: false }),
  'DELETE /api/v1/samples/:id/passport': deny(id('sample')),
  'GET /api/v1/samples/:sampleId/protocols': deny((a) => ({ sampleId: a.sample })),
  'POST /api/v1/samples/:sampleId/protocols/in-process': deny((a) => ({ sampleId: a.sample })),
  // protocols
  'GET /api/v1/protocols': list({ control: true }),
  'GET /api/v1/protocols/:id/temperature-suggestion': deny(id('protocol')),
  'GET /api/v1/protocols/:id/peaks': deny(id('protocol')),
  'POST /api/v1/protocols/:id/peaks': deny(id('protocol'), { file: true }),
  'DELETE /api/v1/protocols/:id/peaks/:fileId': deny((a) => ({
    id: a.protocol,
    fileId: a.peakFile,
  })),
  'GET /api/v1/protocols/sample/:sampleId': deny((a) => ({ sampleId: a.sample })),
  'POST /api/v1/protocols/sample/:sampleId/in-process': deny((a) => ({ sampleId: a.sample })),
  'GET /api/v1/protocols/:id/export': deny(id('protocol')),
  'POST /api/v1/protocols/:id/passport': deny(id('protocol'), { file: true }),
  'GET /api/v1/protocols/:id/passport': deny(id('protocol'), { control: false }),
  'DELETE /api/v1/protocols/:id/passport': deny(id('protocol')),
  'POST /api/v1/protocols/:id/files': deny(id('protocol'), { file: true }),
  'GET /api/v1/protocols/:id/files': deny(id('protocol')),
  'GET /api/v1/protocols/:id/files/:fileId': deny((a) => ({
    id: a.protocol,
    fileId: a.peakFile,
  })),
  'DELETE /api/v1/protocols/:id/files/:fileId': deny((a) => ({
    id: a.protocol,
    fileId: a.peakFile,
  })),
  'GET /api/v1/protocols/:id': deny(id('protocol')),
  'POST /api/v1/protocols/:id/file': deny(id('protocol'), { file: true }),
  'DELETE /api/v1/protocols/:id/file': deny(id('protocol')),
  'GET /api/v1/protocols/:id/file': deny(id('protocol')),
  'POST /api/v1/protocols/:id/submit': deny(id('protocol'), {
    as: 'chemist',
    body: () => ({ analysisDate: '2026-03-10' }),
  }),
  'POST /api/v1/protocols/:id/approve': deny(id('protocol')),
  'POST /api/v1/protocols/:id/reject': deny(id('protocol'), {
    body: () => ({ reason: 'Izolyatsiya testi rad sababi' }),
  }),
  'POST /api/v1/protocols/:id/finalize': deny(id('protocol')),
  // registry
  'GET /api/v1/registry': list({ control: true }),
  'GET /api/v1/registry/chemists': list({ control: true }),
  'GET /api/v1/registry/:id': deny(id('sample')),
  'GET /api/v1/registry/:id/download': deny(id('sample'), { control: false }),
  'DELETE /api/v1/registry/:id': deny(id('sample'), {
    body: () => ({ reason: 'Izolyatsiya testi o‘chirish sababi' }),
  }),
  // notifications (har kim faqat o'zinikini ko'radi)
  'GET /api/v1/notifications': list(),
  'GET /api/v1/notifications/unread-count': noLeak(),
  'POST /api/v1/notifications/read-all': noLeak(),
  'POST /api/v1/notifications/:id/read': deny(id('notification')),
  // dashboard / analytics
  'GET /api/v1/dashboard': noLeak(),
  'GET /api/v1/analytics/overview': noLeak(),
  'GET /api/v1/analytics/team': list({ control: true }),
  'GET /api/v1/analytics/me': noLeak(),
  'GET /api/v1/analytics/users/:id': deny(id('chemist')),
  'GET /api/v1/analytics/users/:id/samples': deny(id('chemist')),
  // reagents
  'GET /api/v1/reagents/expenses': list(),
  'GET /api/v1/reagents/expenses/calendar': noLeak(),
  'GET /api/v1/reagents': list({ control: true }),
  'GET /api/v1/reagents/items': list({ control: true }),
  'GET /api/v1/reagents/:id': deny(id('reagent')),
  'POST /api/v1/reagents': deny(undefined, {
    body: (a) => ({ name: 'B reaktiv', unit: 'ml', quantity: 1, reagentItemId: a.reagentItem }),
  }),
  'PUT /api/v1/reagents/:id': deny(id('reagent'), { body: () => ({ name: 'Hacked' }) }),
  'DELETE /api/v1/reagents/:id': deny(id('reagent')),
  'POST /api/v1/reagents/:id/approve': deny(id('reagent')),
  'POST /api/v1/reagents/:id/reject': deny(id('reagent'), {
    body: () => ({ reason: 'Izolyatsiya testi rad sababi' }),
  }),
  'POST /api/v1/reagents/:id/transactions': deny(id('reagent'), {
    body: () => ({ type: 'in', quantity: 1 }),
  }),
  'GET /api/v1/reagents/:id/transactions': deny(id('reagent')),
  'POST /api/v1/reagents/:id/documents': deny(id('reagent'), { file: true }),
  'GET /api/v1/reagents/:id/documents': deny(id('reagent')),
  'GET /api/v1/reagents/:id/documents/:docId/download': deny((a) => ({
    id: a.reagent,
    docId: a.reagentDoc,
  })),
  'DELETE /api/v1/reagents/:id/documents/:docId': deny((a) => ({
    id: a.reagent,
    docId: a.reagentDoc,
  })),
  'GET /api/v1/expenses': list(),
  // temperature
  'GET /api/v1/temperature/status': noLeak(),
  'GET /api/v1/temperature/sensors': list({ control: true }),
  'GET /api/v1/temperature/sensors/:id': deny(id('sensor')),
  'PUT /api/v1/temperature/sensors/:id': deny(id('sensor'), {
    body: () => ({ locationName: 'Hacked' }),
  }),
  'DELETE /api/v1/temperature/sensors/:id': deny(id('sensor')),
  'GET /api/v1/temperature/readings': list({ control: true }),
  'POST /api/v1/temperature/readings': deny(undefined, {
    body: (a) => ({ sensorConfigId: a.sensor, temperature: 22 }),
  }),
  'GET /api/v1/temperature/alerts': list({ control: true }),
  'POST /api/v1/temperature/alerts/:id/resolve': deny(id('alert'), {
    body: () => ({ resolutionNote: 'Izolyatsiya testi' }),
  }),
  // stability
  'GET /api/v1/stability': list({ control: true }),
  'POST /api/v1/stability': deny(undefined, { body: (a) => ({ sampleId: a.sample }) }),
  'GET /api/v1/stability/checkpoints': list({ control: true }),
  'GET /api/v1/stability/sample/:sampleId': noLeak({ params: (a) => ({ sampleId: a.sample }) }),
  'GET /api/v1/stability/:id': deny(id('study')),
  'POST /api/v1/stability/:id/checkpoints': deny(id('study'), {
    body: () => ({ intervalTag: 'B-6M', dueDate: '2027-01-01' }),
  }),
  'GET /api/v1/stability/checkpoints/:id': deny(id('checkpoint')),
  'PUT /api/v1/stability/checkpoints/:id': deny(id('checkpoint'), {
    body: () => ({ notes: 'Hacked' }),
  }),
  'DELETE /api/v1/stability/checkpoints/:id': deny(id('checkpoint')),
  'POST /api/v1/stability/checkpoints/:id/results': deny(id('checkpoint'), {
    as: 'chemist',
    body: () => ({ results: [{ parameter: 'pH', currentValue: '7', resultStatus: 'pass' }] }),
  }),
  'POST /api/v1/stability/checkpoints/:id/complete': deny(id('checkpoint'), { body: () => ({}) }),
  'POST /api/v1/stability/checkpoints/:id/parameters': deny(id('checkpoint'), {
    body: () => ({ parameter: 'Rang' }),
  }),
  'DELETE /api/v1/stability/checkpoints/:id/parameters/:parameter': deny((a) => ({
    id: a.checkpoint,
    parameter: 'pH',
  })),
  // equipment
  'GET /api/v1/equipment': list({ control: true }),
  'GET /api/v1/equipment/categories': list({ control: true }),
  'GET /api/v1/equipment/:id': deny(id('equipment')),
  'PUT /api/v1/equipment/:id': deny(id('equipment'), { body: () => ({ name: 'Hacked' }) }),
  'DELETE /api/v1/equipment/:id': deny(id('equipment')),
  // nd
  'GET /api/v1/nd': list({ control: true }),
  'GET /api/v1/nd/:id': deny(id('nd')),
  'POST /api/v1/nd': deny(undefined, {
    body: (a) => ({ code: 'ND-B', name: 'B ND', chemistId: a.chemist, equipmentId: a.equipment }),
  }),
  'PUT /api/v1/nd/:id': deny(id('nd'), { body: () => ({ name: 'Hacked' }) }),
  'DELETE /api/v1/nd/:id': deny(id('nd')),
  'POST /api/v1/nd/:id/requirements': deny(id('nd'), {
    body: () => ({ kind: 'equipment', methodName: 'HPLC', equipmentCategory: 'HPLC' }),
  }),
  'PUT /api/v1/nd/:id/requirements/:reqId': deny((a) => ({ id: a.nd, reqId: a.ndReq }), {
    body: () => ({ kind: 'equipment', methodName: 'HPLC', equipmentCategory: 'HPLC' }),
  }),
  'DELETE /api/v1/nd/:id/requirements/:reqId': deny((a) => ({ id: a.nd, reqId: a.ndReq })),
  'POST /api/v1/nd/:id/approve': deny(id('nd')),
  'POST /api/v1/nd/:id/revise': deny(id('nd')),
  'POST /api/v1/nd/:id/archive': deny(id('nd')),
  'POST /api/v1/nd/:id/file': deny(id('nd'), { file: true }),
  'GET /api/v1/nd/:id/file': deny(id('nd'), { control: false }),
  'GET /api/v1/nd/:id/feasibility': deny(id('nd')),
  'POST /api/v1/nd/:id/feasibility': deny(id('nd'), { body: () => ({ analyses: 1 }) }),
  // consumptions
  'GET /api/v1/consumptions/protocol/:protocolId': noLeak({
    params: (a) => ({ protocolId: a.protocol }),
  }),
  'POST /api/v1/consumptions/:id/confirm': deny(id('consumption')),
  'POST /api/v1/consumptions/:id/correct': deny(id('consumption'), {
    body: () => ({ quantity: 1, reason: 'Izolyatsiya testi' }),
  }),
  // ai
  'GET /api/v1/ai/status': noLeak(),
  'POST /api/v1/ai/extract/nd': deny(undefined, { body: (a) => ({ ndId: a.nd }) }),
  'POST /api/v1/ai/extract/peaks': deny(undefined, {
    body: (a) => ({ protocolFileId: a.peakFile }),
  }),
  // peaks
  'GET /api/v1/peaks/files/:fileId/results': deny((a) => ({ fileId: a.peakFile })),
  'POST /api/v1/peaks/files/:fileId/results': deny((a) => ({ fileId: a.peakFile }), {
    as: 'chemist',
    body: () => ({ peakName: 'X', retentionTime: 1.5 }),
  }),
  'POST /api/v1/peaks/files/:fileId/confirm': deny((a) => ({ fileId: a.peakFile }), {
    as: 'chemist',
  }),
  'GET /api/v1/peaks/files/:fileId/comparison': deny((a) => ({ fileId: a.peakFile })),
  'PUT /api/v1/peaks/results/:id': deny(id('peakResult'), {
    as: 'chemist',
    body: () => ({ peakName: 'X', retentionTime: 1.5 }),
  }),
  'DELETE /api/v1/peaks/results/:id': deny(id('peakResult'), { as: 'chemist' }),
  // oos
  'GET /api/v1/oos/chat/sessions': list(),
  'POST /api/v1/oos/chat/sessions': deny(undefined, { body: (a) => ({ caseId: a.oosCase }) }),
  'GET /api/v1/oos/chat/sessions/:id': deny(id('chatSession')),
  'POST /api/v1/oos/chat/sessions/:id/attachments': deny(id('chatSession'), { file: true }),
  'POST /api/v1/oos/chat/sessions/:id/messages': deny(id('chatSession'), {
    body: () => ({ content: 'Sabab nima?' }),
  }),
  'GET /api/v1/oos': list({ control: true }),
  'POST /api/v1/oos': deny(undefined, {
    body: (a) => ({
      sampleId: a.sample,
      testName: 'Assay',
      resultValue: '90',
      specLimit: '98–102',
    }),
  }),
  'GET /api/v1/oos/:id': deny(id('oosCase')),
  'POST /api/v1/oos/:id/notes': deny(id('oosCase'), { body: () => ({ text: 'Izoh' }) }),
  'POST /api/v1/oos/:id/status': deny(id('oosCase'), {
    body: () => ({ status: 'investigating' }),
  }),
  // rag
  'GET /api/v1/rag/status': noLeak(),
  'POST /api/v1/rag/reindex': noLeak(),
  'POST /api/v1/rag/jobs/:id/retry': deny(id('ragJob')),
  // history
  'GET /api/v1/history/:entity/:id': deny((a) => ({ entity: 'sample', id: a.sample })),
  // audit (admin — o'z kompaniyasi) va faoliyat jurnali
  'GET /api/v1/audit': list({ as: 'admin', control: true }),
  'GET /api/v1/audit/:id': deny(id('auditLog'), { as: 'admin' }),
  'GET /api/v1/activity': list({ control: true }),
  'GET /api/v1/activity/:id': deny(id('auditLog')),
};

/** Guard ruxsat bergan rollardan eng keng huquqlisi (B kompaniyasida so'rov uchun). */
const ROLE_PREFERENCE: Role[] = ['lab_head', 'admin', 'director', 'chemist', 'kontrolyor'];

describe('izolyatsiya jadvali tuzilishi', () => {
  it('jadval va istisnolar kesishmaydi', () => {
    expect(Object.keys(TABLE).filter((k) => k in EXEMPT)).toEqual([]);
  });
});

describeDb('R-TENANT-13: kompaniyalararo izolyatsiya (barcha tenant endpointlari)', () => {
  let db: Awaited<ReturnType<typeof setupAuthDb>>;
  let app: express.Express;
  const storage = new MemoryStorage();
  let a: TestCompany;
  let b: TestCompany;
  const users: Record<string, TestUser> = {};
  const tokens: Record<string, string> = {};
  const seed = {} as ASeed;
  let routes: RouteInfo[];

  const ROLE_KEYS: [string, Role][] = [
    ['kontrolyor', 'kontrolyor'],
    ['labHead', 'lab_head'],
    ['chemist', 'chemist'],
    ['director', 'director'],
    ['admin', 'admin'],
  ];
  const tokenOf = (company: 'A' | 'B', role: Role) =>
    tokens[`${ROLE_KEYS.find(([, r]) => r === role)![0]}${company}`]!;

  beforeAll(async () => {
    db = await setupAuthDb();
    app = testApp({
      storage,
      ai: {
        client: new MockAiClient(),
        userLimit: { max: 10_000, windowMs: 60_000 },
        chatUserLimit: { max: 10_000, windowMs: 60_000 },
        chatDailyLimit: 10_000,
      },
    }).app;
    routes = listRoutes(app);
    a = await createCompany({ name: `A ${MARKER}` });
    b = await createCompany({ name: 'B kompaniya' });
    await query(`UPDATE companies SET ai_enabled = true WHERE id = ANY($1)`, [[a.id, b.id]]);
    for (const [c, sfx] of [
      [a, 'A'],
      [b, 'B'],
    ] as const) {
      for (const [key, role] of ROLE_KEYS) {
        users[`${key}${sfx}`] = await createUser({ role, company: c });
        tokens[`${key}${sfx}`] = (await loginAs(app, users[`${key}${sfx}`]!)).accessToken;
      }
    }
    await query(
      `UPDATE users SET full_name = 'Xodim ' || role || ' ${MARKER}' WHERE company_id = $1`,
      [a.id],
    );
    const A = (who: string) => ({ Authorization: `Bearer ${tokens[`${who}A`]}` });
    const one = async <T = string>(sql: string, params: unknown[]): Promise<T> =>
      (await query<{ id: T }>(sql, params)).rows[0]!.id;

    seed.chemist = users.chemistA!.id;
    seed.substance = await one(
      `INSERT INTO substances (company_id, name_uz, pharmacopoeia, created_by)
       VALUES ($1, $2, (enum_range(NULL::pharmacopoeia))[1], $3) RETURNING id`,
      [a.id, `Modda ${MARKER}`, users.labHeadA!.id],
    );
    const flow = await protocolFlow(
      app,
      { tokens, users },
      { suffix: 'A', substanceName: `Namuna ${MARKER}`, peaks: [{ name: 'peak.pdf' }] },
    );
    seed.sample = flow.sampleId;
    seed.protocol = flow.protocolId;
    seed.peakFile = flow.peakFileIds[0]!;
    await request(app)
      .post(`/api/v1/protocols/${seed.protocol}/finalize`)
      .set(A('director'))
      .expect(200);
    await seedPeaks(a, seed.protocol, seed.peakFile, [{ name: `Pik ${MARKER}`, rt: 1.2 }], 'draft');
    seed.peakResult = await one(`SELECT id FROM peak_results WHERE company_id = $1 LIMIT 1`, [
      a.id,
    ]);

    seed.reagentItem = await one(
      `INSERT INTO reagent_items (company_id, name, name_key, unit_family)
       VALUES ($1, $2, $3, 'volume') RETURNING id`,
      [a.id, `Katalog ${MARKER}`, `katalog ${MARKER}`.toLowerCase()],
    );
    seed.reagent = await one(
      `INSERT INTO reagents (company_id, name, unit, quantity, approval_status, approved_at, reagent_item_id)
       VALUES ($1, $2, 'ml', 100, 'approved', now(), $3) RETURNING id`,
      [a.id, `Reaktiv ${MARKER}`, seed.reagentItem],
    );
    await request(app)
      .post(`/api/v1/reagents/${seed.reagent}/transactions`)
      .set(A('labHead'))
      .send({ type: 'out', quantity: 1, protocolId: seed.protocol, analysisPurpose: MARKER })
      .expect(201);
    const doc = await request(app)
      .post(`/api/v1/reagents/${seed.reagent}/documents`)
      .set(A('labHead'))
      .attach('file', textPdf(`Hujjat ${MARKER}`), `doc-${MARKER}.pdf`)
      .expect(201);
    seed.reagentDoc = doc.body.data.id as string;

    seed.sensor = await one(
      `INSERT INTO sensor_configs (company_id, sensor_id, location_name, temp_min, temp_max)
       VALUES ($1, $2, $3, 15, 25) RETURNING id`,
      [a.id, `S-${MARKER}`, `Xona ${MARKER}`],
    );
    const reading = await one(
      `INSERT INTO temperature_readings (company_id, sensor_config_id, temperature, alert_triggered)
       VALUES ($1, $2, 40, true) RETURNING id`,
      [a.id, seed.sensor],
    );
    seed.alert = await one(
      `INSERT INTO temperature_alerts (company_id, sensor_config_id, reading_id, temperature, alert_type)
       VALUES ($1, $2, $3, 40, 'high') RETURNING id`,
      [a.id, seed.sensor, reading],
    );

    const study = await request(app)
      .post('/api/v1/stability')
      .set(A('labHead'))
      .send({
        sampleId: seed.sample,
        storageConditions: MARKER,
        checkpoints: [{ intervalTag: '3M', dueDate: '2027-01-01', assignedTo: seed.chemist }],
      })
      .expect(201);
    const sd = study.body.data;
    seed.study = sd.id as string;
    seed.checkpoint = sd.checkpoints[0].id as string;

    seed.equipment = await one(
      `INSERT INTO equipment (company_id, name, category) VALUES ($1, $2, $3) RETURNING id`,
      [a.id, `Apparat ${MARKER}`, `Kategoriya ${MARKER}`],
    );
    seed.nd = await one(
      `INSERT INTO normative_documents (company_id, code, name, status) VALUES ($1, $2, $3, 'draft') RETURNING id`,
      [a.id, `ND-${MARKER}`, `ND ${MARKER}`],
    );
    seed.ndReq = await one(
      `INSERT INTO nd_requirements (company_id, nd_id, kind, method_name, reagent_item_id, quantity_per_analysis, unit)
       VALUES ($1, $2, 'reagent', $3, $4, 2, 'ml') RETURNING id`,
      [a.id, seed.nd, `Usul ${MARKER}`, seed.reagentItem],
    );
    seed.consumption = await one(
      `INSERT INTO reagent_consumptions (company_id, protocol_id, nd_id, reagent_item_id, unit, required_qty, created_by)
       VALUES ($1, $2, $3, $4, 'ml', 2, $5) RETURNING id`,
      [a.id, seed.protocol, seed.nd, seed.reagentItem, seed.chemist],
    );
    const oos = await request(app)
      .post('/api/v1/oos')
      .set(A('labHead'))
      .send({
        sampleId: seed.sample,
        protocolId: seed.protocol,
        testName: `Assay ${MARKER}`,
        resultValue: '94.1',
        specLimit: '98.0–102.0',
        unit: '%',
      })
      .expect(201);
    seed.oosCase = oos.body.data.id as string;
    seed.chatSession = await one(
      `INSERT INTO oos_chat_sessions (company_id, case_id, title, created_by) VALUES ($1, $2, $3, $4) RETURNING id`,
      [a.id, seed.oosCase, `Chat ${MARKER}`, users.labHeadA!.id],
    );
    seed.notification = await one(
      `INSERT INTO notifications (company_id, user_id, type, title, message)
       VALUES ($1, $2, 'sample_assigned', $3, $4) RETURNING id`,
      [a.id, users.labHeadA!.id, `Xabar ${MARKER}`, `Xabar ${MARKER}`],
    );
    seed.auditLog = await one(
      `SELECT id FROM audit_log WHERE company_id = $1 ORDER BY created_at DESC LIMIT 1`,
      [a.id],
    );
    // Tasdiqlash RAG indekslash navbatiga job qo'shadi
    seed.ragJob = await one(
      `UPDATE rag_index_jobs SET status = 'failed' WHERE company_id = $1 AND source_id = $2 RETURNING id`,
      [a.id, seed.protocol],
    );
  });
  afterAll(() => db.teardown());

  function pickRole(r: RouteInfo, c: Case): Role {
    if (c.as) return c.as;
    const { roles } = allowedRoles(r);
    const role = ROLE_PREFERENCE.find((x) => roles.has(x));
    if (!role) throw new Error(`${routeKey(r)}: kompaniya rollariga ruxsat yo'q`);
    return role;
  }

  function call(r: RouteInfo, c: Case, company: 'A' | 'B'): request.Test {
    const role = pickRole(r, c);
    const url = fillPath(r.path, c.params?.(seed));
    let req = request(app)
      [r.method.toLowerCase() as 'get'](url)
      .set('Authorization', `Bearer ${tokenOf(company, role)}`);
    if (c.qs) req = req.query(c.qs(seed));
    if (c.file) {
      req = req.attach('file', textPdf('B fayli'), 'b.pdf');
      for (const [k, v] of Object.entries(c.body?.(seed) ?? {})) req = req.field(k, String(v));
      return req;
    }
    return req.send(c.body?.(seed) ?? {});
  }

  const describeRes = (res: request.Response) =>
    `${res.status} ${JSON.stringify(res.body?.error ?? '').slice(0, 160)}`;

  it('guard: ilovadagi HAR route jadvalda yoki istisno ro‘yxatida', () => {
    const keys = routes.map(routeKey);
    const missing = keys.filter((k) => !(k in TABLE) && !(k in EXEMPT));
    const stale = [...Object.keys(TABLE), ...Object.keys(EXEMPT)].filter((k) => !keys.includes(k));
    expect(missing, 'izolyatsiya jadvaliga qo‘shilmagan yangi route’lar').toEqual([]);
    expect(stale, 'ilovada yo‘q route’lar jadvalda').toEqual([]);
  });

  it('B kompaniyasi A resurslariga kira olmaydi va A ma’lumotini ko‘rmaydi', async () => {
    const failures: string[] = [];
    // Avval o'qish, keyin yozish/o'chirish so'rovlari (o'chirish B uchun baribir rad etilishi kerak)
    const ordered = [...routes].sort(
      (x, y) => Number(x.method !== 'GET') - Number(y.method !== 'GET'),
    );
    let checked = 0;
    for (const r of ordered) {
      const c = TABLE[routeKey(r)];
      if (!c) continue;
      const res = await call(r, c, 'B');
      checked++;
      const text = JSON.stringify(res.body ?? '') + (res.text ?? '');
      if (text.includes(MARKER)) failures.push(`${routeKey(r)} OQISH: ${describeRes(res)}`);
      if (c.kind === 'deny' && res.status !== 403 && res.status !== 404)
        failures.push(`${routeKey(r)} kutilgan 403/404: ${describeRes(res)}`);
      if (c.kind === 'list' && (res.status < 200 || res.status >= 300))
        failures.push(`${routeKey(r)} kutilgan 2xx: ${describeRes(res)}`);
      if (c.kind === 'noLeak' && res.status >= 500)
        failures.push(`${routeKey(r)} 5xx: ${describeRes(res)}`);
    }
    expect(failures).toEqual([]);
    expect(checked).toBe(Object.keys(TABLE).length);
  });

  it('nazorat: A o‘z resurslarini ko‘radi (test bo‘sh emas)', async () => {
    const failures: string[] = [];
    let checked = 0;
    for (const r of routes) {
      const c = TABLE[routeKey(r)];
      if (!c) continue;
      if (c.kind === 'list' && c.control) {
        const res = await call(r, c, 'A');
        checked++;
        if (!JSON.stringify(res.body ?? '').includes(MARKER))
          failures.push(`${routeKey(r)}: ${describeRes(res)}`);
      }
      if (c.kind === 'deny' && r.method === 'GET' && c.control !== false) {
        const res = await call(r, c, 'A');
        checked++;
        if (res.status < 200 || res.status >= 300)
          failures.push(`${routeKey(r)}: ${describeRes(res)}`);
      }
    }
    expect(failures).toEqual([]);
    expect(checked).toBeGreaterThan(40);
  });

  it('A ma’lumoti B so‘rovlaridan keyin o‘zgarmagan', async () => {
    const { rows } = await query<{ n: string }>(
      `SELECT (SELECT count(*) FROM samples WHERE company_id = $1 AND deleted_at IS NULL)
            + (SELECT count(*) FROM reagents WHERE company_id = $1)
            + (SELECT count(*) FROM equipment WHERE company_id = $1)
            + (SELECT count(*) FROM normative_documents WHERE company_id = $1)
            + (SELECT count(*) FROM stability_checkpoints WHERE company_id = $1)
            + (SELECT count(*) FROM sensor_configs WHERE company_id = $1) AS n`,
      [a.id],
    );
    expect(Number(rows[0]!.n)).toBe(6);
    const sub = await query<{ name_uz: string }>(`SELECT name_uz FROM substances WHERE id = $1`, [
      seed.substance,
    ]);
    expect(sub.rows[0]!.name_uz).toContain(MARKER);
    const n = await query<{ is_read: boolean }>(`SELECT is_read FROM notifications WHERE id = $1`, [
      seed.notification,
    ]);
    expect(n.rows[0]!.is_read).toBe(false);
  });
});

/**
 * D-12 tuzatishlari (P21 auditi): body'dagi boshqa kompaniya havolasi rad etiladi — B o'z resursiga
 * A ning id'sini bog'lay olmaydi.
 */
describeDb('D-12: body’dagi boshqa kompaniya havolalari rad etiladi', () => {
  let db: Awaited<ReturnType<typeof setupAuthDb>>;
  let app: express.Express;
  const tokens: Record<string, string> = {};
  const users: Record<string, TestUser> = {};
  let sampleB = '';
  let reagentB = '';
  let protocolA = '';

  beforeAll(async () => {
    db = await setupAuthDb();
    app = testApp({ storage: new MemoryStorage() }).app;
    const a = await createCompany({ name: 'Ref A' });
    const b = await createCompany({ name: 'Ref B' });
    for (const [key, role, c] of [
      ['kontrolyorA', 'kontrolyor', a],
      ['labHeadA', 'lab_head', a],
      ['chemistA', 'chemist', a],
      ['directorA', 'director', a],
      ['kontrolyorB', 'kontrolyor', b],
      ['labHeadB', 'lab_head', b],
      ['chemistB', 'chemist', b],
      ['directorB', 'director', b],
    ] as const) {
      users[key] = await createUser({ role, company: c });
      tokens[key] = (await loginAs(app, users[key]!)).accessToken;
    }
    protocolA = (await protocolFlow(app, { tokens, users }, { suffix: 'A' })).protocolId;
    const flowB = await protocolFlow(app, { tokens, users }, { suffix: 'B' });
    sampleB = flowB.sampleId;
    await request(app)
      .post(`/api/v1/protocols/${flowB.protocolId}/finalize`)
      .set('Authorization', `Bearer ${tokens.directorB}`)
      .expect(200);
    reagentB = (
      await query<{ id: string }>(
        `INSERT INTO reagents (company_id, name, unit, quantity, approval_status, approved_at)
         VALUES ($1, 'B reaktiv', 'ml', 10, 'approved', now()) RETURNING id`,
        [b.id],
      )
    ).rows[0]!.id;
  });
  afterAll(() => db.teardown());

  const authB = () => ({ Authorization: `Bearer ${tokens.labHeadB}` });

  it('stability: checkpoint mas’uli boshqa kompaniya foydalanuvchisi bo‘lsa — 404', async () => {
    const res = await request(app)
      .post('/api/v1/stability')
      .set(authB())
      .send({
        sampleId: sampleB,
        checkpoints: [{ intervalTag: '3M', dueDate: '2027-01-01', assignedTo: users.chemistA!.id }],
      });
    expect(res.status).toBe(404);

    const ok = await request(app)
      .post('/api/v1/stability')
      .set(authB())
      .send({
        sampleId: sampleB,
        checkpoints: [{ intervalTag: '3M', dueDate: '2027-01-01', assignedTo: users.chemistB!.id }],
      })
      .expect(201);
    const okData = ok.body.data;
    const studyId = okData.id as string;
    const cpId = okData.checkpoints[0].id as string;

    const add = await request(app)
      .post(`/api/v1/stability/${studyId}/checkpoints`)
      .set(authB())
      .send({ intervalTag: '6M', dueDate: '2027-04-01', assignedTo: users.chemistA!.id });
    expect(add.status).toBe(404);

    const upd = await request(app)
      .put(`/api/v1/stability/checkpoints/${cpId}`)
      .set(authB())
      .send({ assignedTo: users.chemistA!.id });
    expect(upd.status).toBe(404);
    const { rows } = await query<{ assigned_to: string }>(
      `SELECT assigned_to FROM stability_checkpoints WHERE id = $1`,
      [cpId],
    );
    expect(rows[0]!.assigned_to).toBe(users.chemistB!.id);
  });

  it('reaktiv tranzaksiyasi boshqa kompaniya protokoliga bog‘lanmaydi — 404', async () => {
    const res = await request(app)
      .post(`/api/v1/reagents/${reagentB}/transactions`)
      .set(authB())
      .send({ type: 'out', quantity: 1, protocolId: protocolA });
    expect(res.status).toBe(404);
    const { rows } = await query<{ n: string }>(
      `SELECT count(*)::text AS n FROM reagent_transactions WHERE reagent_id = $1`,
      [reagentB],
    );
    expect(rows[0]!.n).toBe('0');
  });

  /** B o'z resursi + A ning id'si — har body havolasi kompaniyaga tekshiriladi (P22 auditi). */
  describe('B o‘z resursiga A havolasini bog‘lay olmaydi', () => {
    let a: { equipment: string; nd: string; sensor: string; reagentItem: string; sample: string };
    let bSample = '';
    let bProtocol = '';
    let bNd = '';

    beforeAll(async () => {
      const aCompany = (
        await query<{ company_id: string }>(`SELECT company_id FROM users WHERE id = $1`, [
          users.chemistA!.id,
        ])
      ).rows[0]!.company_id;
      const bCompany = (
        await query<{ company_id: string }>(`SELECT company_id FROM users WHERE id = $1`, [
          users.chemistB!.id,
        ])
      ).rows[0]!.company_id;
      const one = async (sql: string, params: unknown[]) =>
        (await query<{ id: string }>(sql, params)).rows[0]!.id;
      a = {
        equipment: await one(
          `INSERT INTO equipment (company_id, name, category) VALUES ($1, 'A apparat', 'HPLC') RETURNING id`,
          [aCompany],
        ),
        nd: await one(
          `INSERT INTO normative_documents (company_id, code, name, status, approved_at)
           VALUES ($1, 'ND-A', 'A ND', 'approved', now()) RETURNING id`,
          [aCompany],
        ),
        sensor: await one(
          `INSERT INTO sensor_configs (company_id, sensor_id, location_name, temp_min, temp_max)
           VALUES ($1, 'A-S1', 'A xona', 15, 25) RETURNING id`,
          [aCompany],
        ),
        reagentItem: await one(
          `INSERT INTO reagent_items (company_id, name, name_key, unit_family)
           VALUES ($1, 'A katalog', 'a katalog', 'volume') RETURNING id`,
          [aCompany],
        ),
        sample: await one(`SELECT sample_id AS id FROM protocols WHERE id = $1`, [protocolA]),
      };
      bNd = await one(
        `INSERT INTO normative_documents (company_id, code, name, status) VALUES ($1, 'ND-B', 'B ND', 'draft') RETURNING id`,
        [bCompany],
      );
      // B: biriktirilgan namuna, asosiy fayli yuklangan qoralama protokol
      const s = await request(app)
        .post('/api/v1/samples')
        .set({ Authorization: `Bearer ${tokens.kontrolyorB}` })
        .send({ type: 'raw_material', substanceName: 'B namuna' })
        .expect(201);
      bSample = s.body.data.id as string;
      await request(app)
        .post(`/api/v1/samples/${bSample}/assign`)
        .set(authB())
        .send({ chemistId: users.chemistB!.id })
        .expect(200);
      const list = await request(app)
        .get(`/api/v1/protocols/sample/${bSample}`)
        .set({ Authorization: `Bearer ${tokens.chemistB}` });
      bProtocol = list.body.data[0].id as string;
      await request(app)
        .post(`/api/v1/protocols/${bProtocol}/file`)
        .set({ Authorization: `Bearer ${tokens.chemistB}` })
        .attach('file', textPdf('B protokol'), 'p.pdf')
        .expect(200);
    });

    const chemistB = () => ({ Authorization: `Bearer ${tokens.chemistB}` });

    it('namuna: boshqa kompaniya kimyogariga biriktirib bo‘lmaydi', async () => {
      const s = await request(app)
        .post('/api/v1/samples')
        .set({ Authorization: `Bearer ${tokens.kontrolyorB}` })
        .send({ type: 'raw_material', substanceName: 'B namuna 2' })
        .expect(201);
      const res = await request(app)
        .post(`/api/v1/samples/${s.body.data.id}/assign`)
        .set(authB())
        .send({ chemistId: users.chemistA!.id });
      expect(res.status).toBe(404);
    });

    for (const field of ['equipmentId', 'ndId', 'sensorConfigId'] as const) {
      it(`protokol yuborish: A ning ${field} si → 404, protokol qoralama qoladi`, async () => {
        const value = { equipmentId: a.equipment, ndId: a.nd, sensorConfigId: a.sensor }[field];
        const res = await request(app)
          .post(`/api/v1/protocols/${bProtocol}/submit`)
          .set(chemistB())
          .send({ analysisDate: '2026-03-10', [field]: value });
        expect(res.status).toBe(404);
        const { rows } = await query<{ status: string }>(
          `SELECT status FROM protocols WHERE id = $1`,
          [bProtocol],
        );
        expect(rows[0]!.status).toBe('draft');
      });
    }

    it('OOS: B namunasiga A protokoli bog‘lanmaydi', async () => {
      const res = await request(app)
        .post('/api/v1/oos')
        .set(authB())
        .send({
          sampleId: bSample,
          protocolId: protocolA,
          testName: 'Assay',
          resultValue: '90',
          specLimit: '98–102',
        });
      expect(res.status).toBe(404);
    });

    it('ND: B ND siga A kimyogari/apparati va A katalog reaktivi bog‘lanmaydi', async () => {
      for (const body of [{ chemistId: users.chemistA!.id }, { equipmentId: a.equipment }]) {
        const res = await request(app).put(`/api/v1/nd/${bNd}`).set(authB()).send(body);
        expect(res.status, JSON.stringify(body)).toBe(404);
      }
      const req = await request(app).post(`/api/v1/nd/${bNd}/requirements`).set(authB()).send({
        kind: 'reagent',
        methodName: 'Usul',
        reagentItemId: a.reagentItem,
        quantityPerAnalysis: 1,
        unit: 'ml',
      });
      expect(req.status).toBe(404);
    });
  });
});
