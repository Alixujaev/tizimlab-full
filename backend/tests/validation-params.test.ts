import type express from 'express';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';
import { query } from '../src/config/database.js';
import type { Role } from '../src/modules/auth/auth.types.js';
import { testApp } from './helpers/app.js';
import { createCompany, createUser, loginAs, setupAuthDb } from './helpers/auth.js';
import { describeDb } from './helpers/db.js';
import { MemoryStorage } from './helpers/memoryStorage.js';
import { textPdf } from './helpers/pdf.js';
import { listRoutes, recordMountPaths, routeKey } from './helpers/routes.js';

/**
 * R-SEC-04: kiruvchi ma'lumot Zod/markaziy tekshiruvdan o'tadi.
 * - `:id`/`:sampleId` UUID parametrlari (companies, admin/users, substances, samples, registry, stability) —
 *   `requireUuidParams` orqali; noto'g'ri id → 400 VALIDATION_ERROR (Postgres 22P02 ga tayanmasdan).
 * - `POST /reagents/:id/documents` `docType` — fayl R2 ga yozilishidan OLDIN tekshiriladi.
 * - `GET /reagents/expenses/calendar` `month` — YYYY-MM.
 */

recordMountPaths();

const UUID_PARAM_PREFIXES = [
  '/api/v1/companies/',
  '/api/v1/admin/users/',
  '/api/v1/substances/',
  '/api/v1/samples/',
  '/api/v1/registry/',
  '/api/v1/stability/',
];

describeDb('R-SEC-04: markaziy UUID va maydon validatsiyasi', () => {
  let db: Awaited<ReturnType<typeof setupAuthDb>>;
  let app: express.Express;
  const storage = new MemoryStorage();
  const tokens = {} as Record<Role, string>;
  let reagentId = '';

  beforeAll(async () => {
    db = await setupAuthDb();
    app = testApp({ storage }).app;
    const company = await createCompany({ name: 'Validatsiya' });
    for (const role of ['lab_head', 'super_admin'] as const) {
      const u = await createUser({ role, company: role === 'super_admin' ? null : company });
      tokens[role] = (await loginAs(app, u)).accessToken;
    }
    reagentId = (
      await query<{ id: string }>(
        `INSERT INTO reagents (company_id, name, unit, quantity) VALUES ($1, 'R', 'ml', 1) RETURNING id`,
        [company.id],
      )
    ).rows[0]!.id;
  });
  afterAll(() => db.teardown());
  beforeEach(() => storage.reset());

  it('noto‘g‘ri UUID parametr → 400 VALIDATION_ERROR (barcha tegishli route’lar)', async () => {
    const routes = listRoutes(app).filter(
      (r) =>
        UUID_PARAM_PREFIXES.some((p) => r.path.startsWith(p)) && /:(id|sampleId)\b/.test(r.path),
    );
    expect(routes.length).toBeGreaterThan(30);
    const failures: string[] = [];
    for (const r of routes) {
      const url = r.path.replace(/:(id|sampleId)\b/g, 'not-a-uuid').replace(/:\w+/g, 'x');
      const role: Role = r.path.startsWith('/api/v1/companies/') ? 'super_admin' : 'lab_head';
      const res = await request(app)
        [r.method.toLowerCase() as 'get'](url)
        .set('Authorization', `Bearer ${tokens[role]}`)
        .send({});
      if (res.status !== 400 || res.body.error?.code !== 'VALIDATION_ERROR')
        failures.push(`${routeKey(r)} → ${res.status} ${res.body.error?.code ?? ''}`);
    }
    expect(failures).toEqual([]);
  });

  it('to‘g‘ri UUID parametr tekshiruvdan o‘tadi (404 — topilmadi, 400 emas)', async () => {
    const res = await request(app)
      .get('/api/v1/samples/00000000-0000-4000-8000-000000000000')
      .set('Authorization', `Bearer ${tokens.lab_head}`);
    expect(res.status).toBe(404);
  });

  it('reaktiv hujjati: noto‘g‘ri docType → 400 va R2 ga hech narsa yozilmaydi', async () => {
    const res = await request(app)
      .post(`/api/v1/reagents/${reagentId}/documents`)
      .set('Authorization', `Bearer ${tokens.lab_head}`)
      .field('docType', 'boshqa')
      .attach('file', textPdf('hujjat'), 'doc.pdf');
    expect(res.status).toBe(400);
    expect(res.body.error.details[0].path).toBe('body.docType');
    expect(storage.objects.size).toBe(0);

    const ok = await request(app)
      .post(`/api/v1/reagents/${reagentId}/documents`)
      .set('Authorization', `Bearer ${tokens.lab_head}`)
      .attach('file', textPdf('hujjat'), 'doc.pdf');
    expect(ok.status).toBe(201);
    expect(ok.body.data.docType).toBe('passport'); // standart qiymat
    expect(storage.objects.size).toBe(1);
  });

  it('xarajatlar kalendari: month YYYY-MM bo‘lishi shart', async () => {
    const auth = { Authorization: `Bearer ${tokens.lab_head}` };
    for (const month of ['2026-13', '2026-1', 'abc', "2026-01' OR 1=1"]) {
      const res = await request(app)
        .get('/api/v1/reagents/expenses/calendar')
        .query({ month })
        .set(auth);
      expect(res.status, month).toBe(400);
    }
    await request(app)
      .get('/api/v1/reagents/expenses/calendar')
      .query({ month: '2026-03' })
      .set(auth)
      .expect(200);
    await request(app).get('/api/v1/reagents/expenses/calendar').set(auth).expect(200);
  });
});
