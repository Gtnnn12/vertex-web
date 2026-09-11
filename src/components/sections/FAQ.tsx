import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { EASE_PREMIUM } from '@/lib/motion';

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE_PREMIUM }}
      className="border-b border-ink-800/40"
    >
      <button
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        className="group flex w-full items-center justify-between py-4 text-left transition-colors hover:text-ink-100"
      >
        <span className="pr-4 font-display text-sm tracking-tight text-ink-50">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          className="shrink-0 text-ink-500"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </motion.span>
      </button>

      {/* Accordion via grid-template-rows 0fr -> 1fr: smooth, height-agnostic */}
      <div
        id={`faq-panel-${index}`}
        role="region"
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
        }}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-sm leading-relaxed text-ink-400">{answer}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useI18n();

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-2xl px-6">
        <div className="mb-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
            className="section-label"
          >
            {t.faq.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_PREMIUM }}
            className="mt-5 font-display text-3xl leading-[1.1] tracking-tight text-ink-50 md:text-4xl lg:text-5xl"
          >
            <LanguageTransition>{t.faq.title}</LanguageTransition>
          </motion.h2>
        </div>

        <div>
          {t.faq.items.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
