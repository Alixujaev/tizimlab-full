import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { BrandMark } from '@/components/layout/BrandMark';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { ErrorBoundary } from '@/components/routing/ErrorBoundary';
import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/hooks/useAuth';
import {
  bindTelegramBackButton,
  getTelegramWebApp,
  isTelegramWebApp,
  telegramHaptic,
} from '@/lib/telegram';
import { setupTelegramThemeListener } from '@/lib/telegramTheme';
import { ConfirmDialog, cx, Drawer, Icon, Pressable, type IconName } from '@/ui';
import type { Role } from '@/types';

interface BottomTab {
  key: string;
  path: string;
  icon: IconName;
  labelKey: string;
  shortKey: string;
}

interface MoreItem {
  key: string;
  path: string;
  icon: IconName;
  labelKey: string;
}

export function getTabsForRole(role: Role): { tabs: BottomTab[]; moreItems: MoreItem[] } {
  if (role === 'super_admin') {
    return {
      tabs: [
        {
          key: 'companies',
          path: '/companies',
          icon: 'building',
          labelKey: 'nav.companies',
          shortKey: 'nav.companiesShort',
        },
        {
          key: 'logs',
          path: '/logs',
          icon: 'activity',
          labelKey: 'nav.audit',
          shortKey: 'nav.auditShort',
        },
        {
          key: 'profile',
          path: '/profile',
          icon: 'user',
          labelKey: 'nav.profile',
          shortKey: 'nav.profileShort',
        },
      ],
      moreItems: [],
    };
  }

  if (role === 'chemist' || role === 'kontrolyor') {
    return {
      tabs: [
        {
          key: 'home',
          path: '/',
          icon: 'home',
          labelKey: 'nav.dashboard',
          shortKey: 'nav.dashboardShort',
        },
        {
          key: 'samples',
          path: '/samples',
          icon: 'flask',
          labelKey: 'nav.samples',
          shortKey: 'nav.samplesShort',
        },
        {
          key: 'registry',
          path: '/registry',
          icon: 'clipboard',
          labelKey: 'nav.registry',
          shortKey: 'nav.registryShort',
        },
        {
          key: 'me',
          path: '/me',
          icon: 'check-circle',
          labelKey: 'nav.myResults',
          shortKey: 'nav.myResultsShort',
        },
      ],
      moreItems: [
        // P18 (D-187): kontrolyor protokollar ro'yxatini ko'rmaydi
        ...(role === 'chemist'
          ? [
              {
                key: 'protocols',
                path: '/protocols',
                icon: 'clipboard' as const,
                labelKey: 'nav.protocols',
              },
              { key: 'oos', path: '/oos', icon: 'alert-triangle' as const, labelKey: 'nav.oos' },
            ]
          : []),
        { key: 'substances', path: '/substances', icon: 'beaker', labelKey: 'nav.substances' },
        {
          key: 'temperature',
          path: '/temperature',
          icon: 'thermometer',
          labelKey: 'nav.temperature',
        },
        { key: 'profile', path: '/profile', icon: 'user', labelKey: 'nav.profile' },
      ],
    };
  }

  if (role === 'lab_head' || role === 'director') {
    return {
      tabs: [
        {
          key: 'home',
          path: '/',
          icon: 'home',
          labelKey: 'nav.dashboard',
          shortKey: 'nav.dashboardShort',
        },
        {
          key: 'samples',
          path: '/samples',
          icon: 'flask',
          labelKey: 'nav.samples',
          shortKey: 'nav.samplesShort',
        },
        {
          key: 'registry',
          path: '/registry',
          icon: 'clipboard',
          labelKey: 'nav.registry',
          shortKey: 'nav.registryShort',
        },
        {
          key: 'team',
          path: '/team',
          icon: 'layers',
          labelKey: 'nav.team',
          shortKey: 'nav.teamShort',
        },
      ],
      moreItems: [
        { key: 'me', path: '/me', icon: 'check-circle', labelKey: 'nav.myResults' },
        { key: 'users', path: '/users', icon: 'users', labelKey: 'nav.users' },
        { key: 'activity', path: '/activity', icon: 'activity', labelKey: 'nav.activity' },
        { key: 'substances', path: '/substances', icon: 'beaker', labelKey: 'nav.substances' },
        { key: 'reagents', path: '/reagents', icon: 'package', labelKey: 'nav.reagents' },
        { key: 'equipment', path: '/equipment', icon: 'monitor', labelKey: 'nav.equipment' },
        { key: 'nd', path: '/nd', icon: 'file-text', labelKey: 'nav.nd' },
        { key: 'protocols', path: '/protocols', icon: 'clipboard', labelKey: 'nav.protocols' },
        { key: 'oos', path: '/oos', icon: 'alert-triangle', labelKey: 'nav.oos' },
        {
          key: 'temperature',
          path: '/temperature',
          icon: 'thermometer',
          labelKey: 'nav.temperature',
        },
        { key: 'stability', path: '/stability', icon: 'clock', labelKey: 'nav.stability' },
        { key: 'profile', path: '/profile', icon: 'user', labelKey: 'nav.profile' },
      ],
    };
  }

  // Admin
  return {
    tabs: [
      {
        key: 'home',
        path: '/',
        icon: 'home',
        labelKey: 'nav.dashboard',
        shortKey: 'nav.dashboardShort',
      },
      {
        key: 'samples',
        path: '/samples',
        icon: 'flask',
        labelKey: 'nav.samples',
        shortKey: 'nav.samplesShort',
      },
      {
        key: 'users',
        path: '/users',
        icon: 'users',
        labelKey: 'nav.users',
        shortKey: 'nav.usersShort',
      },
      {
        key: 'activity',
        path: '/activity',
        icon: 'activity',
        labelKey: 'nav.activity',
        shortKey: 'nav.activityShort',
      },
    ],
    moreItems: [
      { key: 'registry', path: '/registry', icon: 'clipboard', labelKey: 'nav.registry' },
      { key: 'substances', path: '/substances', icon: 'beaker', labelKey: 'nav.substances' },
      { key: 'reagents', path: '/reagents', icon: 'package', labelKey: 'nav.reagents' },
      { key: 'equipment', path: '/equipment', icon: 'monitor', labelKey: 'nav.equipment' },
      { key: 'nd', path: '/nd', icon: 'file-text', labelKey: 'nav.nd' },
      { key: 'protocols', path: '/protocols', icon: 'clipboard', labelKey: 'nav.protocols' },
      { key: 'oos', path: '/oos', icon: 'alert-triangle', labelKey: 'nav.oos' },
      {
        key: 'temperature',
        path: '/temperature',
        icon: 'thermometer',
        labelKey: 'nav.temperature',
      },
      { key: 'stability', path: '/stability', icon: 'clock', labelKey: 'nav.stability' },
      { key: 'profile', path: '/profile', icon: 'user', labelKey: 'nav.profile' },
    ],
  };
}

const tabClass =
  'flex min-h-14 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-center transition-colors motion-fast focus-ring';
const tabLabelClass = 'block w-full truncate text-2xs leading-tight';

/** Tab ikoni: faol holatda yumshoq "pill" fon (Material 3 / iOS uslubi). */
function TabIcon({ icon, active }: { icon: IconName; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'flex h-7 w-12 items-center justify-center rounded-full transition-colors motion-fast',
        active && 'bg-primary-subtle',
      )}
    >
      <Icon name={icon} size="md" className="shrink-0" />
    </span>
  );
}

/**
 * Telegram WebApp mobil shell (P14, D-166).
 * Sidebar o'rniga pastki navigatsiya paneli, safe-area-inset, ixcham yuqori panel
 * va Telegram BackButton / Viewport integratsiyasi.
 */
export function TelegramMobileShell() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const logoutMutation = useLogout();

  // 1) Telegram mavzusi sinxronizatsiyasi
  useEffect(() => {
    return setupTelegramThemeListener();
  }, []);

  // 2) Telegram native BackButton boshqaruvi (D-166)
  useEffect(() => {
    if (!isTelegramWebApp()) return;
    if (location.pathname === '/') return;

    return bindTelegramBackButton(() => {
      telegramHaptic('impact', 'light');
      void navigate(-1);
    });
  }, [location.pathname, navigate]);

  // 3) Telegram viewport o'zgarishini CSS o'zgaruvchiga yozish
  useEffect(() => {
    if (!isTelegramWebApp()) return;
    const tg = getTelegramWebApp();
    if (!tg) return;

    const updateViewport = () => {
      const height = tg.viewportHeight || window.innerHeight;
      document.documentElement.style.setProperty('--tl-tg-viewport-height', `${height}px`);
    };

    updateViewport();
    try {
      tg.onEvent('viewportChanged', updateViewport);
      return () => tg.offEvent('viewportChanged', updateViewport);
    } catch {
      // jimgina fallback
    }
  }, []);

  // 4) Klaviatura ochilganda forma maydoni ko'rinmay qolmasligi uchun fokus boshqaruvi
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
      }
    };

    window.addEventListener('focusin', handleFocus);
    return () => window.removeEventListener('focusin', handleFocus);
  }, []);

  const handleLogout = () => {
    sessionStorage.setItem('tizimlab.logged_out', 'true');
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        setLogoutConfirmOpen(false);
        setMoreOpen(false);
        void navigate('/', { replace: true });
      },
    });
  };

  if (!user) return null;

  const { tabs, moreItems } = getTabsForRole(user.role);
  const hasMore = moreItems.length > 0;
  // "Yana" ichidagi sahifada turganda pastki panelda ham joy ko'rinib tursin
  const moreActive = hasMore && moreItems.some((item) => location.pathname.startsWith(item.path));

  return (
    <div className="flex min-h-[var(--tl-tg-viewport-height,100dvh)] flex-col bg-canvas text-fg">
      {/* Ixcham yuqori sarlavha: safe-area padding tashqarida, 48px qator ichkarida (notch'da siqilmaydi) */}
      <header className="sticky top-0 z-sticky border-b border-line bg-surface/90 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md">
        <div className="flex h-12 items-center justify-between gap-2 px-3">
          <BrandMark />
          <div className="flex shrink-0 items-center gap-0.5">
            <ThemeToggle />
            <LanguageSwitcher />
            <NotificationBell />
          </div>
        </div>
      </header>

      {/* Asosiy kontent maydoni (pastki navigatsiya balandligi + safe area qoplanmaydi) */}
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 outline-none px-3 pt-4 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))]"
      >
        <ErrorBoundary resetKey={location.pathname}>
          {/* Bo'limlar orasida bir xil vertikal ritm (desktop PageContainer bilan bir xil vazifa) */}
          <div key={location.pathname} className="flex flex-col gap-5 animate-fade-in">
            <Outlet />
          </div>
        </ErrorBoundary>
      </main>

      {/* Pastki navigatsiya paneli: faol tab — ikon orqasida "pill", yorliq bir qatorda (so'z bo'linmaydi) */}
      <nav
        aria-label={t('nav.label')}
        className="fixed inset-x-0 bottom-0 z-sticky border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-lg items-stretch px-1">
          {tabs.map((tab) => {
            const isActive =
              tab.path === '/' ? location.pathname === '/' : location.pathname.startsWith(tab.path);

            return (
              <NavLink
                key={tab.key}
                to={tab.path}
                aria-label={t(tab.labelKey)}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => telegramHaptic('selection')}
                className={cx(tabClass, isActive ? 'text-primary' : 'text-fg-muted')}
              >
                <TabIcon icon={tab.icon} active={isActive} />
                <span className={cx(tabLabelClass, isActive && 'font-semibold')}>
                  {t(tab.shortKey || tab.labelKey)}
                </span>
              </NavLink>
            );
          })}

          {hasMore && (
            <Pressable
              variant="raw"
              aria-label={t('nav.more', 'Yana')}
              aria-haspopup="dialog"
              onClick={() => {
                telegramHaptic('selection');
                setMoreOpen(true);
              }}
              className={cx(tabClass, moreActive ? 'text-primary' : 'text-fg-muted')}
            >
              <TabIcon icon="more-horizontal" active={moreActive} />
              <span className={cx(tabLabelClass, moreActive && 'font-semibold')}>
                {t('nav.moreShort', t('nav.more', 'Yana'))}
              </span>
            </Pressable>
          )}
        </div>
      </nav>

      {/* "Yana" (More) pastdan chiqadigan Sheet Drawer */}
      {hasMore && (
        <Drawer
          open={moreOpen}
          onClose={() => setMoreOpen(false)}
          title={t('nav.more', 'Yana')}
          side="bottom"
        >
          {/* Ilova uslubidagi plitkalar: 3 ustun, katta teginish maydoni, ro'yxatdan ixchamroq */}
          <div className="flex flex-col gap-3 p-3">
            <div className="grid grid-cols-3 gap-2">
              {moreItems.map((item) => (
                <NavLink
                  key={item.key}
                  to={item.path}
                  onClick={() => {
                    telegramHaptic('selection');
                    setMoreOpen(false);
                  }}
                  className={({ isActive }) =>
                    cx(
                      'flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border px-1.5 py-3 text-center text-xs font-medium leading-tight transition-colors motion-fast focus-ring',
                      isActive
                        ? 'border-primary-line bg-primary-subtle text-primary'
                        : 'border-line bg-surface-muted text-fg active:bg-surface-sunken',
                    )
                  }
                >
                  <Icon name={item.icon} size="md" className="shrink-0" />
                  <span className="line-clamp-2 break-normal">{t(item.labelKey)}</span>
                </NavLink>
              ))}
            </div>

            <div className="border-t border-line pt-3">
              <Pressable
                variant="raw"
                onClick={() => {
                  telegramHaptic('selection');
                  setLogoutConfirmOpen(true);
                }}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-danger transition-colors hover:bg-danger-subtle"
              >
                <Icon name="log-out" size="md" className="shrink-0" />
                <span>{t('auth.logout', 'Chiqish')}</span>
              </Pressable>
            </div>
          </div>
        </Drawer>
      )}

      {/* Chiqishni tasdiqlash modali */}
      <ConfirmDialog
        open={logoutConfirmOpen}
        title={t('auth.logoutConfirmTitle', 'Tizimdan chiqish')}
        description={t('auth.logoutConfirmDesc', 'Haqiqatan ham hisobingizdan chiqmoqchimisiz?')}
        confirmLabel={t('auth.logout', 'Chiqish')}
        cancelLabel={t('common.cancel', 'Bekor qilish')}
        tone="danger"
        loading={logoutMutation.isPending}
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </div>
  );
}
