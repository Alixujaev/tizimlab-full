import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cx } from '../../lib/cx';

/**
 * Ichki blok ohanglari — karta/modal ichidagi bo'limlar uchun yagona manba
 * (avval har sahifada `rounded-md/lg/xl` + turli fon/padding bilan qo'lda yozilardi).
 */
export const panelTones = {
  muted: 'border border-line bg-surface-muted',
  outline: 'border border-line',
  /** Rangli fon ustida (masalan, AiPanel ichida) oq kartacha. */
  surface: 'border border-line bg-surface',
  sunken: 'border border-line bg-surface-sunken',
  dashed: 'border border-dashed border-line-strong bg-surface-muted',
  warning: 'border border-warning-line bg-warning-subtle',
  danger: 'border border-danger-line',
  /** Chegarasiz yumshoq fon (qator ichidagi kichik blok). */
  soft: 'bg-surface-muted',
} as const;

export const panelPaddings = {
  none: '',
  sm: 'px-3 py-2',
  md: 'p-3',
  lg: 'px-4 py-3',
} as const;

type PanelElement = 'div' | 'section' | 'li' | 'p' | 'ul' | 'ol' | 'dl' | 'fieldset' | 'form';

type OwnProps<T extends PanelElement> = {
  as?: T;
  tone?: keyof typeof panelTones;
  padding?: keyof typeof panelPaddings;
  /** Berilsa — blok sarlavhasi (h3), o'ngida `actions`; mazmun ustun bo'lib joylashadi. */
  title?: ReactNode;
  titleAs?: 'h3' | 'h4';
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export type PanelProps<T extends PanelElement = 'div'> = OwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

/** Karta/modal ichidagi bo'lim yoki qator bloki: bitta radius (lg), ohang va padding shkalasi. */
export function Panel<T extends PanelElement = 'div'>({
  as,
  tone = 'muted',
  padding = 'md',
  title,
  titleAs: TitleTag = 'h3',
  actions,
  children,
  className,
  ...rest
}: PanelProps<T>) {
  const Tag = (as ?? 'div') as ElementType;
  const hasHeader = Boolean(title || actions);
  return (
    <Tag
      className={cx(
        'rounded-lg',
        panelTones[tone],
        panelPaddings[padding],
        hasHeader && 'flex flex-col gap-3',
        className,
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && <TitleTag className="text-sm font-semibold text-fg">{title}</TitleTag>}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </Tag>
  );
}
