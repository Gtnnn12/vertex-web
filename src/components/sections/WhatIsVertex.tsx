import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

export function WhatIsVertex() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const { t } = useI18n();

  return (
    <section ref={ref} id="what" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="section-label"
            >
              {t.what.label}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
            >
              <LanguageTransition>{t.what.title}</LanguageTransition>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 leading-relaxed text-ink-400"
            >
              <LanguageTransition>{t.what.description}</LanguageTransition>
            </motion.p>
          </div>

          <div className="flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="section-label mb-4 block"
            >
              {t.what.builtAround}
            </motion.span>
            <div className="space-y-1.5">
              {t.what.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 py-2 border-b border-ink-800/40"
                >
                  <span className="h-1 w-1 rounded-full bg-ink-600" />
                  <span className="text-sm text-ink-300">{pillar}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
