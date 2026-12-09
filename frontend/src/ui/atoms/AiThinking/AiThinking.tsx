import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../Icon';

export interface AiThinkingProps {
  /** Holat matni ("Hujjat o'qilmoqda…"). */
  children: ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * AI javobini kutish holati: miltillovchi ✦ ikon (AiPanel sarlavhasidagi belgini takrorlamaydi), "yorug'lik o'tuvchi" matn va uch nuqta.
 * `role="status"` — ekran o'quvchi matnni bir marta o'qiydi; reduced-motion'da animatsiya o'chadi.
 */
export function AiThinking({ children, size = 'sm', className }: AiThinkingProps) {
  return (
    <p
      role="status"
      className={cx(
        'flex items-center gap-2 font-medium',
        size === 'sm' ? 'text-xs' : 'text-sm',
        className,
      )}
    >
      <Icon name="sparkles" size="sm" className="text-ai animate-pulse-soft" />
      <span className="text-ai-gradient animate-ai-shimmer">{children}</span>
      <span aria-hidden="true" className="inline-flex items-center gap-0.5 text-ai">
        <span className="size-1 rounded-full bg-current animate-ai-dot" />
        <span className="size-1 rounded-full bg-current animate-ai-dot ai-delay-1" />
        <span className="size-1 rounded-full bg-current animate-ai-dot ai-delay-2" />
      </span>
    </p>
  );
}
