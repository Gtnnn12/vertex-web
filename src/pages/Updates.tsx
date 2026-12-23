import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { EASE_PREMIUM } from '@/lib/motion';
import { updates, type UpdateTag } from '@/data/updates';
import { Nav } from '@/components/layout/Nav';

const TAG_STYLES: Record<UpdateTag, string> = {
  // Coral marks feature updates; status colors remain semantic and restrained.
  feature: 'border-[#f2a28b]/40 bg-[#f2a28b]/10 text-[#f2a28b]',
  fix: 'border-ink-50/15 bg-ink-50/[0.04] text-ink-400',
  app: 'border-ink-50/15 bg-ink-50/[0.04] text-ink-400',
  web: 'border-ink-50/15 bg-ink-50/[0.04] text-ink-400',
};

function formatDate(iso: string, lang: 'en' | 'es'): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function UpdatesPage() {
  const { t, lang } = useI18n();

  useEffect(() => {
    document.title = 'Vertex — Updates';
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute('content') ?? null;
    meta?.setAttribute(
      'content',
      'Vertex updates and changelog — every change shipped to the app and the web.',
    );
    return () => {
      document.title = 'Vertex — Communication, redefined';
      if (previous !== null) meta?.setAttribute('content', previous);
    };
  }, []);

  return (
    <main className="relative min-h-screen">
      <Nav />
      <div className="mx-auto max-w-3xl px-6 pt-28 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_PREMIUM }}
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400 transition-colors hover:text-ink-100"
          >
            <svg
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span>{t.updates.back}</span>
          </Link>

          <span className="section-label mt-10 block">{t.updates.label}</span>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink-50 md:text-5xl">
            <LanguageTransition>{t.updates.title}</LanguageTransition>
          </h1>
          <p className="mt-5 max-w-md text-ink-400">
            <LanguageTransition>{t.updates.subtitle}</LanguageTransition>
          </p>
        </motion.div>

        <div className="mt-16">
          {updates.map((entry, i) => (
            <motion.article
              key={entry.version}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.8,
                delay: Math.min(i * 0.08, 0.24),
                ease: EASE_PREMIUM,
              }}
              className="relative border-l border-ink-50/10 pb-16 pl-8 last:pb-0 md:pl-10"
            >
              {/* timeline node */}
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-ink-50/20 bg-ink-950" />

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm tracking-tight text-ink-200">
                  {entry.version}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${TAG_STYLES[entry.tag]}`}
                >
                  {t.updates.tags[entry.tag]}
                </span>
                <time
                  dateTime={entry.date}
                  className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-600"
                >
                  {formatDate(entry.date, lang)}
                </time>
              </div>

              <h2 className="mt-4 font-display text-2xl leading-tight tracking-tight text-ink-50">
                <LanguageTransition>{entry.title}</LanguageTransition>
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-400">
                <LanguageTransition>{entry.description}</LanguageTransition>
              </p>

              <ul className="mt-5 space-y-2.5">
                {entry.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-ink-300">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink-600" />
                    <span>
                      <LanguageTransition>{item}</LanguageTransition>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
