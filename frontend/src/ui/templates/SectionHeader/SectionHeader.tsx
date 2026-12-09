import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  /** Sarlavha id'si (`aria-labelledby` uchun). */
  id?: string;
  /** Sarlavha o'zgarganda ekran o'quvchiga e'lon qilinsin (masalan, oy almashganda). */
  live?: boolean;
  className?: string;
}

/**
 * Sahifa ichidagi bo'lim sarlavhasi (kartalardan tashqarida): yagona o'lcham — h2 `text-lg`.
 * Karta ichidagi sarlavha uchun — `Card title`, kichik blok uchun — `Panel title`.
 */
export function SectionHeader({
  title,
  description,
  actions,
  id,
  live = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2
          id={id}
          aria-live={live ? 'polite' : undefined}
          className="text-lg font-semibold text-fg"
        >
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-fg-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
