import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

export function WhoIsBuilding() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const { t } = useI18n();

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            {t.whoIsBuilding.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
          >
            <LanguageTransition>{t.whoIsBuilding.title}</LanguageTransition>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border border-ink-50/10 bg-ink-900/20 p-8 text-center md:p-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ink-700 bg-ink-900">
            <span className="font-display text-lg tracking-tight text-ink-300">G</span>
          </div>
          <h3 className="mt-5 font-display text-lg tracking-tight text-ink-100">
            <LanguageTransition>{t.whoIsBuilding.name}</LanguageTransition>
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-400">
            <LanguageTransition>{t.whoIsBuilding.description}</LanguageTransition>
          </p>
          <a
            href="https://gtnnn12.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center gap-2 font-mono text-sm text-ink-300 transition-colors hover:text-ink-100"
          >
            <span>{t.whoIsBuilding.link}</span>
            <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
