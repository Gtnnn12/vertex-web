import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/i18n/context';
import { languages } from '@/i18n/translations';
import type { ReactNode } from 'react';

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  return (
    <div className="relative flex items-center gap-1 rounded-lg border border-ink-700/50 bg-ink-900/50 p-0.5">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`relative px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-200 ${
            lang === l.code ? 'text-ink-50' : 'text-ink-500 hover:text-ink-300'
          }`}
        >
          {lang === l.code && (
            <motion.span
              layoutId="lang-indicator"
              className="absolute inset-0 rounded-md bg-ink-800/80"
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          <span className="relative z-10">{l.label}</span>
        </button>
      ))}
    </div>
  );
}

export function LanguageTransition({ children }: { children: ReactNode }) {
  const { lang } = useI18n();

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={lang}
        className="inline-block"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
