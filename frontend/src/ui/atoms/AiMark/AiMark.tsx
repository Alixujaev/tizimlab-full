import { cx } from '../../lib/cx';
import { Icon } from '../Icon';

const radius = { sm: 'rounded-md', md: 'rounded-lg', lg: 'rounded-xl' } as const;

const sizes = {
  sm: { box: 'size-6', icon: 'xs' },
  md: { box: 'size-8', icon: 'sm' },
  lg: { box: 'size-10', icon: 'md' },
} as const;

export interface AiMarkProps {
  size?: keyof typeof sizes;
  /** AI ishlayapti — belgi yumshoq miltillaydi. */
  active?: boolean;
  /** Doira — vaqt chizig'i/avatar o'rnida. */
  circle?: boolean;
  className?: string;
}

/** AI belgisi (gradient + "sparkles"): AI bloklari sarlavhasi, yordamchi javobi avatari. Bezak — aria-hidden. */
export function AiMark({ size = 'md', active = false, circle = false, className }: AiMarkProps) {
  const s = sizes[size];
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex shrink-0 items-center justify-center bg-ai-gradient text-primary-fg shadow-ai',
        s.box,
        circle ? 'rounded-full' : radius[size],
        active && 'animate-pulse-soft',
        className,
      )}
    >
      <Icon name="sparkles" size={s.icon} />
    </span>
  );
}
