import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

export function Customize() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const { t } = useI18n();

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="section-label"
            >
              {t.customize.label}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
            >
              <LanguageTransition>{t.customize.title}</LanguageTransition>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-ink-400"
            >
              <LanguageTransition>{t.customize.subtitle}</LanguageTransition>
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-ink-50/10 bg-ink-900/30">
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="w-full max-w-xs space-y-3">
                  {[
                    { label: 'Servers', count: 3 },
                    { label: 'Channels', count: 12 },
                    { label: 'Roles', count: 5 },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -15 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-between rounded-lg border border-ink-700/50 bg-ink-950/50 px-4 py-2.5"
                    >
                      <span className="text-sm text-ink-300">{item.label}</span>
                      <span className="font-mono text-xs text-ink-500">{item.count}</span>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ delay: 0.6, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-ink-600/50 bg-ink-900/50 py-2"
                  >
                    <div className="h-2.5 w-2.5 rounded-full bg-ink-600" />
                    <div className="h-2.5 w-2.5 rounded-full bg-ink-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-ink-800" />
                    <span className="ml-2 font-mono text-[9px] text-ink-500">{t.customize.label}</span>
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 rounded-lg border border-ink-700 bg-ink-950 px-3 py-1.5 font-mono text-[10px] text-ink-500">
              <LanguageTransition>{t.customize.comingLater}</LanguageTransition>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
