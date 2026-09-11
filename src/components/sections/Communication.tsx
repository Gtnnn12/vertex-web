import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

type Feature = 'voice' | 'video' | 'screen';

export function Communication() {
  const ref = useRef<HTMLElement>(null);
  const [activeFeature, setActiveFeature] = useState<Feature>('voice');
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const { t } = useI18n();

  const features: { id: Feature; label: string; status: string; statusType: 'available' | 'in-development'; description: string; specs: string[] }[] = [
    {
      id: 'voice',
      label: t.communication.voice.label,
      status: t.communication.voice.status,
      statusType: 'available',
      description: t.communication.voice.description,
      specs: t.communication.voice.specs,
    },
    {
      id: 'video',
      label: t.communication.video.label,
      status: t.communication.video.status,
      statusType: 'in-development',
      description: t.communication.video.description,
      specs: t.communication.video.specs,
    },
    {
      id: 'screen',
      label: t.communication.screen.label,
      status: t.communication.screen.status,
      statusType: 'in-development',
      description: t.communication.screen.description,
      specs: t.communication.screen.specs,
    },
  ];

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (v < 0.33) setActiveFeature('voice');
      else if (v < 0.66) setActiveFeature('video');
      else setActiveFeature('screen');
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <section ref={ref} id="communication" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            {t.communication.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
          >
            <LanguageTransition>{t.communication.title}</LanguageTransition>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center">
            <div className="space-y-0">
              {features.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => setActiveFeature(feature.id)}
                  className={`group relative w-full text-left py-4 border-b border-ink-800/30 transition-all duration-500 ${
                    activeFeature === feature.id ? 'opacity-100' : 'opacity-50 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`font-display text-xl tracking-tight transition-colors ${
                        activeFeature === feature.id ? 'text-ink-50' : 'text-ink-400 group-hover:text-ink-200'
                      }`}>
                        {feature.label}
                      </span>
                      <span className={`font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded border ${
                        feature.statusType === 'available' ? 'text-ink-500 border-ink-700' : 'text-ink-600 border-ink-800'
                      }`}>
                        {feature.status}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: activeFeature === feature.id ? 90 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="text-ink-500"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {activeFeature === feature.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3">
                          <p className="text-sm text-ink-400 leading-relaxed">{feature.description}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {feature.specs.map((spec) => (
                              <span key={spec} className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-500">
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-ink-50/10 bg-ink-900/30">
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  {activeFeature === 'voice' && (
                    <div className="relative">
                      <motion.div
                        animate={{ scale: [1, 1.03, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ink-800 to-ink-900"
                      >
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-ink-700 to-ink-800" />
                      </motion.div>
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
                          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
                          className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink-700/40"
                        />
                      ))}
                    </div>
                  )}

                  {activeFeature === 'video' && (
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative aspect-video w-44 overflow-hidden rounded-lg border border-ink-700 bg-ink-950">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-ink-700 to-ink-800" />
                        </div>
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                          <span className="font-mono text-[8px] text-ink-500">1080p</span>
                          <span className="font-mono text-[8px] text-ink-500">60 FPS</span>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <span className="font-mono text-[9px] text-ink-500">720p</span>
                        <span className="font-mono text-[9px] text-ink-400">1080p</span>
                        <span className="font-mono text-[9px] text-ink-500">4K</span>
                      </div>
                    </div>
                  )}

                  {activeFeature === 'screen' && (
                    <div className="flex flex-col items-center gap-4">
                      <div className="grid w-44 grid-cols-3 gap-2">
                        {['Display', 'Window', 'App'].map((s, i) => (
                          <div
                            key={s}
                            className={`aspect-video rounded border ${
                              i === 0 ? 'border-ink-400 bg-ink-800/50' : 'border-ink-700 bg-ink-900/30'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex gap-3">
                        {['720p', '1080p', '4K'].map((res, i) => (
                          <span key={res} className={`font-mono text-[9px] ${i === 1 ? 'text-ink-300' : 'text-ink-500'}`}>
                            {res}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-5 border-t border-ink-50/5 bg-ink-950/50 p-2">
              {(['voice', 'video', 'screen'] as Feature[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFeature(f)}
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    activeFeature === f ? 'bg-ink-400 scale-125' : 'bg-ink-700 hover:bg-ink-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-ink-800" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600">
              <LanguageTransition>{t.communication.label}</LanguageTransition>
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-ink-800" />
          </div>
          <p className="mt-4 font-display text-lg tracking-tight text-ink-400">
            <LanguageTransition>Be part of what comes next.</LanguageTransition>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
