import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { EASE_PREMIUM } from '@/lib/motion';

const OBSERVED_SECTION_IDS = ['what', 'why', 'faq'] as const;

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const { t } = useI18n();
  const { account, unreadResponses } = useAuth();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const blur = useTransform(scrollY, [0, 60], [0, 12]);
  const borderOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const height = useTransform(scrollY, [0, 60], [64, 56]);

  const navLinks = [
    { label: t.nav.product, href: '#what', id: 'what' },
    { label: t.nav.why, href: '#why', id: 'why' },
    { label: t.nav.faq, href: '#faq', id: 'faq' },
  ];

  const onUpdatesPage = window.location.pathname === '/updates';
  const onHome = window.location.pathname === '/';

  useEffect(() => {
    const visible = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting);
        });

        // Pick the first observed section that is currently on screen,
        // in page order, so the indicator reflects what the user is reading.
        const active =
          OBSERVED_SECTION_IDS.find((id) => visible.get(id)) ?? null;
        setActiveSection(active);
      },
      // A narrow horizontal band around the viewport's upper-middle area:
      // a section counts as active while it crosses this band.
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    OBSERVED_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      ref={ref}
      className="fixed left-0 right-0 top-0 z-50"
      style={{
        height,
      }}
    >
      <motion.div
        className="h-full border-b border-transparent"
        style={{
          backgroundColor: useTransform(
            bgOpacity,
            (v) => `rgba(5, 5, 6, ${v * 0.9})`
          ),
          backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
          borderColor: useTransform(
            borderOpacity,
            (v) => `rgba(255, 255, 255, ${v * 0.06})`
          ),
        }}
      >
        <div className="mx flex h-full items-center justify-between px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3 group">
            <span className="font-display text-lg tracking-tight text-ink-50 transition-colors group-hover:text-white">
              VERTEX
            </span>
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-ink-500"
            />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {onHome && navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isActive
                      ? 'text-ink-50'
                      : 'text-ink-400 hover:text-ink-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-section"
                      className="absolute inset-0 rounded-full border border-ink-50/10 bg-ink-50/[0.04]"
                      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {account && (
              <a
                href="/support"
                className={`relative rounded-full px-3 py-2 transition-colors duration-300 ${
                  window.location.pathname === '/support' ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
                }`}
                title={t.account.supportLabel}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                {unreadResponses > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#57f287] px-1 font-mono text-[9px] text-ink-950">
                    {unreadResponses > 9 ? '9+' : unreadResponses}
                  </span>
                )}
              </a>
            )}
            <a
              href="/updates"
              className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                onUpdatesPage ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
              }`}
            >
              {t.nav.updates}
            </a>
            {account ? (
              <>
                {account.isAdmin && (
                  <a
                    href="/admin"
                    className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                      window.location.pathname === '/admin' ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
                    }`}
                  >
                    {t.account.adminLabel}
                  </a>
                )}
                <a
                  href="/account"
                  className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                    window.location.pathname === '/account' ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
                  }`}
                >
                  {account.username}
                  {account.staffRole === 'owner' && (
                    <span
                      className="absolute -right-1.5 -top-1.5 h-2 w-2 rounded-full bg-[#57f287]"
                      title={t.account.ownerBadge}
                    />
                  )}
                  {unreadResponses > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-50 opacity-60" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink-50" />
                    </span>
                  )}
                </a>
              </>
            ) : (
              <a
                href="/login"
                className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                  window.location.pathname === '/login' ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
                }`}
              >
                {t.account.loginLabel}
              </a>
            )}
            <LanguageSwitcher />
            <a
              href="#download"
              className="hidden rounded-full bg-ink-0 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-950 transition-all hover:bg-ink-100 sm:block"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
