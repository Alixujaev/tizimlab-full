import { useTranslation } from 'react-i18next';
import { AppSkeleton } from '@/components/layout/AppSkeleton';
import { BrandMark } from '@/components/layout/BrandMark';
import type { TelegramAuthState } from '@/hooks/useTelegramAuth';
import { telegramOpenLink } from '@/lib/telegram';
import { Button, Card, cx, Icon, type IconName } from '@/ui';

type Tone = 'warning' | 'danger' | 'primary';

const TONE_CLASSES: Record<Tone, string> = {
  warning: 'bg-warning-subtle text-warning-fg',
  danger: 'bg-danger-subtle text-danger-fg',
  primary: 'bg-primary-subtle text-primary',
};

interface StatusView {
  tone: Tone;
  icon: IconName;
  title: string;
  text: string;
  actionIcon: IconName;
  actionLabel: string;
  onAction: () => void;
}

interface TelegramAuthScreenProps {
  state: TelegramAuthState;
  errorMessage?: string | null;
  onRetry: () => void;
}

/**
 * Telegram WebApp avto-kirish holatlari ekrani (P14, D-166).
 * Bog'lanmagan foydalanuvchi, eskirgan initData, tarmoq xatosi va yuklanish holatlari.
 */
export function TelegramAuthScreen({ state, onRetry }: TelegramAuthScreenProps) {
  const { t } = useTranslation();

  if (state === 'loading' || state === 'idle') {
    return <AppSkeleton />;
  }

  const handleOpenBrowser = () => {
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://lab.tizimlab.uz';
    telegramOpenLink(`${origin}/profile`);
  };

  const handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const views: Record<Exclude<TelegramAuthState, 'loading' | 'idle' | 'success'>, StatusView> = {
    unlinked: {
      tone: 'warning',
      icon: 'alert-circle',
      title: t('telegram.webapp.unlinkedTitle', "Telegram hisobingiz bog'lanmagan"),
      text: t(
        'telegram.webapp.unlinkedInstructions',
        "TizimLab dan foydalanish uchun avval brauzerda tizimga kiring, Profil bo'limiga o'ting va 'Telegram ulash' tugmasi orqali hisobingizni bog'lang.",
      ),
      actionIcon: 'globe',
      actionLabel: t('telegram.webapp.openInBrowser', 'Brauzerda ochish'),
      onAction: handleOpenBrowser,
    },
    expired: {
      tone: 'danger',
      icon: 'clock',
      title: t('telegram.webapp.expiredTitle', 'Sessiya muddati eskirgan'),
      text: t(
        'telegram.webapp.expiredInstructions',
        "Telegram avtorizatsiya ma'lumotlari muddati tugagan yoki allaqachon ishlatilgan. Iltimos, ilovani qayta yuklang.",
      ),
      actionIcon: 'refresh',
      actionLabel: t('telegram.webapp.reload', 'Qayta yuklash'),
      onAction: handleReload,
    },
    network_error: {
      tone: 'danger',
      icon: 'alert-triangle',
      title: t('telegram.webapp.networkErrorTitle', 'Tarmoq xatosi'),
      text: t(
        'telegram.webapp.networkErrorInstructions',
        "Server bilan aloqa o'rnatib bo'lmadi. Internet aloqasini tekshiring va qayta urinib ko'ring.",
      ),
      actionIcon: 'refresh',
      actionLabel: t('common.retry', 'Qayta urinish'),
      onAction: onRetry,
    },
    logged_out: {
      tone: 'primary',
      icon: 'log-out',
      title: t('telegram.webapp.loggedOutTitle', 'Chiqdingiz'),
      text: t(
        'telegram.webapp.loggedOutInstructions',
        'Siz hisobingizdan muvaffaqiyatli chiqdingiz. Tizimga qayta kirish uchun quyidagi tugmani bosing.',
      ),
      actionIcon: 'log-in',
      actionLabel: t('telegram.webapp.reLogin', 'Qayta kirish'),
      onAction: onRetry,
    },
  };
  if (state === 'success') return null;
  const view = views[state];

  return (
    // dvh: Telegram ichida brauzer paneli balandlikni o'zgartirganda ham markazda qoladi
    <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-5 py-10 text-fg">
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <BrandMark />
        {/* Card ichki o'ramasi (children div) bor — joylashuv shu ichki blokda beriladi */}
        <Card className="w-full">
          <div className="flex flex-col items-center gap-5 px-1 py-3 text-center">
            <span
              className={cx(
                'flex size-14 items-center justify-center rounded-full',
                TONE_CLASSES[view.tone],
              )}
            >
              <Icon name={view.icon} size="lg" />
            </span>
            <div className="flex flex-col gap-2">
              <h1 className="text-lg font-semibold leading-snug text-fg">{view.title}</h1>
              <p className="text-sm leading-relaxed text-fg-muted">{view.text}</p>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="mt-1 w-full"
              onClick={view.onAction}
              leftIcon={view.actionIcon}
            >
              {view.actionLabel}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
