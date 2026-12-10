import { type FormEvent, type ReactNode, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { DESKTOP_QUERY, useMediaQuery } from '../../lib/useMediaQuery';
import { cx } from '../../lib/cx';

export interface FilterBarProps {
  /** Filtr elementlari (SearchInput, Select, DatePicker ...). */
  children: ReactNode;
  /** Faol filtr bo'lsa ko'rinadigan "Filtrlarni tozalash". */
  onReset?: () => void;
  canReset?: boolean;
  /**
   * Berilsa — filtrlar forma sifatida (Enter / "Qo'llash" bilan qo'llanadi) va to'r ko'rinishida;
   * ko'p maydonli qidiruv (reyestr, jurnal) uchun.
   */
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
  submitLabel?: ReactNode;
  resetLabel?: ReactNode;
  /** Forma rejimida tugmalar ustidagi qo'shimcha qator (checkbox, xato xabari). */
  extra?: ReactNode;
  className?: string;
}

/** Ro'yxat ustidagi filtrlar: desktop'da bir qatorda (yoki to'rda), mobil'da ustma-ust. */
export function FilterBar({
  children,
  onReset,
  canReset,
  onSubmit,
  submitLabel,
  resetLabel,
  extra,
  className,
}: FilterBarProps) {
  const { t } = useTranslation();
  const desktop = useMediaQuery(DESKTOP_QUERY, true);
  // Mobil'da ko'p maydonli forma standart yig'iq — ro'yxat birinchi ekranda ko'rinsin
  const [expanded, setExpanded] = useState(false);
  const formId = useId();
  const box = 'rounded-xl border border-line bg-surface shadow-sm';

  if (onSubmit) {
    const collapsed = !desktop && !expanded;
    return (
      <div className={cx(box, className)}>
        {!desktop && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={formId}
            onClick={() => setExpanded((v) => !v)}
            className="flex min-h-12 w-full items-center gap-2 rounded-xl px-4 text-sm font-medium text-fg focus-ring"
          >
            <Icon name="filter" size="sm" className="text-fg-muted" />
            <span>{t('ui.filters')}</span>
            {canReset === true && onReset && (
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            )}
            <Icon
              name="chevron-down"
              size="sm"
              className={cx(
                'ml-auto text-fg-muted transition-transform motion-fast',
                expanded && 'rotate-180',
              )}
            />
          </button>
        )}
        <form
          id={formId}
          role="search"
          aria-label={t('ui.filters')}
          noValidate
          hidden={collapsed}
          onSubmit={(e) => {
            onSubmit(e);
            if (!desktop) setExpanded(false);
          }}
          className={cx(
            'grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3',
            !desktop && 'border-t border-line',
          )}
        >
          {children}
          {extra && <div className="col-span-full flex flex-col gap-3">{extra}</div>}
          <div className="col-span-full flex flex-wrap gap-2">
            <Button type="submit" leftIcon="filter">
              {submitLabel ?? t('ui.filters')}
            </Button>
            {onReset && (
              <Button variant="secondary" onClick={onReset} disabled={canReset === false}>
                {resetLabel ?? t('ui.resetFilters')}
              </Button>
            )}
          </div>
        </form>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t('ui.filters')}
      className={cx(
        box,
        'flex flex-col gap-2.5 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3',
        className,
      )}
    >
      {children}
      {onReset && canReset !== false && (
        <Button variant="ghost" size="sm" leftIcon="x" onClick={onReset} className="sm:ml-auto">
          {resetLabel ?? t('ui.resetFilters')}
        </Button>
      )}
    </div>
  );
}
