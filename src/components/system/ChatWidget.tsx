import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/i18n';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { RobotMascot } from '@/components/system/RobotMascot';
import { faq, suggestedFaqIds } from '@/data/faq';

/**
 * Vertex Support · IA — floating chat widget.
 *
 * Unauthenticated, FAQ-grounded: the browser posts the question to the
 * backend's /api/chat, which answers strictly from the FAQ bank via Gemini.
 * Session history lives in component state only (nothing persisted). The
 * API key never reaches the frontend.
 */

const OPEN_SPRING = { type: 'spring' as const, stiffness: 260, damping: 22 };
const BUBBLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-ink-400"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1, 0.85] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

export function ChatWidget() {
  const { t, lang } = useI18n();
  const reduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  // `hasOpened` gates the pulsing dot on the launcher: it stops after first open.
  const [hasOpened, setHasOpened] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [welcomeShown, setWelcomeShown] = useState(false);
  const [input, setInput] = useState('');
  const [waiting, setWaiting] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = suggestedFaqIds
    .map((id) => faq.find((f) => f.id === id))
    .filter((f): f is (typeof faq)[number] => Boolean(f))
    .map((f) => (lang === 'es' ? f.q_es : f.q_en));

  // Welcome bubble: robot "types" for ~800ms, then the greeting fades in.
  useEffect(() => {
    if (!open || welcomeShown || reduced) {
      if (open && reduced && !welcomeShown) setWelcomeShown(true);
      return;
    }
    const timer = setTimeout(() => setWelcomeShown(true), 800);
    return () => clearTimeout(timer);
  }, [open, welcomeShown, reduced]);

  // Esc closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // The /support IA tab opens the widget via a custom event.
  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setHasOpened(true);
    };
    window.addEventListener('vertex:open-chat', onOpen);
    return () => window.removeEventListener('vertex:open-chat', onOpen);
  }, []);

  // Soft auto-scroll to the newest bubble.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [messages, waiting, welcomeShown, open, reduced]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350);
  }, [open]);

  const ask = useCallback(
    async (question: string) => {
      const text = question.trim();
      if (!text || waiting) return;
      setInput('');
      setMessages((m) => [...m, { role: 'user', text }]);
      setWaiting(true);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text }),
        });
        const data = (await res.json().catch(() => ({}))) as { reply?: string };
        setMessages((m) => [...m, { role: 'assistant', text: data.reply ?? t.chat.fallback }]);
        // Header robot does a little hop when the assistant lands an answer.
        if (!reduced) {
          setCelebrate(true);
          setTimeout(() => setCelebrate(false), 1200);
        }
      } catch {
        setMessages((m) => [...m, { role: 'assistant', text: t.chat.fallback }]);
      } finally {
        setWaiting(false);
      }
    },
    [waiting, t.chat.fallback, reduced],
  );

  return (
    <>
      {/* ── Launcher ── */}
      <motion.button
        type="button"
        aria-label={t.chat.openAria}
        onClick={() => {
          setOpen(true);
          setHasOpened(true);
        }}
        whileHover={reduced ? undefined : { scale: 1.08 }}
        whileTap={reduced ? undefined : { scale: 0.96 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#57f287] text-ink-950 shadow-[0_8px_30px_rgba(87,242,135,0.2)]"
      >
        {/* static glow layer — opacity animates, the blurred element never moves */}
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[#57f287]/40 blur-xl transition-opacity duration-300 opacity-0 hover:opacity-100 [button:hover>&]:opacity-100" />
        <svg className="relative h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        {!hasOpened && (
          <motion.span
            className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-[#57f287] ring-2 ring-ink-950"
            animate={reduced ? undefined : { opacity: [1, 0.3, 1] }}
            transition={reduced ? undefined : { duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* ── Panel ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-label={t.chat.title}
              className="fixed bottom-0 right-0 z-50 flex h-[520px] max-h-[100dvh] w-full flex-col border border-white/10 bg-[#0a0a0a] shadow-2xl sm:bottom-6 sm:right-6 sm:h-[520px] sm:w-[360px] sm:rounded-2xl"
              style={{ transformOrigin: 'bottom right' }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0, transition: { duration: 0.18 } } : { opacity: 0, scale: 0.85, transition: { duration: 0.18 } }}
              transition={OPEN_SPRING}
            >
              {/* header */}
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-ink-950">
                  <span className="scale-[0.28] origin-center">
                    <RobotMascot size={64} celebrate={celebrate} />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-display tracking-tight text-ink-50">{t.chat.title}</p>
                  <p className="truncate text-xs text-ink-500">{t.chat.subtitle}</p>
                </div>
                <button
                  type="button"
                  aria-label={t.chat.closeAria}
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-ink-500 transition-colors hover:bg-white/5 hover:text-ink-100"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* messages */}
              <div
                ref={scrollRef}
                data-lenis-prevent
                className="chat-scroll flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
              >
                {/* welcome: robot typing, then greeting + suggestion chips */}
                {!welcomeShown ? (
                  <div className="flex items-end gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-950">
                      <span className="scale-[0.19] origin-center">
                        <RobotMascot size={64} />
                      </span>
                    </span>
                    <div className="rounded-2xl rounded-bl-sm bg-white/[0.06] px-3.5 py-2.5">
                      <TypingDots />
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: BUBBLE_EASE }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-end gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-950">
                        <span className="scale-[0.19] origin-center">
                          <RobotMascot size={64} />
                        </span>
                      </span>
                      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/[0.06] px-3.5 py-2.5 text-sm leading-relaxed text-ink-100">
                        {t.chat.welcome}
                      </div>
                    </div>
                    {messages.length === 0 && (
                      <div className="ml-9 mt-1 flex flex-wrap gap-1.5">
                        {suggestions.map((s) => (
                          <motion.button
                            key={s}
                            type="button"
                            whileTap={reduced ? undefined : { scale: 0.97 }}
                            onClick={() => void ask(s)}
                            className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-ink-300 transition-colors hover:border-[#57f287]/50 hover:text-ink-100"
                          >
                            {s}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {messages.map((m, i) =>
                  m.role === 'user' ? (
                    <motion.div
                      key={i}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: BUBBLE_EASE }}
                      className="flex justify-end"
                    >
                      <div className="max-w-[80%] rounded-2xl rounded-br-sm border border-[#57f287]/25 bg-[#57f287]/15 px-3.5 py-2.5 text-sm leading-relaxed text-ink-50">
                        {m.text}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={i}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: BUBBLE_EASE }}
                      className="flex items-end gap-2"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-950">
                        <span className="scale-[0.19] origin-center">
                          <RobotMascot size={64} />
                        </span>
                      </span>
                      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/[0.06] px-3.5 py-2.5 text-sm leading-relaxed text-ink-100">
                        {m.text.split(/(\/support)/).map((part, j) =>
                          part === '/support' ? (
                            <Link key={j} to="/support" onClick={() => setOpen(false)} className="text-[#57f287] underline underline-offset-2">
                              /support
                            </Link>
                          ) : (
                            <span key={j}>{part}</span>
                          ),
                        )}
                      </div>
                    </motion.div>
                  ),
                )}

                {waiting && (
                  <div className="flex items-end gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-950">
                      <span className="scale-[0.19] origin-center">
                        <RobotMascot size={64} />
                      </span>
                    </span>
                    <div className="rounded-2xl rounded-bl-sm bg-white/[0.06] px-3.5 py-2.5">
                      <TypingDots />
                    </div>
                  </div>
                )}
              </div>

              {/* input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void ask(input);
                }}
                className="border-t border-white/10 p-3"
              >
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-4 pr-1 transition-colors focus-within:border-[#57f287]/50 focus-within:ring-1 focus-within:ring-[#57f287]/30">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    maxLength={500}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.chat.placeholder}
                    className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink-50 placeholder:text-ink-600 outline-none"
                  />
                  <motion.button
                    type="submit"
                    aria-label={t.chat.sendAria}
                    disabled={!input.trim() || waiting}
                    whileTap={reduced ? undefined : { scale: 0.9 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#57f287] text-ink-950 transition-opacity disabled:opacity-30"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
