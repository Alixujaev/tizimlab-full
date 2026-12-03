import type express from 'express';
import request from 'supertest';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { query } from '../src/config/database.js';
import { ROLES, type Role } from '../src/modules/auth/auth.types.js';
import { MockAiClient } from './helpers/ai.js';
import { testApp } from './helpers/app.js';
import { createCompany, createUser, loginAs, setupAuthDb } from './helpers/auth.js';
import { describeDb } from './helpers/db.js';
import { MemoryStorage } from './helpers/memoryStorage.js';
import {
  allowedRoles,
  fillPath,
  listRoutes,
  recordMountPaths,
  routeKey,
  type RouteInfo,
} from './helpers/routes.js';

/**
 * R-ROLE-79: ruxsat matritsasidagi har bir TAQIQ backend'da 403 bilan majburlanadi.
 * Matritsa manbai — route'lardagi guard middleware'larining o'zi (`requireCompany`, `requireRole`,
 * `requirePermission` + `ROLE_PERMISSIONS`); testda qo'lda ikkinchi nusxa yo'q. Har route × taqiqlangan rol
 * uchun so'rov yuboriladi va 403 kutiladi (validatsiya/resurs tekshiruvidan OLDIN).
 */

recordMountPaths();

describeDb('R-ROLE-79: rol × endpoint matritsasi — har taqiq 403', () => {
  let db: Awaited<ReturnType<typeof setupAuthDb>>;
  let app: express.Express;
  const tokens = {} as Record<Role, string>;

  beforeAll(async () => {
    db = await setupAuthDb();
    app = testApp({
      storage: new MemoryStorage(),
      ai: { client: new MockAiClient(), userLimit: { max: 10_000, windowMs: 60_000 } },
    }).app;
    const company = await createCompany({ name: 'Rol matritsasi' });
    await query(`UPDATE companies SET ai_enabled = true WHERE id = $1`, [company.id]);
    for (const role of ROLES) {
      const user = await createUser({ role, company: role === 'super_admin' ? null : company });
      tokens[role] = (await loginAs(app, user)).accessToken;
    }
  });
  afterAll(() => db.teardown());

  const send = (r: RouteInfo, role: Role) =>
    request(app)
      [r.method.toLowerCase() as 'get'](fillPath(r.path))
      .set('Authorization', `Bearer ${tokens[role]}`)
      .send({});

  it('guard metama’lumoti route’lardan o‘qiladi (matritsa bo‘sh emas)', () => {
    const routes = listRoutes(app);
    const guarded = routes.filter((r) => allowedRoles(r).guarded);
    expect(guarded.length).toBeGreaterThan(140);
    // Namuna: kimyogar namunani biriktira olmaydi, lab_head biriktiradi
    const assign = routes.find((r) => routeKey(r) === 'POST /api/v1/samples/:id/assign')!;
    const { roles } = allowedRoles(assign);
    expect(roles.has('lab_head')).toBe(true);
    expect(roles.has('chemist')).toBe(false);
    expect(roles.has('super_admin')).toBe(false);
  });

  it('har route × taqiqlangan rol → 403', async () => {
    const failures: string[] = [];
    let checked = 0;
    for (const r of listRoutes(app)) {
      const { roles, guarded } = allowedRoles(r);
      if (!guarded) continue;
      for (const role of ROLES) {
        if (roles.has(role)) continue;
        const res = await send(r, role);
        checked++;
        if (res.status !== 403) failures.push(`${routeKey(r)} [${role}] → ${res.status}`);
      }
    }
    expect(failures).toEqual([]);
    expect(checked).toBeGreaterThan(300);
  });
});
