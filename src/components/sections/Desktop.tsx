import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { Reveal } from '@/components/system/Reveal';

export function Desktop() {
  const { t } = useI18n();

  const platforms = [
    { name: t.desktop.windows, status: t.desktop.windowsStatus, available: true },
    { name: t.desktop.macos, status: t.desktop.macosStatus, available: false },
    { name: t.desktop.linux, status: t.desktop.linuxStatus, available: false },
  ];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <Reveal>
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-ink-50/10 bg-ink-900/30">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full max-w-xs">
                      <div className="rounded-xl border border-ink-700 bg-ink-950">
                        <div className="flex items-center gap-2 border-b border-ink-800 px-4 py-3">
                          <div className="h-2 w-2 rounded-full bg-ink-600" />
                          <div className="h-2 w-2 rounded-full bg-ink-600" />
                          <div className="h-2 w-2 rounded-full bg-ink-600" />
                          <span className="ml-2 font-mono text-[10px] text-ink-500">Vertex</span>
                        </div>
                        <div className="p-4 space-y-3">
                          <div className="flex gap-2">
                            {[1, 2, 3, 4].map((i) => (
                              <div key={i} className="h-7 w-7 rounded bg-ink-800" />
                            ))}
                          </div>
                          <div className="space-y-2">
                            <div className="h-2 w-full rounded bg-ink-800" />
                            <div className="h-2 w-4/5 rounded bg-ink-800" />
                          </div>
                          <div className="mt-4 flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-ink-700" />
                            <div className="flex-1">
                              <div className="h-2 w-16 rounded bg-ink-700" />
                              <div className="mt-1 h-2 w-24 rounded bg-ink-800" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -right-6 -top-4 rounded-lg border border-ink-600 bg-ink-900 p-2"
                      >
                        <svg className="h-5 w-5 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-3 -left-3 rounded-lg border border-ink-700 bg-ink-950 px-3 py-1.5 font-mono text-[10px] text-ink-500">
                  <LanguageTransition>{t.desktop.electron}</LanguageTransition>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="section-label">{t.desktop.label}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl">
                <LanguageTransition>{t.desktop.title}</LanguageTransition>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-ink-400">
                <LanguageTransition>{t.desktop.description}</LanguageTransition>
              </p>
            </Reveal>

            <div className="mt-8 space-y-3">
              {platforms.map((platform, i) => (
                <Reveal key={platform.name} delay={0.2 + i * 0.08}>
                  <div className="flex items-center justify-between rounded-lg border border-ink-800/40 bg-ink-900/20 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-ink-200">{platform.name}</span>
                    </div>
                    <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                      platform.available ? 'text-ink-400' : 'text-ink-600'
                    }`}>
                      {platform.status}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
