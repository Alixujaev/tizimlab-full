import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx';
import { Badge } from '../Badge';

export type AiConfidenceLevel = 'high' | 'medium' | 'low';

const bars: Record<AiConfidenceLevel, number> = { high: 3, medium: 2, low: 1 };

export interface AiBadgeProps {
  /** Model ishonchi; o'rta/past bo'lsa yonida "Tekshiring" belgisi chiqadi. */
  confidence?: AiConfidenceLevel | null;
  /** "Tekshiring" belgisini ko'rsatmaslik (masalan, qiymat allaqachon tasdiqlangan). */
  hideCheck?: boolean;
  /** "Tekshiring" ni majburan boshqarish (chaqiruvchining o'z qoidasi bo'lsa); berilmasa — ishonchdan. */
  review?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/** Ishonch shkalasi: 3 ta ustun, to'ldirilganlari — daraja. Matn ekran o'quvchiga `title`/sr-only orqali. */
function ConfidenceBars({ level }: { level: AiConfidenceLevel }) {
  return (
    <span aria-hidden="true" className="inline-flex items-end gap-px">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={cx(
            'w-0.5 rounded-full',
            i === 1 ? 'h-1.5' : i === 2 ? 'h-2' : 'h-2.5',
            i <= bars[level] ? 'bg-current' : 'bg-current opacity-30',
          )}
        />
      ))}
    </span>
  );
}

/**
 * AI qiymati belgisi — butun ilovada bitta ko'rinish: "✦ AI" (+ ishonch shkalasi),
 * o'rta/past ishonchda — "Tekshiring" (warning). Faqat UI; mantiqqa ta'sir qilmaydi.
 */
export function AiBadge({
  confidence,
  hideCheck = false,
  review,
  size = 'sm',
  className,
}: AiBadgeProps) {
  const { t } = useTranslation();
  const needsCheck = !hideCheck && (review ?? (confidence === 'low' || confidence === 'medium'));
  const confidenceText = confidence ? t(`ui.ai.confidence.${confidence}`) : undefined;
  return (
    <span className={cx('inline-flex flex-wrap items-center gap-1', className)}>
      <Badge size={size} tone="ai" icon="sparkles">
        <span title={confidenceText}>{t('ui.ai.badge')}</span>
        {confidence && <ConfidenceBars level={confidence} />}
        {confidenceText && <span className="sr-only">{confidenceText}</span>}
      </Badge>
      {needsCheck && (
        <Badge size={size} tone="warning" icon="alert-triangle">
          {t('ui.ai.check')}
        </Badge>
      )}
    </span>
  );
}
