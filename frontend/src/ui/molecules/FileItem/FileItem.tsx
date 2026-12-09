import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import { cx } from '../../lib/cx';
import { Panel } from '../Panel';

export interface FileItemProps {
  /** Fayl nomi (yoki nom + belgi). */
  name: ReactNode;
  /** Qo'shimcha qator(lar): hajm, sana, muallif. */
  meta?: ReactNode;
  /** O'ng tomondagi amallar (Yuklab olish, O'chirish ...). */
  actions?: ReactNode;
  icon?: IconName;
  /** `soft` — karta ichida (standart), `surface` — rangli fon yoki to'r (grid) ichida. */
  tone?: 'soft' | 'surface';
  as?: 'div' | 'li';
  className?: string;
}

/**
 * Yuklangan fayl qatori — protokol, pasport, reaktiv hujjatlari va boshqa joylarda bitta ko'rinish
 * (avval har birida ikon o'lchami, radius va padding boshqacha edi).
 */
export function FileItem({
  name,
  meta,
  actions,
  icon = 'file-text',
  tone = 'soft',
  as = 'div',
  className,
}: FileItemProps) {
  return (
    <Panel
      as={as}
      tone={tone}
      padding="sm"
      className={cx(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary-subtle text-primary-subtle-fg">
          <Icon name={icon} size="sm" />
        </span>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-fg">{name}</div>
          {meta && <div className="text-xs text-fg-muted">{meta}</div>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-1.5">{actions}</div>}
    </Panel>
  );
}
