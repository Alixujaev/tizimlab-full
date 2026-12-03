import type { Request, Response } from 'express';
import { NotFoundError, UnauthorizedError } from '../../utils/errors.js';
import { sendOk, sendPaginated } from '../../utils/http.js';
import type {
  AddParameterInput,
  CompleteCheckpointInput,
  CreateCheckpointInput,
  CreateStudyInput,
  ListCheckpointsQuery,
  ListStudiesQuery,
  RecordResultsInput,
  UpdateCheckpointInput,
} from './stability.schemas.js';
import * as stabilityService from './stability.service.js';

export function createStabilityController() {
  return {
    async listStudies(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.listStudies(
        companyId,
        req.validated.query as ListStudiesQuery,
      );
      sendPaginated(res, result.items, result.meta);
    },

    async getStudyById(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.getStudyById(companyId, req.params.id as string);
      sendOk(res, result);
    },

    async getStudyBySampleId(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.getStudyBySampleId(
        companyId,
        req.params.sampleId as string,
      );
      if (!result) throw new NotFoundError('Namunaga tegishli faol stabilizatsiya tekshiruvi topilmadi');
      sendOk(res, result);
    },

    async createStudy(req: Request, res: Response): Promise<void> {
      const auth = req.auth;
      if (!auth?.companyId || !auth?.userId) throw new UnauthorizedError();
      const result = await stabilityService.createStudy(
        auth.companyId,
        auth.userId,
        req.validated.body as CreateStudyInput,
      );
      sendOk(res, result, 201);
    },

    async listCheckpoints(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.listCheckpoints(
        companyId,
        req.validated.query as ListCheckpointsQuery,
      );
      sendOk(res, result);
    },

    async getCheckpointById(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.getCheckpointById(companyId, req.params.id as string);
      sendOk(res, result);
    },

    async createCheckpoint(req: Request, res: Response): Promise<void> {
      const auth = req.auth;
      if (!auth?.companyId || !auth?.userId) throw new UnauthorizedError();
      const result = await stabilityService.createCheckpoint(
        auth.companyId,
        req.params.id as string,
        auth.userId,
        req.validated.body as CreateCheckpointInput,
      );
      sendOk(res, result, 201);
    },

    async updateCheckpoint(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      const result = await stabilityService.updateCheckpoint(
        companyId,
        req.params.id as string,
        req.validated.body as UpdateCheckpointInput,
      );
      sendOk(res, result);
    },

    async deleteCheckpoint(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      await stabilityService.deleteCheckpoint(companyId, req.params.id as string);
      res.status(204).end();
    },

    async addParameter(req: Request, res: Response): Promise<void> {
      const auth = req.auth;
      if (!auth?.companyId || !auth?.userId) throw new UnauthorizedError();
      const result = await stabilityService.addParameterToCheckpoint(
        auth.companyId,
        req.params.id as string,
        auth.userId,
        req.validated.body as AddParameterInput,
      );
      sendOk(res, result, 201);
    },

    async removeParameter(req: Request, res: Response): Promise<void> {
      const companyId = req.auth?.companyId;
      if (!companyId) throw new UnauthorizedError();
      await stabilityService.removeParameterFromCheckpoint(
        companyId,
        req.params.id as string,
        req.params.parameter as string,
      );
      res.status(204).end();
    },

    async recordResults(req: Request, res: Response): Promise<void> {
      const auth = req.auth;
      if (!auth?.companyId || !auth?.userId) throw new UnauthorizedError();
      const result = await stabilityService.recordResults(
        auth.companyId,
        req.params.id as string,
        { userId: auth.userId, role: auth.role },
        req.validated.body as RecordResultsInput,
      );
      sendOk(res, result);
    },

    async completeCheckpoint(req: Request, res: Response): Promise<void> {
      const auth = req.auth;
      if (!auth?.companyId || !auth?.userId) throw new UnauthorizedError();
      const body = req.validated.body as CompleteCheckpointInput;
      const result = await stabilityService.completeCheckpoint(
        auth.companyId,
        req.params.id as string,
        { userId: auth.userId, role: auth.role },
        body?.notes,
      );
      sendOk(res, result);
    },
  };
}
