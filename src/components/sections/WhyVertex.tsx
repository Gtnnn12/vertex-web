import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

export function WhyVertex() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const { t } = useI18n();

  return (
    <section ref={ref} id="why" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            {t.why.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
          >
            <LanguageTransition>{t.why.title}</LanguageTransition>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-lg text-ink-400"
          >
            <LanguageTransition>{t.why.subtitle}</LanguageTransition>
          </motion.p>
        </div>

        <div>
          {t.why.reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group py-5 border-b border-ink-800/40"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h3 className="font-display text-base tracking-tight text-ink-50 transition-colors group-hover:text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{reason.description}</p>
                </div>
                {reason.tag && (
                  <span className={`shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-1 rounded border ${
                    reason.tag === 'available' ? 'text-ink-400 border-ink-700' : 'text-ink-500 border-ink-800'
                  }`}>
                    {reason.tag}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
