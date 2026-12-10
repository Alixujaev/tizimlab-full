import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export interface DetailLayoutProps {
  /** Asosiy mazmun (Card'lar, Tabs). */
  children: ReactNode;
  /** Yon panel: tarix, fayllar kabi ikkinchi darajali bloklar. Mobil'da asosiy mazmundan keyin chiqadi. */
  aside?: ReactNode;
  className?: string;
}

/**
 * Tafsilot sahifasi: desktop'da 2/3 + 1/3, mobil'da bitta ustun — avval asosiy mazmun
 * (foydalanuvchi ochgan narsa), so'ng yon panel (tarix).
 */
export function DetailLayout({ children, aside, className }: DetailLayoutProps) {
  if (!aside) return <div className={cx('flex flex-col gap-6', className)}>{children}</div>;
  return (
    <div className={cx('grid gap-5 sm:gap-6 lg:grid-cols-3', className)}>
      <div className="flex min-w-0 flex-col gap-6 lg:order-1 lg:col-span-2">{children}</div>
      <aside className="flex min-w-0 flex-col gap-6 lg:order-2">{aside}</aside>
    </div>
  );
}
