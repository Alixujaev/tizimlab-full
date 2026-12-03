import type express from 'express';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { query } from '../src/config/database.js';
import { unlinkByChatId } from '../src/modules/telegram/telegram.service.js';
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

/**
 * R-ARCH-04: yozuv va uning audit yozuvi bitta tranzaksiyada. Audit yozuvi bazada majburan yiqitiladi
 * (`audit_log` triggeri, faqat shu test sxemasida) — asosiy yozuv ham bekor bo'lishi (rollback) kerak.
 */

describeDb('R-ARCH-04: audit yiqilsa yozuv ham bekor qilinadi', () => {
  let db: Awaited<ReturnType<typeof setupAuthDb>>;
  let app: express.Express;
  let company: TestCompany;
  let labHead: TestUser;
  let token = '';
  const auth = () => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    db = await setupAuthDb();
    app = testApp().app;
    company = await createCompany({ name: 'Atomik' });
    labHead = await createUser({ role: 'lab_head', company });
    token = (await loginAs(app, labHead)).accessToken;
    await query(`CREATE FUNCTION test_fail_audit() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN RAISE EXCEPTION 'audit test failure'; END $$`);
  });
  afterAll(() => db.teardown());

  /** Faqat sinalayotgan amallar audit'ini yiqitadi (login/sessiya audit'lari ishlayveradi). */
  beforeEach(async () => {
    await query(`CREATE TRIGGER test_fail_audit BEFORE INSERT ON audit_log FOR EACH ROW
      WHEN (NEW.table_name IN ('sensor_configs', 'temperature_alerts', 'users', 'companies'))
      EXECUTE FUNCTION test_fail_audit()`);
  });
  afterEach(async () => {
    await query(`DROP TRIGGER IF EXISTS test_fail_audit ON audit_log`);
  });

  const withoutTrigger = async <T>(fn: () => Promise<T>): Promise<T> => {
    await query(`DROP TRIGGER IF EXISTS test_fail_audit ON audit_log`);
    try {
      return await fn();
    } finally {
      await query(`CREATE TRIGGER test_fail_audit BEFORE INSERT ON audit_log FOR EACH ROW
        WHEN (NEW.table_name IN ('sensor_configs', 'temperature_alerts', 'users', 'companies'))
        EXECUTE FUNCTION test_fail_audit()`);
    }
  };

  const sensorRow = (id: string) =>
    query<{ location_name: string }>(`SELECT location_name FROM sensor_configs WHERE id = $1`, [id]);

  async function seedSensor(sensorId: string): Promise<string> {
    return (
      await query<{ id: string }>(
        `INSERT INTO sensor_configs (company_id, sensor_id, location_name, temp_min, temp_max)
         VALUES ($1, $2, 'Asl xona', 15, 25) RETURNING id`,
        [company.id, sensorId],
      )
    ).rows[0]!.id;
  }

  describe('temperature', () => {
    it('createSensorConfig: sensor yaratilmaydi', async () => {
      const res = await request(app)
        .post('/api/v1/temperature/sensors')
        .set(auth())
        .send({ sensorId: 'ATOM-1', locationName: 'Xona', tempMin: 15, tempMax: 25 });
      expect(res.status).toBe(500);
      const { rows } = await query(`SELECT 1 FROM sensor_configs WHERE sensor_id = 'ATOM-1'`);
      expect(rows).toHaveLength(0);
    });

    it('updateSensorConfig: o‘zgarish bekor qilinadi', async () => {
      const id = await seedSensor('ATOM-2');
      const res = await request(app)
        .put(`/api/v1/temperature/sensors/${id}`)
        .set(auth())
        .send({ locationName: 'Yangi nom' });
      expect(res.status).toBe(500);
      expect((await sensorRow(id)).rows[0]!.location_name).toBe('Asl xona');
    });

    it('deleteSensorConfig: sensor o‘chmaydi', async () => {
      const id = await seedSensor('ATOM-3');
      const res = await request(app).delete(`/api/v1/temperature/sensors/${id}`).set(auth());
      expect(res.status).toBe(500);
      expect((await sensorRow(id)).rows).toHaveLength(1);
    });

    it('resolveAlert: alert hal qilinmagan holda qoladi', async () => {
      const sensor = await seedSensor('ATOM-4');
      const reading = (
        await query<{ id: string }>(
          `INSERT INTO temperature_readings (company_id, sensor_config_id, temperature, alert_triggered)
           VALUES ($1, $2, 40, true) RETURNING id`,
          [company.id, sensor],
        )
      ).rows[0]!.id;
      const alert = (
        await query<{ id: string }>(
          `INSERT INTO temperature_alerts (company_id, sensor_config_id, reading_id, temperature, alert_type)
           VALUES ($1, $2, $3, 40, 'high') RETURNING id`,
          [company.id, sensor, reading],
        )
      ).rows[0]!.id;
      const res = await request(app)
        .post(`/api/v1/temperature/alerts/${alert}/resolve`)
        .set(auth())
        .send({ resolutionNote: 'Tekshirildi' });
      expect(res.status).toBe(500);
      const { rows } = await query<{ resolved_at: Date | null }>(
        `SELECT resolved_at FROM temperature_alerts WHERE id = $1`,
        [alert],
      );
      expect(rows[0]!.resolved_at).toBeNull();
    });

    it('nazorat: trigger yo‘q bo‘lsa yozuv va audit birga saqlanadi', async () => {
      await withoutTrigger(async () => {
        const res = await request(app)
          .post('/api/v1/temperature/sensors')
          .set(auth())
          .send({ sensorId: 'ATOM-OK', locationName: 'Xona', tempMin: 15, tempMax: 25 });
        expect(res.status).toBe(201);
        const { rows } = await query(
          `SELECT 1 FROM audit_log WHERE table_name = 'sensor_configs' AND record_id = $1`,
          [res.body.data.id],
        );
        expect(rows).toHaveLength(1);
      });
    });
  });

  describe('telegram', () => {
    const link = (userId: string, chatId: number) =>
      query(`UPDATE users SET telegram_chat_id = $2, telegram_linked_at = now() WHERE id = $1`, [
        userId,
        chatId,
      ]);
    const chatOf = async (userId: string) =>
      (
        await query<{ telegram_chat_id: string | null }>(
          `SELECT telegram_chat_id FROM users WHERE id = $1`,
          [userId],
        )
      ).rows[0]!.telegram_chat_id;

    it('unlinkTelegram: bog‘lanish saqlanib qoladi', async () => {
      await link(labHead.id, 900001);
      const res = await request(app).post('/api/v1/telegram/unlink').set(auth());
      expect(res.status).toBe(500);
      expect(await chatOf(labHead.id)).toBe('900001');
    });

    it('unlinkByChatId: bog‘lanish saqlanib qoladi', async () => {
      const other = await createUser({ role: 'chemist', company });
      await link(other.id, 900002);
      await expect(unlinkByChatId(900002)).rejects.toThrow();
      expect(await chatOf(other.id)).toBe('900002');
    });
  });

  describe('rag', () => {
    it('/rag/reindex: navbatga qo‘shilgan joblar bekor qilinadi', async () => {
      await query(
        `INSERT INTO normative_documents (company_id, code, name, status, approved_at)
         VALUES ($1, 'ND-ATOM', 'ND', 'approved', now())`,
        [company.id],
      );
      const count = async () =>
        Number(
          (
            await query<{ n: string }>(
              `SELECT count(*)::text AS n FROM rag_index_jobs WHERE company_id = $1`,
              [company.id],
            )
          ).rows[0]!.n,
        );
      const before = await count();
      const res = await request(app).post('/api/v1/rag/reindex').set(auth());
      expect(res.status).toBe(500);
      expect(await count()).toBe(before);

      await withoutTrigger(async () => {
        const ok = await request(app).post('/api/v1/rag/reindex').set(auth());
        expect(ok.status).toBe(200);
        expect(ok.body.data.queued).toBeGreaterThan(0);
        expect(await count()).toBeGreaterThan(before);
      });
    });
  });
});
