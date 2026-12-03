import { Router } from 'express';
import type { AuthMiddleware } from '../../middleware/authenticate.js';
import { requireCompany, requirePermission } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { createRagController } from './rag.controller.js';
import type { EmbeddingProvider } from './rag.embedding.js';
import { ragJobIdParamSchema } from './rag.schemas.js';

/**
 * D-191: indekslash holati va qayta indekslash (lab_head, admin — `rag:manage`). Faqat o'z kompaniyasi.
 * @openapi
 * /rag/status:
 *   get: { tags: [RAG], summary: "Indekslash holati: navbat, bo'laklar, xatolar, qidiruv rejimi", security: [{ bearerAuth: [] }], responses: { 200: { description: OK } } }
 * /rag/reindex:
 *   post: { tags: [RAG], summary: "Barcha tasdiqlangan manbalarni navbatga (backfill)", security: [{ bearerAuth: [] }], responses: { 200: { description: OK } } }
 * /rag/jobs/{id}/retry:
 *   post: { tags: [RAG], summary: "Xato bo'lgan jobni qayta navbatga", security: [{ bearerAuth: [] }], responses: { 200: { description: OK } } }
 */
export function createRagRouter(deps: {
  auth: AuthMiddleware;
  embedding: EmbeddingProvider | null;
}): Router {
  const router = Router();
  const guard = [...deps.auth.requireAuth, requireCompany, requirePermission('rag', 'manage')];
  const controller = createRagController({ embedding: deps.embedding });

  router.get('/status', ...guard, controller.status);
  router.post('/reindex', ...guard, controller.reindex);
  router.post(
    '/jobs/:id/retry',
    ...guard,
    validate({ params: ragJobIdParamSchema }),
    controller.retry,
  );
  return router;
}
