import type { ZodType } from 'zod';
import { logger } from '../../utils/logger.js';
import {
  AI_DEFAULT_TIMEOUT_MS,
  AiUpstreamError,
  type AiChatRequest,
  type AiChatResponse,
  type AiContentPart,
  type AiExtractRequest,
  type AiExtractResponse,
  type AiFileInput,
} from './ai.client.js';

/**
 * D-201: AI provayderdan mustaqil qatlam. Servislar (ekstraksiya, ND, OCR, peak, OOS chat) FAQAT `LlmProvider`
 * ni biladi. Har provayder — yupqa "transport" (HTTP/SDK chaqiruvi + xato o'girish); Zod tekshiruvi provayderdan
 * qat'i nazar shu yerda bir xil bajariladi: javob sxemaga mos kelmasa `AI_SCHEMA_MISMATCH` (servisda status=failed).
 */

export const AI_PROVIDERS = ['openai', 'gemini', 'anthropic', 'mock'] as const;
export type AiProviderName = (typeof AI_PROVIDERS)[number];

export interface LlmUsage {
  model: string;
  inputTokens: number | null;
  outputTokens: number | null;
}

export interface ExtractStructuredRequest<T> {
  systemPrompt: string;
  instruction: string;
  files: AiFileInput[];
  /** Qo'shimcha kontekst bo'laklari (retrieval matni, chat ilovalari) — `instruction` dan oldin. */
  parts?: AiContentPart[];
  /** Provayderga yuboriladigan structured-output sxemasi (Zod sxemasi bilan qo'lda sinxron). */
  jsonSchema: Record<string, unknown>;
  /** Yakuniy hakam — har provayder javobi shundan o'tadi. */
  zodSchema: ZodType<T>;
  maxTokens?: number;
  /** Berilmasa 0 (deterministik ekstraksiya); qo'llamaydigan transport e'tiborsiz qoldiradi. */
  temperature?: number;
}

export interface LlmProvider {
  readonly name: AiProviderName;
  readonly model: string;
  extractStructured<T>(req: ExtractStructuredRequest<T>): Promise<{ data: T; usage: LlmUsage }>;
  chat(req: AiChatRequest): Promise<{ text: string; usage: LlmUsage }>;
}

/** Provayderga xos past darajali qism. */
export interface ProviderTransport {
  readonly name: AiProviderName;
  readonly model: string;
  extract(req: AiExtractRequest): Promise<AiExtractResponse>;
  chat(req: AiChatRequest): Promise<AiChatResponse>;
}

export function createLlmProvider(transport: ProviderTransport): LlmProvider {
  return {
    name: transport.name,
    model: transport.model,
    async extractStructured<T>(req: ExtractStructuredRequest<T>) {
      const res = await transport.extract({
        system: req.systemPrompt,
        instruction: req.instruction,
        files: req.files,
        parts: req.parts,
        jsonSchema: req.jsonSchema,
        maxTokens: req.maxTokens,
        temperature: req.temperature ?? 0,
      });
      const usage: LlmUsage = {
        model: res.model,
        inputTokens: res.inputTokens,
        outputTokens: res.outputTokens,
      };
      const parsed = req.zodSchema.safeParse(res.json);
      if (!parsed.success) throw new AiUpstreamError('AI_SCHEMA_MISMATCH', undefined, usage);
      return { data: parsed.data, usage };
    },
    async chat(req) {
      const res = await transport.chat(req);
      return {
        text: res.text,
        usage: { model: res.model, inputTokens: res.inputTokens, outputTokens: res.outputTokens },
      };
    },
  };
}

// ---------------------------------------------------------------- HTTP adapterlar uchun umumiy yordamchilar

export { AI_DEFAULT_TIMEOUT_MS };
export const AI_MAX_OUTPUT_TOKENS = 8_000;

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

export interface HttpAdapterOptions {
  apiKey: string;
  model: string;
  /** Har urinish uchun alohida (AI_TIMEOUT_MS). */
  timeoutMs?: number;
  /** Qo'shimcha urinishlar soni (429/5xx/tarmoq/timeout; kvota tugagani emas). 0..2 */
  maxRetries?: number;
  /** Testlar uchun mock HTTP. */
  fetch?: FetchLike;
  sleep?: (ms: number) => Promise<void>;
  /** Jitter uchun [0,1) — testlarda deterministik. */
  random?: () => number;
  baseUrl?: string;
}

/** Hisob/kvota bilan bog'liq 429 — qayta urinish foyda bermaydi (OpenAI/Gemini xato kodlari). */
const NON_RETRYABLE_429 = /quota|credit|billing|spend|usage_limit|insufficient/i;
/** Generatsiya xavfsizlik sababli bloklandi (Gemini "generation blocked" kodlari va h.k.). */
const BLOCKED_CODES =
  /^(safety|recitation|prohibited_content|spii|blocklist|image_safety|content_filter)$/i;

interface ErrorBody {
  error?: { code?: unknown; type?: unknown; status?: unknown; details?: { reason?: unknown }[] };
}

/** Xato tanasidan mashina kodlari (Google javobi massiv ichida keladi: `[{ error }]`). */
function errorCodeOf(body: unknown): string {
  const first = (Array.isArray(body) ? body[0] : body) as ErrorBody | null;
  const e = first?.error;
  const reasons = Array.isArray(e?.details) ? e.details.map((d) => d?.reason) : [];
  return [e?.code, e?.type, e?.status, ...reasons].filter((v) => typeof v === 'string').join(' ');
}

/** Kalit yaroqsiz — Google buni 400 bilan qaytaradi (rasmiy javob: `reason: API_KEY_INVALID`). */
const AUTH_CODES = /(API_KEY_INVALID|UNAUTHENTICATED|PERMISSION_DENIED|invalid_api_key)/;

/** HTTP status → bizning `AI_*` kodimiz. Provayder xabar matni hech qayerga chiqarilmaydi. */
export function mapHttpError(status: number, body: unknown): AiUpstreamError {
  const code = errorCodeOf(body);
  if (code.split(' ').some((c) => BLOCKED_CODES.test(c)))
    return new AiUpstreamError('AI_REFUSED', status);
  if (AUTH_CODES.test(code)) return new AiUpstreamError('AI_AUTH_ERROR', status);
  if (status === 401 || status === 402 || status === 403)
    return new AiUpstreamError('AI_AUTH_ERROR', status);
  if (status === 429) {
    const err = new AiUpstreamError('AI_UPSTREAM_RATE_LIMITED', 429);
    if (NON_RETRYABLE_429.test(code)) err.retryable = false;
    return err;
  }
  if (status === 408 || status >= 500) return new AiUpstreamError('AI_UPSTREAM_ERROR', status);
  return new AiUpstreamError('AI_BAD_REQUEST', status);
}

/** HTTP javobli xato: faqat 429/408/5xx; tarmoq xatosi va timeout (httpStatus yo'q) — qayta urinadi. */
const isRetryable = (err: AiUpstreamError) => {
  if (err.retryable === false) return false;
  if (err.httpStatus === undefined)
    return err.code === 'AI_TIMEOUT' || err.code === 'AI_UPSTREAM_ERROR';
  return err.httpStatus === 429 || err.httpStatus === 408 || err.httpStatus >= 500;
};

/** Timeout'da qayta urinish ko'pi bilan 1 marta (jami 2 urinish) — sekin javob uzoq kutishga aylanmasin. */
export const AI_TIMEOUT_MAX_RETRIES = 1;

/** Qayta urinish oldidan kutish: 1s, 3s (+ 0..500ms jitter — parallel so'rovlar bir vaqtda urilmasin). */
export const AI_RETRY_BACKOFF_MS = [1_000, 3_000] as const;
export const AI_RETRY_JITTER_MS = 500;

/**
 * POST JSON: har urinishga alohida timeout (AbortSignal); 429/408/5xx va tarmoq xatosida 2 martagacha,
 * timeout da 1 marta qayta urinadi (backoff + jitter). Boshqa 4xx, yaroqsiz JSON va Zod xatosi qayta urinilmaydi.
 * Xato kodi — oxirgi urinishniki (o'zgarmaydi); urinishlar soni logga yoziladi (mazmunsiz).
 */
export async function postJson(
  opts: HttpAdapterOptions,
  url: string,
  headers: Record<string, string>,
  body: unknown,
): Promise<unknown> {
  const doFetch = opts.fetch ?? ((u, i) => fetch(u, i));
  const timeout = opts.timeoutMs ?? AI_DEFAULT_TIMEOUT_MS;
  const maxRetries = Math.max(0, Math.min(2, opts.maxRetries ?? 2));
  const sleep = opts.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const random = opts.random ?? Math.random;
  const payload = JSON.stringify(body);
  let timeoutRetries = 0;

  for (let attempt = 0; ; attempt++) {
    const attempts = attempt + 1;
    let err: AiUpstreamError;
    try {
      const res = await doFetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...headers },
        body: payload,
        signal: AbortSignal.timeout(timeout),
      });
      const json: unknown = await res.json().catch(() => null);
      if (res.ok) {
        if (attempts > 1)
          logger.info('AI so‘rovi qayta urinishdan so‘ng bajarildi', {
            model: opts.model,
            attempts,
          });
        if (json === null) throw new AiUpstreamError('AI_INVALID_JSON');
        return json;
      }
      err = mapHttpError(res.status, json);
    } catch (e) {
      if (e instanceof AiUpstreamError) throw e;
      const name = e instanceof Error ? e.name : '';
      err =
        name === 'TimeoutError' || name === 'AbortError'
          ? new AiUpstreamError('AI_TIMEOUT')
          : new AiUpstreamError('AI_UPSTREAM_ERROR');
    }
    const info = { model: opts.model, attempts, code: err.code, httpStatus: err.httpStatus };
    const timeoutCapped = err.code === 'AI_TIMEOUT' && timeoutRetries >= AI_TIMEOUT_MAX_RETRIES;
    if (attempt < maxRetries && isRetryable(err) && !timeoutCapped) {
      if (err.code === 'AI_TIMEOUT') timeoutRetries++;
      logger.warn('AI so‘rovi qayta urinilmoqda', info);
      const delay = AI_RETRY_BACKOFF_MS[attempt] ?? AI_RETRY_BACKOFF_MS[1];
      await sleep(delay + Math.floor(random() * AI_RETRY_JITTER_MS));
      continue;
    }
    logger.warn('AI so‘rovi muvaffaqiyatsiz', info);
    throw err;
  }
}

export function parseJsonText(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new AiUpstreamError('AI_INVALID_JSON');
  }
}

export const base64Of = (file: AiFileInput) => file.data.toString('base64');

/** Chat tarixini bitta matnga (rollar belgisi bilan) — tur-bo'lak tuzilmasi provayderlarda turlicha. */
export function transcriptOf(messages: AiChatRequest['messages']): string {
  return messages
    .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
    .join('\n\n');
}
