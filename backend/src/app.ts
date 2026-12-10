import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express, Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import type { Logger } from 'winston';
import type { Env } from './config/env.js';
import { mountSwagger } from './config/swagger.js';
import { createAuthMiddleware } from './middleware/authenticate.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { requestId } from './middleware/requestId.js';
import { createAdminRouter } from './modules/admin/admin.router.js';
import { createAnalyticsRouter } from './modules/analytics/analytics.router.js';
import { createAuthRouter } from './modules/auth/auth.router.js';
import { authConfigFromEnv, type AuthEnv } from './modules/auth/auth.types.js';
import {
  createLoginLimiter,
  LOGIN_LIMIT,
  type LoginLimitOptions,
} from './modules/auth/loginLimiter.js';
import { createRegistryRouter } from './modules/registry/registry.router.js';
import { createCompaniesRouter } from './modules/companies/companies.router.js';
import { createDashboardRouter } from './modules/dashboard/dashboard.router.js';
import { createNotificationsRouter } from './modules/notifications/notifications.router.js';
import { createProtocolsRouter } from './modules/protocols/protocols.router.js';
import { createSamplesRouter } from './modules/samples/samples.router.js';
import { createSubstancesRouter } from './modules/substances/substances.router.js';
import { createExpensesRouter, createReagentsRouter } from './modules/reagents/reagents.router.js';
import {
  createIngestLimiter,
  INGEST_LIMIT,
  type IngestLimitOptions,
} from './modules/temperature/ingestLimiter.js';
import { createTemperatureRouter } from './modules/temperature/temperature.router.js';
import { createStabilityRouter } from './modules/stability/stability.router.js';
import { createEquipmentRouter } from './modules/equipment/equipment.router.js';
import { createNdRouter } from './modules/nd/nd.router.js';
import { createConsumptionsRouter } from './modules/consumptions/consumptions.router.js';
import { createAuditRouter } from './modules/audit/audit.router.js';
import type { LlmProvider } from './modules/ai/ai.provider.js';
import { aiRuntime, createAiUserLimiter, type AiUserLimitOptions } from './modules/ai/ai.config.js';
import { createAiRouter } from './modules/ai/ai.router.js';
import { createHistoryRouter } from './modules/history/history.router.js';
import { createOosRouter } from './modules/oos/oos.router.js';
import { createPeaksRouter } from './modules/peaks/peaks.router.js';
import type { EmbeddingProvider } from './modules/rag/rag.embedding.js';
import { createRagRouter } from './modules/rag/rag.router.js';
import { createActivityRouter } from './modules/audit/activity.router.js';
import { createTelegramRouter } from './modules/telegram/telegram.router.js';
import { getTelegramBot } from './modules/telegram/telegram.bot.js';
import type { TelegramLimitOptions } from './modules/telegram/telegram.limiter.js';
import type { Bot } from 'grammy';
import type { FileStorage } from './modules/files/files.storage.js';
import { logger as defaultLogger } from './utils/logger.js';

export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
export const RATE_LIMIT_MAX = 2000;

export type AppEnv = AuthEnv &
  Pick<
    Env,
    | 'FRONTEND_URL'
    | 'TRUST_PROXY'
    | 'SWAGGER_USER'
    | 'SWAGGER_PASSWORD'
    | 'TELEGRAM_BOT_TOKEN'
    | 'TELEGRAM_BOT_USERNAME'
    | 'TELEGRAM_WEBHOOK_URL'
    | 'TELEGRAM_WEBHOOK_SECRET'
  >;

export interface AppDeps {
  env: AppEnv;
  /** DB holatini tekshiradi (`/health` uchun) — testlarda almashtiriladi. */
  pingDb: () => Promise<boolean>;
  logger?: Logger;
  /** Login rate-limit (D-66) — testlarda kichik/katta qiymat bilan almashtiriladi. */
  loginLimit?: LoginLimitOptions;
  /** Ingest rate-limit (D-141) — testlarda kichik/katta qiymat bilan almashtiriladi. */
  ingestLimit?: IngestLimitOptions;
  /** Telegram rate-limit — testlarda kichik qiymat bilan almashtiriladi. */
  telegramLimits?: {
    linkToken?: TelegramLimitOptions;
    webAppAuth?: TelegramLimitOptions;
  };
  bot?: Bot | null;
  /** Fayl xotirasi (R2); `null`/berilmagan — fayl endpointlari 503 (D-121). Testlarda xotiradagi adapter. */
  storage?: FileStorage | null;
  /** P18 AI (D-179): klient (`null` — AI o'chiq, 503) va limitlar. Testlarda mock klient. */
  ai?: {
    client: LlmProvider | null;
    maxFileMb?: number;
    dailyLimit?: number;
    userLimit?: AiUserLimitOptions;
    /** P19 (D-195): OOS chat kunlik limiti va foydalanuvchi rate-limiti */
    chatDailyLimit?: number;
    chatUserLimit?: AiUserLimitOptions;
  };
  /** P19 (D-190): embedding provayderi; `null` — faqat FTS. Testlarda mock. */
  embedding?: EmbeddingProvider | null;
  /** D-198: test rejimidagi disk fayllari (`/api/v1/__test/files`) — faqat NODE_ENV=test */
  testFilesRouter?: Router | null;
}

/** Express ilovasini yig'adi. Server ishga tushirish `server.ts` da (D-21). */
export function createApp({
  env,
  pingDb,
  logger = defaultLogger,
  loginLimit = LOGIN_LIMIT,
  ingestLimit = INGEST_LIMIT,
  telegramLimits,
  bot,
  storage = null,
  ai,
  embedding = null,
  testFilesRouter = null,
}: AppDeps): Express {
  const app = express();
  app.disable('x-powered-by');
  // Production doim reverse proxy ortida — rate-limit va audit haqiqiy mijoz IP'sini ko'rishi uchun.
  // `true` emas, faqat 1 hop: aks holda mijoz X-Forwarded-For bilan IP'ni soxtalashtira oladi.
  app.set('trust proxy', env.TRUST_PROXY || env.NODE_ENV === 'production' ? 1 : false);

  app.use(requestId(logger));
  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL ?? false,
      credentials: true,
    }),
  );
  app.use(cookieParser());
  app.use(express.json({ limit: '1mb' }));

  // Global rate-limit faqat production'da (spec §15)
  if (env.NODE_ENV === 'production') {
    app.use(
      rateLimit({
        windowMs: RATE_LIMIT_WINDOW_MS,
        limit: RATE_LIMIT_MAX,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        handler: (req, res) => {
          res.status(429).json({
            error: {
              code: 'RATE_LIMITED',
              message: "So'rovlar soni chegaradan oshdi, keyinroq urinib ko'ring",
              requestId: req.id,
            },
          });
        },
      }),
    );
  }

  app.get('/health', async (_req, res) => {
    const dbUp = await pingDb();
    res.status(dbUp ? 200 : 503).json({
      data: { status: dbUp ? 'ok' : 'degraded', db: dbUp ? 'up' : 'down' },
    });
  });

  // Modul routerlari: himoyalanganlari `auth.requireAuth` → `requireCompany` → `requireRole`/`requirePermission`
  const authConfig = authConfigFromEnv(env);
  const auth = createAuthMiddleware(authConfig);
  const api = Router();
  // Hosting health-check (autentifikatsiyasiz) — platformalar oddiy { status } kutadi
  api.get('/health', async (_req, res) => {
    const dbUp = await pingDb();
    res.status(dbUp ? 200 : 503).json({ status: dbUp ? 'ok' : 'error' });
  });
  api.use(
    '/auth',
    createAuthRouter({ config: authConfig, auth, loginLimiter: createLoginLimiter(loginLimit) }),
  );
  api.use('/companies', createCompaniesRouter({ auth }));
  api.use('/admin', createAdminRouter({ auth }));
  api.use('/substances', createSubstancesRouter({ auth }));
  api.use('/samples', createSamplesRouter({ auth, storage }));
  api.use('/protocols', createProtocolsRouter({ auth, storage }));
  api.use('/registry', createRegistryRouter({ auth, storage }));
  api.use('/notifications', createNotificationsRouter({ auth }));
  api.use('/dashboard', createDashboardRouter({ auth }));
  api.use('/analytics', createAnalyticsRouter({ auth }));
  api.use('/reagents', createReagentsRouter({ auth, storage }));
  api.use('/expenses', createExpensesRouter({ auth, storage }));
  api.use(
    '/temperature',
    createTemperatureRouter({ auth, ingestLimiter: createIngestLimiter(ingestLimit) }),
  );
  api.use('/stability', createStabilityRouter({ auth }));
  // P17 (D-175..D-177)
  api.use('/equipment', createEquipmentRouter({ auth }));
  api.use('/nd', createNdRouter({ auth, storage }));
  api.use('/consumptions', createConsumptionsRouter({ auth }));
  // P18 (D-179..D-187)
  const aiRt = aiRuntime({
    client: ai?.client ?? null,
    storage,
    maxFileMb: ai?.maxFileMb,
    dailyLimit: ai?.dailyLimit,
  });
  api.use(
    '/ai',
    createAiRouter({ auth, runtime: aiRt, userLimiter: createAiUserLimiter(ai?.userLimit) }),
  );
  // P19 (D-190..D-196)
  api.use('/peaks', createPeaksRouter({ auth }));
  api.use(
    '/oos',
    createOosRouter({
      auth,
      chat: { ai: aiRt, embedding, chatDailyLimit: ai?.chatDailyLimit ?? 300 },
      chatLimiter: createAiUserLimiter(ai?.chatUserLimit ?? { max: 6, windowMs: 60_000 }),
    }),
  );
  api.use('/rag', createRagRouter({ auth, embedding }));
  api.use('/history', createHistoryRouter({ auth }));
  api.use('/audit', createAuditRouter({ auth }));
  api.use('/activity', createActivityRouter({ auth }));
  api.use(
    '/telegram',
    createTelegramRouter({
      auth,
      config: authConfig,
      botToken: env.TELEGRAM_BOT_TOKEN,
      botUsername: env.TELEGRAM_BOT_USERNAME,
      webhookSecret: env.TELEGRAM_WEBHOOK_SECRET,
      getBot: () => bot ?? getTelegramBot(),
      linkTokenLimit: telegramLimits?.linkToken,
      webAppAuthLimit: telegramLimits?.webAppAuth,
    }),
  );
  if (testFilesRouter && env.NODE_ENV === 'test') api.use('/__test', testFilesRouter);
  app.use('/api/v1', api);

  if (env.NODE_ENV === 'development' && env.SWAGGER_USER && env.SWAGGER_PASSWORD) {
    mountSwagger(app, { user: env.SWAGGER_USER, password: env.SWAGGER_PASSWORD });
  }

  app.use(notFound);
  app.use(errorHandler(logger));
  return app;
}
