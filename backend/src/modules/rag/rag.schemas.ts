import { z } from 'zod';

export const ragJobIdParamSchema = z.object({ id: z.string().uuid() });
