import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';

/* ------------------------------------------------------------------ */
/* Skeleton mockup — pure grayscale shapes, no readable text/logos     */
/* ------------------------------------------------------------------ */

function ServerDock() {
  return (
    <div className="flex w-16 shrink-0 flex-col items-center gap-3 border-r border-white/[0.06] bg-white/[0.02] py-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className={`size-10 rounded-xl ${i === 0 ? 'bg-white/[0.12]' : 'bg-white/10'}`}
        />
      ))}
    </div>
  );
}

function ChannelColumn() {
  return (
    <div className="flex w-60 shrink-0 flex-col gap-3 border-r border-white/[0.06] bg-white/[0.02] p-4">
      <div className="h-7 rounded-full bg-white/5" />
      {/* voice channel row with live equalizer bars (phase VOICE) */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-white/[0.12]" />
          <div className="h-2.5 w-20 rounded-full bg-white/[0.08]" />
        </div>
        <div className="flex items-end gap-[3px]">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className={`w-[2px] rounded-full bg-white/40 ${['h-1', 'h-2', 'h-5', 'h-3', 'h-2'][i]}`}
              animate={{ scaleY: [0.5, 1, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
            />
          ))}
        </div>
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-white/5" />
          <div className="h-2.5 flex-1 rounded-full bg-white/5" />
        </div>
      ))}
    </div>
  );
}

function MainPane() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      {/* top bar */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] pb-3">
        <div className="size-6 rounded-full bg-white/10" />
        <div className="h-2.5 w-24 rounded-full bg-white/[0.08]" />
        <div className="ml-auto h-6 w-16 rounded-full bg-white/5" />
      </div>
      {/* banner */}
      <div className="h-40 rounded-lg bg-white/5" />
      {/* cards grid */}
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg bg-white/5 p-3">
            <div className="size-8 rounded-full bg-white/10" />
            <div className="mt-3 h-2 w-3/4 rounded-full bg-white/[0.07]" />
          </div>
        ))}
      </div>
      {/* message rows + live typing pill */}
      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={`m${i}`} className="flex items-center gap-3">
            <div className="size-8 shrink-0 rounded-full bg-white/[0.07]" />
            <div className="flex flex-1 flex-col gap-1.5">
              <div className="h-2 w-1/4 rounded-full bg-white/[0.09]" />
              <div className="h-2 w-full rounded-full bg-white/5" />
            </div>
          </div>
        ))}
        {/* typing indicator pill */}
        <div className="ml-11 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="size-1.5 rounded-full bg-white"
              animate={{ scale: [1, 0.6, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MemberColumn() {
  return (
    <div className="hidden w-52 shrink-0 flex-col gap-3 border-l border-white/[0.06] bg-white/[0.02] p-4 lg:flex">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="size-7 rounded-full bg-white/[0.07]" />
          <div className="h-2 flex-1 rounded-full bg-white/5" />
        </div>
      ))}
    </div>
  );
}

function AppMockup() {
  return (
    <div className="relative flex h-[560px] w-[1100px] max-w-[92vw] overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]">
      <ServerDock />
      <ChannelColumn />
      <MainPane />
      <MemberColumn />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ghost cursor — loops over the mockup, "clicks" the voice panel      */
/* ------------------------------------------------------------------ */

function GhostCursor({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(
    progress,
    [0, 0.12, 0.3, 0.42, 0.55, 0.7, 0.86, 1],
    ['30%', '75%', '40%', '18%', '18%', '60%', '35%', '50%']
  );
  const y = useTransform(
    progress,
    [0, 0.12, 0.3, 0.42, 0.55, 0.7, 0.86, 1],
    ['85%', '30%', '60%', '55%', '55%', '45%', '70%', '50%']
  );
  // "click" while in the voice phase
  const scale = useTransform(progress, [0.42, 0.47, 0.52], [1, 0.8, 1]);

  return (
    <motion.div
      style={{ x, y, scale }}
      className="pointer-events-none absolute z-30 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Phase narrative text (inside the sticky viewport)                   */
/* ------------------------------------------------------------------ */

type PhaseWindow = { range: [number, number, number, number]; align: 'left' | 'right' | 'center' };

function PhaseText({
  progress,
  title,
  desc,
  window: w,
}: {
  progress: MotionValue<number>;
  title: string;
  desc: string;
  window: PhaseWindow;
}) {
  const [a, b, c, d] = w.range;
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, d], [12, -12]);
  const blur = useTransform(progress, [a, b, c, d], [8, 0, 0, 8]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  const align = w.align;
  const posClass =
    align === 'left'
      ? 'left-12 items-start text-left bg-gradient-to-r from-black via-black/70 to-transparent'
      : align === 'right'
        ? 'right-0 items-end text-right bg-gradient-to-l from-black via-black/70 to-transparent'
        : 'inset-0 items-center justify-center text-center bg-black/40';

  return (
    <motion.div
      style={{ opacity }}
      className={`pointer-events-none absolute z-20 flex max-w-md flex-col gap-3 py-40 pr-12 pl-12 ${posClass}`}
    >
      <motion.div style={{ y, filter }} className="flex flex-col gap-3">
        <h3 className="font-display text-4xl leading-[1.05] tracking-tight text-white md:text-5xl">
          {title}
        </h3>
        <p className="font-mono text-sm tracking-wide text-zinc-400">{desc}</p>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Chapter indicator rail (right edge)                                 */
/* ------------------------------------------------------------------ */

function ChapterRail({
  progress,
  chapters,
}: {
  progress: MotionValue<number>;
  chapters: string[];
}) {
  const trackScale = useTransform(progress, [0, 1], [0, 1]);
  // Active phase by progress: voice .30-.55, video .46-.70, screen .62-.86, open .84-.94
  const active = useTransform(progress, (p) =>
    p < 0.42 ? 0 : p < 0.58 ? 1 : p < 0.8 ? 2 : 3
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsub = active.on('change', (v) => setActiveIndex(v));
    return () => unsub();
  }, [active]);

  return (
    <div className="absolute top-1/2 right-6 z-20 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex">
      {chapters.map((label, i) => (
        <span
          key={label}
          className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
            activeIndex === i ? 'text-white' : 'text-zinc-600'
          }`}
        >
          {label}
        </span>
      ))}
      <div className="mt-1 h-24 w-[2px] overflow-hidden rounded-full bg-white/10">
        <motion.div
          style={{ scaleY: trackScale }}
          className="h-full w-full origin-top bg-white/70"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Live phase elements that appear INSIDE the mockup                   */
/* ------------------------------------------------------------------ */

function VideoPhaseElements({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.46, 0.52, 0.66, 0.72], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-4"
    >
      {/* webcam circle */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="size-28 rounded-full border border-white/30 bg-white/[0.03]"
      />
      {/* skeleton participant avatars */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
          className="size-12 rounded-full border border-white/20 bg-white/[0.05]"
        />
      ))}
    </motion.div>
  );
}

function ScreenPhaseElements({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.62, 0.68, 0.82, 0.88], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div className="relative w-[62%] max-w-[640px] overflow-hidden rounded-lg border border-white/40 bg-black/50">
        <div className="aspect-video" />
        {/* recording dot */}
        <motion.div
          className="absolute top-3 right-3 size-2 rounded-full bg-white"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Static fallback (mobile / reduced motion)                           */
/* ------------------------------------------------------------------ */

function StaticShowcase() {
  const { t } = useI18n();

  const phases = [
    { title: t.showcase.voiceTitle, desc: t.showcase.voiceDesc },
    { title: t.showcase.videoTitle, desc: t.showcase.videoDesc },
    { title: t.showcase.screenTitle, desc: t.showcase.screenDesc },
    { title: t.showcase.openTitle, desc: t.showcase.openDesc },
  ];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <span className="section-label">{t.showcase.label}</span>
          <h2 className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl">
            <LanguageTransition>{t.showcase.title}</LanguageTransition>
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] [transform:rotate(6deg)_scale(0.9)]">
          <AppMockup />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {phases.map((f) => (
            <div key={f.title} className="flex flex-col gap-1 border-l border-white/10 pl-5">
              <span className="font-display text-sm text-ink-50">{f.title}</span>
              <span className="text-sm leading-relaxed text-ink-400">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Scrollytelling section                                              */
/* ------------------------------------------------------------------ */

export function AppShowcase() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });

  // Compressed timeline
  const rotateX = useTransform(progress, [0, 0.08, 0.3], [18, 6, 0]);
  const rotateY = useTransform(progress, [0, 0.08, 0.3], [-14, -4, 0]);
  const scale = useTransform(
    progress,
    [0, 0.08, 0.3, 0.55, 0.7, 0.86, 0.94, 1],
    [0.6, 0.8, 0.86, 0.92, 0.95, 0.98, 1.02, 0.85]
  );
  const x = useTransform(progress, [0.3, 0.55, 0.7, 0.86], ['0vw', '-3vw', '-1vw', '2vw']);
  const y = useTransform(progress, [0, 0.08, 0.84, 1], ['15vh', '0vh', '-5vh', '-10vh']);
  const opacity = useTransform(progress, [0, 0.08, 0.94, 1], [0, 1, 1, 0]);

  // Depth shadow layer opacity tracks the scale (no boxShadow animation)
  const shadowOpacity = useTransform(scale, [0.6, 1.02], [0.15, 0.5]);

  if (prefersReducedMotion || isMobile) {
    return <StaticShowcase />;
  }

  const chapters = [
    t.showcase.chapterVoice,
    t.showcase.chapterVideo,
    t.showcase.chapterScreen,
    t.showcase.chapterOpen,
  ];

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden"
        style={{ perspective: 1200 }}
      >
        {/* depth shadow layer behind the mockup */}
        <motion.div
          style={{ opacity: shadowOpacity }}
          className="pointer-events-none absolute h-[40vh] w-[60vw] rounded-full bg-black/80 blur-[120px]"
        />

        <motion.div
          style={{
            rotateX,
            rotateY,
            scale,
            x,
            y,
            opacity,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          <div className="relative">
            <AppMockup />
            <VideoPhaseElements progress={progress} />
            <ScreenPhaseElements progress={progress} />
            <GhostCursor progress={progress} />
          </div>
        </motion.div>

        {/* Phase narratives */}
        <PhaseText
          progress={progress}
          title={t.showcase.voiceTitle}
          desc={t.showcase.voiceDesc}
          window={{ range: [0.28, 0.34, 0.5, 0.56], align: 'left' }}
        />
        <PhaseText
          progress={progress}
          title={t.showcase.videoTitle}
          desc={t.showcase.videoDesc}
          window={{ range: [0.44, 0.5, 0.66, 0.72], align: 'right' }}
        />
        <PhaseText
          progress={progress}
          title={t.showcase.screenTitle}
          desc={t.showcase.screenDesc}
          window={{ range: [0.6, 0.66, 0.82, 0.88], align: 'left' }}
        />
        <PhaseText
          progress={progress}
          title={t.showcase.openTitle}
          desc={t.showcase.openDesc}
          window={{ range: [0.82, 0.88, 0.93, 0.99], align: 'center' }}
        />

        {/* vignette + edge gradients */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-black/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-black" />

        {/* Section heading + chapter rail */}
        <div className="pointer-events-none absolute top-20 left-12 z-20">
          <span className="section-label">{t.showcase.label}</span>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-ink-50 md:text-3xl">
            <LanguageTransition>{t.showcase.title}</LanguageTransition>
          </h2>
        </div>
        <ChapterRail progress={progress} chapters={chapters} />
      </div>
    </section>
  );
}
