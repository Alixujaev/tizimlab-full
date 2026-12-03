import { query, withTransaction } from '../../config/database.js';
import { NotFoundError } from '../../utils/errors.js';
import { writeAudit } from '../audit/audit.service.js';
import type { EmbeddingProvider } from './rag.embedding.js';
import { enqueueAllApproved } from './rag.indexer.js';

/** D-191: indekslash holati, qayta indekslash va jobni qayta navbatga — faqat o'z kompaniyasi. */

export interface RagStatusDto {
  searchMode: 'hybrid' | 'fts_only';
  embeddingModel: string | null;
  jobs: { status: string; sourceType: string; count: number }[];
  chunks: { sourceType: string; count: number; withEmbedding: number }[];
  failed: {
    id: string;
    sourceType: string;
    sourceId: string;
    lastError: string | null;
    attempts: number;
    updatedAt: string;
  }[];
}

export async function getRagStatus(
  companyId: string,
  embedding: EmbeddingProvider | null,
): Promise<RagStatusDto> {
  const jobs = await query<{ status: string; source_type: string; n: string }>(
    `SELECT status, source_type, count(*)::text AS n FROM rag_index_jobs WHERE company_id = $1 GROUP BY 1, 2`,
    [companyId],
  );
  const chunks = await query<{ source_type: string; n: string; vec: string }>(
    `SELECT source_type, count(*)::text AS n, count(embedding)::text AS vec
       FROM doc_chunks WHERE company_id = $1 GROUP BY 1`,
    [companyId],
  );
  const failed = await query<{
    id: string;
    source_type: string;
    source_id: string;
    last_error: string | null;
    attempts: number;
    updated_at: Date;
  }>(
    `SELECT id, source_type, source_id, last_error, attempts, updated_at FROM rag_index_jobs
      WHERE company_id = $1 AND status = 'failed' ORDER BY updated_at DESC LIMIT 50`,
    [companyId],
  );
  return {
    searchMode: embedding ? 'hybrid' : 'fts_only',
    embeddingModel: embedding?.model ?? null,
    jobs: jobs.rows.map((j) => ({
      status: j.status,
      sourceType: j.source_type,
      count: Number(j.n),
    })),
    chunks: chunks.rows.map((c) => ({
      sourceType: c.source_type,
      count: Number(c.n),
      withEmbedding: Number(c.vec),
    })),
    failed: failed.rows.map((f) => ({
      id: f.id,
      sourceType: f.source_type,
      sourceId: f.source_id,
      lastError: f.last_error,
      attempts: f.attempts,
      updatedAt: new Date(f.updated_at).toISOString(),
    })),
  };
}

/** Navbatga qo'shish va audit bitta tranzaksiyada (R-ARCH-04). */
export async function reindexCompany(
  companyId: string,
  userId: string,
): Promise<{ queued: number }> {
  return withTransaction(async (tx) => {
    const queued = await enqueueAllApproved(companyId, tx);
    await writeAudit(tx, {
      userId,
      companyId,
      action: 'rag_reindex',
      // D-80: record_id faqat auth da NULL — qayta indekslangan kompaniya
      tableName: 'companies',
      recordId: companyId,
      newValues: { queued },
    });
    return { queued };
  });
}

export async function retryJob(
  companyId: string,
  jobId: string,
): Promise<{ id: string; status: 'pending' }> {
  const { rows } = await query(
    `UPDATE rag_index_jobs SET status = 'pending', attempts = 0, run_after = now(), last_error = NULL
      WHERE id = $1 AND company_id = $2 RETURNING id`,
    [jobId, companyId],
  );
  if (!rows.length) throw new NotFoundError('Job topilmadi');
  return { id: jobId, status: 'pending' };
}
