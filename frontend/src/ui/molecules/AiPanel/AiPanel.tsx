import { type ReactNode, useId } from 'react';
import { AiMark } from '../../atoms/AiMark';
import { cx } from '../../lib/cx';

export interface AiPanelProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Sarlavha o'ng tomonidagi amallar (odatda `Button variant="ai"`). */
  actions?: ReactNode;
  /** AI ishlayapti: tepada progress chizig'i, belgi miltillaydi, `aria-busy`. */
  busy?: boolean;
  size?: 'sm' | 'md';
  children?: ReactNode;
  className?: string;
}

/**
 * AI bloki — ekstraksiya, taklif va kopilot javoblari uchun yagona "AI" ko'rinishi:
 * yumshoq binafsha→ko'k fon, gradient chegara nuri va ✦ belgisi. Mazmun va mantiq chaqiruvchida.
 */
export function AiPanel({
  title,
  description,
  actions,
  busy = false,
  size = 'md',
  children,
  className,
}: AiPanelProps) {
  const titleId = useId();
  const hasHeader = Boolean(title || description || actions);
  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      aria-busy={busy || undefined}
      className={cx(
        'relative overflow-hidden rounded-xl border border-ai-line bg-ai-surface',
        className,
      )}
    >
      {busy && (
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 overflow-hidden">
          <span className="block h-full w-2/5 bg-ai-gradient animate-ai-sweep" />
        </span>
      )}
      <div className={cx('flex flex-col', size === 'sm' ? 'gap-2 p-3' : 'gap-3 p-4')}>
        {hasHeader && (
          <div className="flex flex-wrap items-start gap-3">
            <AiMark size={size === 'sm' ? 'sm' : 'md'} active={busy} />
            <div className="min-w-0 flex-1">
              {title && (
                <h3 id={titleId} className="text-sm font-semibold text-fg">
                  {title}
                </h3>
              )}
              {description && (
                <p className={cx('text-xs text-fg-muted', Boolean(title) && 'mt-0.5')}>
                  {description}
                </p>
              )}
            </div>
            {actions && (
              // Tor ekranda amal tugmasi matnni siqmaydi — o'z qatoriga to'liq kenglikda tushadi
              <div className="flex w-full flex-wrap items-center gap-2 max-sm:[&>*]:flex-1 sm:w-auto">
                {actions}
              </div>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
