import { useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

type SourceType = 'display' | 'window' | 'application';
type Resolution = '720p' | '1080p' | '1440p' | '4K';
type FrameRate = '30' | '60';

export function ScreenSharing() {
  const [activeSource, setActiveSource] = useState<SourceType>('display');
  const [activeResolution, setActiveResolution] = useState<Resolution>('1080p');
  const [activeFps, setActiveFps] = useState<FrameRate>('60');
  const [systemAudio, setSystemAudio] = useState(false);

  const { t } = useI18n();

  const sources: { id: SourceType; label: string }[] = [
    { id: 'display', label: t.screenSharing.display },
    { id: 'window', label: t.screenSharing.window },
    { id: 'application', label: t.screenSharing.application },
  ];

  const resolutions: Resolution[] = ['720p', '1080p', '1440p', '4K'];
  const frameRates: FrameRate[] = ['30', '60'];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            {t.screenSharing.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
          >
            <LanguageTransition>{t.screenSharing.title}</LanguageTransition>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-ink-50/10 bg-ink-900/40 backdrop-blur-sm"
        >
          <div className="border-b border-ink-50/5 bg-ink-950/60 p-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-ink-700" />
              <div className="h-2 w-2 rounded-full bg-ink-700" />
              <div className="h-2 w-2 rounded-full bg-ink-700" />
              <span className="ml-3 font-mono text-[10px] text-ink-500">Screen Share Selector</span>
            </div>
          </div>

          <div className="p-5 space-y-5">
            <div>
              <span className="section-label mb-2 block">{t.screenSharing.source}</span>
              <div className="grid grid-cols-3 gap-2">
                {sources.map((source) => (
                  <button
                    key={source.id}
                    onClick={() => setActiveSource(source.id)}
                    className={`relative flex flex-col items-center gap-1.5 rounded-lg border py-3 px-2 transition-all duration-200 ${
                      activeSource === source.id
                        ? 'border-ink-50/25 bg-ink-800/50'
                        : 'border-ink-50/5 bg-ink-900/30 hover:border-ink-50/12'
                    }`}
                  >
                    <span className="text-base text-ink-400">
                      {source.id === 'display' ? '▣' : source.id === 'window' ? '▢' : '◯'}
                    </span>
                    <span className="font-mono text-[9px] text-ink-300">{source.label}</span>
                    {activeSource === source.id && (
                      <motion.div
                        layoutId="source-indicator"
                        className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 bg-ink-400"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <span className="section-label mb-2 block">{t.screenSharing.resolution}</span>
                <div className="flex flex-wrap gap-1.5">
                  {resolutions.map((res) => (
                    <button
                      key={res}
                      onClick={() => setActiveResolution(res)}
                      className={`font-mono text-[11px] px-3 py-1.5 rounded-md border transition-all duration-200 ${
                        activeResolution === res
                          ? 'border-ink-50/25 bg-ink-800/50 text-ink-100'
                          : 'border-ink-50/5 bg-ink-900/30 text-ink-400 hover:border-ink-50/12'
                      }`}
                    >
                      {res}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="section-label mb-2 block">{t.screenSharing.frameRate}</span>
                <div className="flex gap-1.5">
                  {frameRates.map((fps) => (
                    <button
                      key={fps}
                      onClick={() => setActiveFps(fps)}
                      className={`font-mono text-[11px] px-3 py-1.5 rounded-md border transition-all duration-200 ${
                        activeFps === fps
                          ? 'border-ink-50/25 bg-ink-800/50 text-ink-100'
                          : 'border-ink-50/5 bg-ink-900/30 text-ink-400 hover:border-ink-50/12'
                      }`}
                    >
                      {fps} FPS
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="section-label mb-2 block">{t.screenSharing.systemAudio}</span>
                <button
                  onClick={() => setSystemAudio(!systemAudio)}
                  className={`flex h-9 w-full items-center justify-between rounded-md border px-3 transition-all duration-200 ${
                    systemAudio ? 'border-ink-50/25 bg-ink-800/50' : 'border-ink-50/5 bg-ink-900/30 hover:border-ink-50/12'
                  }`}
                >
                  <span className={`font-mono text-[11px] ${systemAudio ? 'text-ink-100' : 'text-ink-400'}`}>
                    {systemAudio ? t.screenSharing.enabled : t.screenSharing.disabled}
                  </span>
                  <div className={`h-4 w-8 rounded-full border transition-all duration-200 ${
                    systemAudio ? 'border-ink-400 bg-ink-700' : 'border-ink-600'
                  }`}>
                    <motion.div
                      animate={{ x: systemAudio ? 14 : 2 }}
                      transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className={`mt-0.5 h-3 w-3 rounded-full transition-colors ${
                        systemAudio ? 'bg-ink-100' : 'bg-ink-500'
                      }`}
                    />
                  </div>
                </button>
                <span className="mt-1 block font-mono text-[8px] text-ink-600">{t.screenSharing.whereSupported}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink-50/5 bg-ink-950/60 p-3">
            <span className="font-mono text-[10px] text-ink-500">
              {activeSource} · {activeResolution} · {activeFps} FPS{systemAudio && ` · ${t.screenSharing.systemAudio}`}
            </span>
            <button className="rounded-md bg-ink-0 px-4 py-1.5 font-mono text-[10px] text-ink-950 transition-all hover:bg-ink-100">
              {t.screenSharing.startSharing}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
