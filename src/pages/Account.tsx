import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { EASE_PREMIUM } from '@/lib/motion';

export default function AccountPage() {
  const { t, lang } = useI18n();
  const { account, unreadResponses, loading, logout } = useAuth();

  useEffect(() => {
    document.title = 'Vertex — Account';
  }, []);

  if (loading) {
    return <main className="min-h-screen" />;
  }

  if (!account) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-ink-400">
          <LanguageTransition>{t.account.protectedMessage}</LanguageTransition>
        </p>
        <Link
          to="/login"
          className="rounded-full bg-ink-0 px-6 py-2.5 font-mono text-sm uppercase tracking-[0.06em] text-ink-950 transition-all hover:bg-ink-100"
        >
          {t.account.protectedCta}
        </Link>
      </main>
    );
  }

  const rows: { label: string; value: React.ReactNode }[] = [
    {
      label: t.account.username,
      value: (
        <span className="inline-flex items-center gap-2">
          {account.displayName ? `${account.displayName} (@${account.username})` : `@${account.username}`}
          {account.staffRole === 'owner' && (
            <span className="rounded-full border border-[#57f287]/40 bg-[#57f287]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#57f287]">
              {t.account.ownerBadge}
            </span>
          )}
        </span>
      ),
    },
    {
      label: t.account.email,
      value: account.email ?? <span className="text-ink-600">{t.account.noEmail}</span>,
    },
    {
      label: t.account.plan,
      value: account.netrex.active ? (
        <span>
          {t.account.planActive}
          {account.netrex.plan ? ` — ${account.netrex.plan}` : ''}
          {account.netrex.until
            ? ` · ${t.account.planUntil} ${new Date(account.netrex.until).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US')}`
            : ''}
        </span>
      ) : (
        <span className="text-ink-600">{t.account.planNone}</span>
      ),
    },
    {
      label: t.account.memberSince,
      value: new Date(account.createdAt ?? Date.now()).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    },
  ];

  return (
    <main className="relative min-h-screen">
      <div className="mx-auto max-w-2xl px-6 pt-40 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_PREMIUM }}
        >
          <span className="section-label block">{t.account.accountLabel}</span>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink-50 md:text-5xl">
            <LanguageTransition>{t.account.accountTitle}</LanguageTransition>
          </h1>
        </motion.div>

        {unreadResponses > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_PREMIUM }}
            className="mt-8 flex items-center gap-3 rounded-lg border border-ink-50/10 bg-ink-50/[0.03] px-4 py-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-50 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink-50" />
            </span>
            <span className="text-sm text-ink-200">
              <LanguageTransition>{t.account.supportBadge}</LanguageTransition>
            </span>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_PREMIUM }}
          className="mt-10 border-y border-white/10"
        >
          {rows.map((row, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-6 py-4 transition-colors hover:bg-white/[0.02]"
            >
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink-500">
                {row.label}
              </span>
              <span className="text-right text-sm text-ink-100">{row.value}</span>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="https://aceptado.gumroad.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-ink-0 px-6 font-mono text-xs uppercase tracking-[0.06em] text-ink-950 transition-all hover:bg-ink-100"
          >
            {t.account.manageSubscription}
          </a>
          <Link
            to="/support"
            className="inline-flex h-11 items-center rounded-full border border-ink-50/10 px-6 font-mono text-xs uppercase tracking-[0.06em] text-ink-100 transition-all hover:border-ink-50/25 hover:bg-ink-50/5"
          >
            {t.account.supportLabel}
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-11 items-center rounded-full px-4 font-mono text-xs uppercase tracking-[0.06em] text-ink-500 transition-colors hover:text-ink-100"
          >
            {t.account.signOut}
          </button>
        </div>
      </div>
    </main>
  );
}
