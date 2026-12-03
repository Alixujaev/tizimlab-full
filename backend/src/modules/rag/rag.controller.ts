import type { Request, Response } from 'express';
import { UnauthorizedError } from '../../utils/errors.js';
import { sendOk } from '../../utils/http.js';
import type { EmbeddingProvider } from './rag.embedding.js';
import * as ragService from './rag.service.js';

function companyOf(req: Request): string {
  if (!req.auth?.companyId) throw new UnauthorizedError();
  return req.auth.companyId;
}

export function createRagController(deps: { embedding: EmbeddingProvider | null }) {
  return {
    async status(req: Request, res: Response): Promise<void> {
      sendOk(res, await ragService.getRagStatus(companyOf(req), deps.embedding));
    },
    async reindex(req: Request, res: Response): Promise<void> {
      sendOk(res, await ragService.reindexCompany(companyOf(req), req.auth!.userId));
    },
    async retry(req: Request, res: Response): Promise<void> {
      const { id } = req.validated.params as { id: string };
      sendOk(res, await ragService.retryJob(companyOf(req), id));
    },
  };
}
