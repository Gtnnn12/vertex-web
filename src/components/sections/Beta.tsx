import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { EASE_PREMIUM } from '@/lib/motion';

const DISCORD_URL = 'https://discord.gg/n3c9MuCJrj';

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function RevealLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  // whileInView lives on the outer (visible) wrapper: an element hidden at
  // y:110% is fully clipped, so IntersectionObserver would never fire on it.
  // The variant propagates down to the inner motion.span.
  return (
    <motion.span
      className="block overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <motion.span
        className="block"
        variants={{ hidden: { y: '110%' }, visible: { y: 0 } }}
        transition={{ duration: 0.9, ease: EASE_PREMIUM, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

function SpecRow({
  label,
  value,
  note,
  index,
}: {
  label: string;
  value: React.ReactNode;
  note?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: EASE_PREMIUM, delay: index * 0.07 }}
      className="group flex items-baseline justify-between gap-4 py-4 transition-colors duration-300 hover:bg-white/[0.02]"
    >
      <span className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 transition-colors group-hover:text-zinc-400">
        {label}
      </span>
      <span className="text-right text-sm text-white">
        {value}
        {note && (
          <span className="block text-xs text-zinc-500">{note}</span>
        )}
      </span>
    </motion.div>
  );
}

export function Beta() {
  const { t } = useI18n();

  const specs: { label: string; value: React.ReactNode; note?: string }[] = [
    { label: t.beta.specVersionLabel, value: t.beta.version },
    {
      label: t.beta.specPlatformLabel,
      value: <LanguageTransition>{t.beta.platformValue}</LanguageTransition>,
      note: t.beta.platformNote,
    },
    {
      label: t.beta.specStatusLabel,
      value: <LanguageTransition>{t.beta.statusValue}</LanguageTransition>,
    },
    {
      label: t.beta.specBetaLabel,
      value: <LanguageTransition>{t.beta.betaValue}</LanguageTransition>,
    },
  ];

  return (
    <section id="beta" className="relative scroll-mt-28 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM }}
              className="mb-8 flex items-center gap-3"
            >
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-zinc-400"
                animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.4, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
                <LanguageTransition>{t.beta.eyebrow}</LanguageTransition>
              </span>
            </motion.div>

            <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              <RevealLine delay={0}>
                <LanguageTransition>{t.beta.titleLine1}</LanguageTransition>
              </RevealLine>
              <RevealLine delay={0.09}>
                <span className="gradient-text">
                  <LanguageTransition>{t.beta.titleLine2}</LanguageTransition>
                </span>
              </RevealLine>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.25 }}
              className="mt-6 max-w-md text-base leading-relaxed text-zinc-400"
            >
              <LanguageTransition>{t.beta.description}</LanguageTransition>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: EASE_PREMIUM, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-8"
            >
              <motion.a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 font-mono text-sm tracking-[0.08em] text-black transition-colors duration-300 hover:bg-zinc-200"
              >
                <DiscordIcon className="h-5 w-5" />
                <span>
                  <LanguageTransition>{t.beta.ctaDiscord}</LanguageTransition>
                </span>
              </motion.a>

              <a
                href="#faq"
                className="link-hover font-mono text-sm uppercase tracking-[0.15em] text-zinc-400 transition-colors duration-300 hover:text-white"
              >
                <LanguageTransition>{t.beta.viewFaq}</LanguageTransition>
                <span aria-hidden> →</span>
              </a>
            </motion.div>
          </div>

          {/* Right column — spec sheet */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.15 }}
              className="border-y border-white/10"
            >
              <div className="divide-y divide-white/[0.06]">
                {specs.map((spec, i) => (
                  <SpecRow
                    key={spec.label}
                    label={spec.label}
                    value={spec.value}
                    note={spec.note}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM, delay: 0.5 }}
              className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-600"
            >
              <LanguageTransition>{t.beta.comingSoon}</LanguageTransition>
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
