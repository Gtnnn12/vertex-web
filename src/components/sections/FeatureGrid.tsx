import { useScroll, useTransform } from 'framer-motion';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/components/system/Reveal';

interface Feature {
  title: string;
  description: string;
  status: 'available' | 'in-development';
}

const features: Feature[] = [
  {
    title: 'Servers & Channels',
    description: 'Organize communities into clear spaces with structured conversation.',
    status: 'available',
  },
  {
    title: 'Messaging',
    description: 'Realtime messaging with a typing experience that feels immediate.',
    status: 'available',
  },
  {
    title: 'Voice Channels',
    description: 'Persistent rooms with low-latency audio for groups of any size.',
    status: 'available',
  },
  {
    title: 'Direct Messages',
    description: 'Private one-to-one and group conversations with mic & camera.',
    status: 'available',
  },
  {
    title: 'Screen Sharing',
    description: 'Share your work, your screen, your window — without friction.',
    status: 'in-development',
  },
  {
    title: 'Plugin System',
    description: 'Extend your server with custom behaviors and integrations.',
    status: 'in-development',
  },
];

export function FeatureGrid() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} id="features" className="relative py-40">
      <motion.div style={{ y }} className="mx-auto max-w-6xl px-6">
        <div className="mb-20 max-w-2xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
              The product
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] tracking-tight text-ink-50 sm:text-5xl">
              Everything you need,
              <br />
              <span className="text-ink-400">nothing you don't.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-50/[0.06] bg-ink-50/[0.04] md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 0.08}
              className="group relative bg-ink-950 p-8 transition-colors duration-500 hover:bg-ink-900"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] text-ink-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                    f.status === 'in-development'
                      ? 'text-ink-500'
                      : 'text-ink-300'
                  }`}
                >
                  {f.status === 'in-development' ? 'In development' : 'Available'}
                </span>
              </div>
              <h3 className="mt-10 font-display text-xl tracking-tight text-ink-50">
                {f.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                {f.description}
              </p>
              <div className="mt-10 h-px w-full bg-ink-50/[0.04]" />
            </Reveal>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
