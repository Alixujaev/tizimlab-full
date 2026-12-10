import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon, type IconName } from '../../atoms/Icon';
import { cx } from '../../lib/cx';

const iconTones = {
  primary: 'bg-primary-subtle text-primary-subtle-fg',
  success: 'bg-success-subtle text-success-fg',
  warning: 'bg-warning-subtle text-warning-fg',
  danger: 'bg-danger-subtle text-danger-fg',
  info: 'bg-info-subtle text-info-fg',
  accent: 'bg-accent-subtle text-accent-fg',
} as const;

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  /** Berilsa — karta havola (tegishli ro'yxatga o'tadi). */
  to?: string;
  icon?: IconName;
  tone?: keyof typeof iconTones;
  /** Diqqat talab qiladi (masalan, tasdiq kutayotganlar > 0). */
  highlight?: boolean;
  hint?: ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  to,
  icon,
  tone = 'primary',
  highlight = false,
  hint,
  className,
}: StatCardProps) {
  // Yorliq va qiymat bitta ota-elementda (o'qilishi: "yorliq qiymat"); ikon burchakda bezak sifatida
  const body = (
    <>
      {icon && (
        <span
          aria-hidden="true"
          className={cx(
            'absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg sm:right-4 sm:top-4 sm:size-9',
            iconTones[tone],
          )}
        >
          <Icon name={icon} size="sm" />
        </span>
      )}
      {/* Mobil 2-ustunli to'rda yorliq kesilmasin — 2 qatorgacha o'raladi */}
      <span
        className={cx(
          'line-clamp-2 text-sm leading-snug font-medium break-words text-fg-muted',
          icon && 'pr-7 sm:pr-12',
        )}
      >
        {label}
      </span>
      <span
        className={cx(
          'mt-2 block truncate text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl',
          highlight ? 'text-warning-fg' : 'text-fg',
        )}
      >
        {value}
      </span>
      {hint && <span className="mt-1 block text-xs text-fg-muted truncate">{hint}</span>}
    </>
  );
  const base = cx(
    'relative block min-w-0 overflow-hidden rounded-xl border bg-surface p-4 shadow-sm sm:p-5',
    highlight ? 'border-warning-line' : 'border-line',
    className,
  );
  return to ? (
    <Link
      to={to}
      className={cx(
        base,
        'transition-[border-color,box-shadow,transform] motion-base focus-ring hover:-translate-y-0.5 hover:border-primary-line hover:shadow-md',
      )}
    >
      {body}
    </Link>
  ) : (
    <div className={base}>{body}</div>
  );
}
