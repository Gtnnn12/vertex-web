import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { api, type ThreadMessage, type ThreadSummary } from '@/lib/api';
import { EASE_PREMIUM } from '@/lib/motion';
import { VertexMascot, type MascotLook, type MascotProp } from '@/components/system/VertexMascot';
import { faq } from '@/data/faq';
import { Nav } from '@/components/layout/Nav';

type Category = 'doubt' | 'bug' | 'report' | 'other';
type SupportTab = 'human' | 'ai';

/** Session-scoped flag: the initial "presentation" plays once per visit. */
const GREET_KEY = 'vertex-support-greeted';

const BUBBLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function SupportPage() {
  const { t, lang } = useI18n();
  const { account, loading, refreshUnread } = useAuth();
  const reduced = useReducedMotion();

  // ── Tabs + character direction ──
  const [tab, setTab] = useState<SupportTab>('human');
  const [peek, setPeek] = useState<SupportTab | null>(null); // hover preview
  const [showGreet, setShowGreet] = useState(false);
  const peekTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // One-time presentation per session: head sweeps right→left with the
  // "choose" bubble, only on the very first /support visit of the session.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(GREET_KEY) === '1') return;
      sessionStorage.setItem(GREET_KEY, '1');
    } catch {
      /* private mode — still play it once per mount */
    }
    if (reduced) {
      setShowGreet(true);
      return;
    }
    setShowGreet(true);
    const t = setTimeout(() => setShowGreet(false), 1600);
    return () => clearTimeout(t);
  }, [reduced]);

  const mascotLook: MascotLook =
    peek !== null ? (peek === 'ai' ? 'right' : 'left') : tab === 'ai' ? 'right' : 'left';
  const held: MascotProp = tab === 'ai' ? 'chat' : 'ticket';

  const onTabEnter = (target: SupportTab) => {
    if (target === tab || reduced) return;
    if (peekTimer.current) clearTimeout(peekTimer.current);
    setPeek(target);
    // Glance back to the active tab after 600ms if the user doesn't click.
    peekTimer.current = setTimeout(() => setPeek(null), 600);
  };
  const onTabLeave = () => {
    if (peekTimer.current) clearTimeout(peekTimer.current);
    setPeek(null);
  };
  const chooseTab = (target: SupportTab) => {
    if (peekTimer.current) clearTimeout(peekTimer.current);
    // Micro-anticipation: the mascot looks first; the panel swaps right after.
    if (!reduced) {
      setPeek(target);
      setTimeout(() => {
        setTab(target);
        setPeek(null);
      }, 150);
    } else {
      setTab(target);
      setPeek(null);
    }
  };

  // ── Conversation state ──
  const [threads, setThreads] = useState<ThreadSummary[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  // New-thread composer
  const [composing, setComposing] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<Category>('doubt');
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Vertex — Support';
  }, []);

  const loadThreads = useCallback(async (): Promise<ThreadSummary[]> => {
    const d = await api<{ threads: ThreadSummary[] }>('/api/web/support/threads');
    setThreads(d.threads);
    return d.threads;
  }, []);

  const loadMessages = useCallback(async (threadId: string) => {
    const d = await api<{ messages: ThreadMessage[] }>(`/api/web/support/threads/${threadId}`);
    setMessages(d.messages);
  }, []);

  // Initial load: open the most recent thread automatically (persistent
  // history — returning users land inside their conversation).
  useEffect(() => {
    if (!account) return;
    void loadThreads()
      .then((list) => {
        if (list.length > 0) {
          setActiveThreadId(list[0].id);
          void loadMessages(list[0].id);
        }
      })
      .catch(() => undefined);
  }, [account, loadThreads, loadMessages]);

  // Live updates: 15s polling on the active conversation + thread list.
  useEffect(() => {
    if (!account || !activeThreadId) return;
    const interval = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      void loadThreads().catch(() => undefined);
      void loadMessages(activeThreadId).catch(() => undefined);
    }, 20_000);
    return () => clearInterval(interval);
  }, [account, activeThreadId, loadThreads, loadMessages]);

  // Auto-scroll to the newest bubble.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [messages, reduced]);

  const openThread = (id: string) => {
    setActiveThreadId(id);
    setComposing(false);
    void loadMessages(id).catch(() => undefined);
    // Opening marks it read server-side; refresh the nav badge.
    void refreshUnread();
  };

  const sendReply = async (e?: FormEvent) => {
    e?.preventDefault();
    const text = reply.trim();
    if (!text || !activeThreadId || sending) return;
    setSending(true);
    setError(false);
    // Optimistic append — the poll/refresh reconciles with the server copy.
    setMessages((m) => [
      ...m,
      { id: `tmp-${Date.now()}`, author: 'user', authorName: account?.username ?? '', body: text, createdAt: Date.now() },
    ]);
    setReply('');
    try {
      await api(`/api/web/support/threads/${activeThreadId}/reply`, {
        method: 'POST',
        body: { message: text },
      });
      await loadMessages(activeThreadId);
      void loadThreads().catch(() => undefined);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const createThread = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(false);
    try {
      const d = await api<{ id: string }>('/api/web/support/threads', {
        method: 'POST',
        body: { subject, category, message },
      });
      setSubject('');
      setMessage('');
      setComposing(false);
      // Mascot celebrates the successful send.
      if (!reduced) {
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 2600);
      }
      await loadThreads();
      openThread(d.id);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (loading) return <main className="min-h-screen" />;

  const activeThread = threads.find((th) => th.id === activeThreadId) ?? null;

  const categoryOptions: { value: Category; label: string }[] = [
    { value: 'doubt', label: t.account.catDoubt },
    { value: 'bug', label: t.account.catBug },
    { value: 'report', label: t.account.catReport },
    { value: 'other', label: t.account.catOther },
  ];

  const inputCls =
    'w-full rounded-lg border border-ink-50/10 bg-ink-950 px-4 py-3 text-sm text-ink-50 placeholder:text-ink-600 outline-none transition-colors focus:border-ink-50/25';

  const mascotGreetingText = tab === 'ai' ? t.account.mascotAi : showGreet ? t.account.mascotChoose : t.account.mascotGreeting;
  const publicFaq = faq.slice(0, 6);

  return (
    <main className="support-page relative min-h-screen">
      <Nav />
      <div className="mx-auto max-w-2xl px-6 pt-40 pb-28">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 rounded-full border border-ink-50/10 px-4 py-2 text-xs text-ink-300 transition hover:border-ink-50/25 hover:bg-ink-50/[.03]">← {lang === 'es' ? 'Volver al inicio' : 'Back to Vertex'}</Link>
        {/* ── The mascot arrives first ── */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_PREMIUM }}
          className="flex flex-col items-center text-center"
        >
          <VertexMascot size={180} celebrate={celebrate} look={mascotLook} held={held} greet={showGreet && !reduced} />
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE_PREMIUM }}
            className="relative mt-2 max-w-sm rounded-2xl border border-ink-50/10 bg-ink-900/60 px-5 py-3"
          >
            {/* speech-bubble tail */}
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-ink-50/10 bg-ink-900/60" />
            <p className="text-sm text-ink-200">
              <LanguageTransition key={mascotGreetingText}>{mascotGreetingText}</LanguageTransition>
            </p>
          </motion.div>
        </motion.div>

        {/* ── Heading ── */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE_PREMIUM }}
        >
          <span className="section-label mt-14 block">{t.account.supportLabel}</span>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink-50 md:text-5xl">
            <LanguageTransition>{t.account.supportTitle}</LanguageTransition>
          </h1>
          <p className="mt-4 max-w-md text-ink-400">
            <LanguageTransition>{t.account.supportSubtitle}</LanguageTransition>
          </p>
        </motion.div>

        <section aria-labelledby="support-faq-title" className="mt-12 border-y border-ink-50/10 py-6">
          <h2 id="support-faq-title" className="font-display text-xl text-ink-50">{lang === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}</h2>
          <div className="mt-3 divide-y divide-ink-50/10">
            {publicFaq.map((entry) => (
              <details key={entry.id} className="group py-3">
                <summary className="cursor-pointer list-none text-sm font-medium text-ink-200 marker:hidden">{lang === 'es' ? entry.q_es : entry.q_en}</summary>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-400">{lang === 'es' ? entry.a_es : entry.a_en}</p>
              </details>
            ))}
          </div>
        </section>

        {!account ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE_PREMIUM }}
            className="mt-10 border border-ink-50/10 bg-ink-900/20 p-8"
          >
            <p className="text-sm text-ink-300">
              <LanguageTransition>{t.account.loginToContact}</LanguageTransition>
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('vertex:open-chat'))}
                className="inline-flex h-11 items-center rounded-full bg-[#f2a28b] px-6 font-mono text-xs uppercase tracking-[0.06em] text-ink-950 transition-all hover:brightness-110"
              >
                {t.account.aiTabCta}
              </button>
              <Link
                to="/login"
                className="inline-flex h-11 items-center rounded-full bg-ink-0 px-6 font-mono text-xs uppercase tracking-[0.06em] text-ink-950 transition-all hover:bg-ink-100"
              >
                {t.account.protectedCta}
              </Link>
            </div>
          </motion.div>
        ) : (
          <>
            {/* ── Tab switcher: the mascot looks toward whichever tab you hover ── */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_PREMIUM }}
              className="mt-10 flex justify-center"
            >
              <div className="inline-flex rounded-full border border-ink-50/10 bg-ink-950/60 p-1">
                {(
                  [
                    { key: 'human' as SupportTab, label: t.account.tabHuman },
                    { key: 'ai' as SupportTab, label: t.account.tabAi },
                  ]
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onMouseEnter={() => onTabEnter(item.key)}
                    onMouseLeave={onTabLeave}
                    onFocus={() => onTabEnter(item.key)}
                    onBlur={onTabLeave}
                    onClick={() => chooseTab(item.key)}
                    aria-pressed={tab === item.key}
                    className={`relative rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                      tab === item.key
                        ? 'text-ink-950'
                        : 'text-ink-400 hover:text-ink-100'
                    }`}
                  >
                    {tab === item.key && (
                      <motion.span
                        layoutId="support-tab-pill"
                        className="absolute inset-0 rounded-full bg-[#f2a28b]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {item.key === 'human' ? (
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      ) : (
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                        </svg>
                      )}
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {tab === 'human' ? (
          <>
            {/* ── Thread picker (only when several exist) ── */}
            {threads.length > 1 && !composing && (
              <div className="mt-10 flex flex-wrap gap-2">
                {threads.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => openThread(th.id)}
                    className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      th.id === activeThreadId
                        ? 'border-ink-50/25 bg-ink-50/[0.06] text-ink-50'
                        : 'border-ink-50/10 text-ink-500 hover:text-ink-100'
                    }`}
                  >
                    {th.subject}
                    {th.unread > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f2a28b] px-1 font-mono text-[9px] text-ink-950">
                        {th.unread}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {composing || threads.length === 0 ? (
              /* ── New thread composer ── */
              <motion.form
                onSubmit={createThread}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE_PREMIUM }}
                className="mt-10 space-y-3"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600">
                  {t.account.from}{' '}
                  <span className="text-ink-400">
                    @{account.username}
                    {account.email ? ` · ${account.email}` : ''}
                  </span>
                </p>

                <input
                  type="text"
                  required
                  maxLength={200}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.account.subject}
                  className={inputCls}
                />
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setCategory(opt.value)}
                      className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                        category === opt.value
                          ? 'border-ink-50/25 bg-ink-50/[0.06] text-ink-50'
                          : 'border-ink-50/10 text-ink-500 hover:text-ink-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <textarea
                  required
                  maxLength={5000}
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.account.message}
                  className={`${inputCls} resize-y`}
                />

                {error && (
                  <p className="text-sm text-ink-300">
                    <LanguageTransition>{t.account.sendError}</LanguageTransition>
                  </p>
                )}

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={sending}
                    className="h-11 rounded-full bg-ink-0 px-7 font-mono text-xs uppercase tracking-[0.06em] text-ink-950 transition-all hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {sending ? t.account.sending : t.account.send}
                  </button>
                  {threads.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setComposing(false);
                        setError(false);
                      }}
                      className="h-11 rounded-full border border-ink-50/10 px-6 font-mono text-xs uppercase tracking-[0.06em] text-ink-300 transition-all hover:border-ink-50/25 hover:text-ink-100"
                    >
                      {t.account.backToThread}
                    </button>
                  )}
                </div>
              </motion.form>
            ) : (
              /* ── Open conversation ── */
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE_PREMIUM }}
                className="mt-10"
              >
                <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
                  <span className="font-display text-lg tracking-tight text-ink-50">{activeThread?.subject}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      activeThread?.status === 'open'
                        ? 'border-[#f2a28b]/40 bg-[#f2a28b]/10 text-[#f2a28b]'
                        : 'border-ink-50/15 bg-ink-50/[0.04] text-ink-400'
                    }`}
                  >
                    {activeThread?.status === 'closed' ? t.account.statusClosed : t.account.statusOpen}
                  </span>
                </div>

                {activeThread?.status === 'closed' && <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-start gap-2 rounded-xl border border-[#f2a28b]/15 bg-[#f2a28b]/[.045] px-3.5 py-3 text-xs leading-5 text-[#cbd4c3]"><span aria-hidden="true" className="mt-px text-[#f2a28b]">↺</span><span>{t.account.closedReplyHint}</span></motion.p>}

                {/* bubbles */}
                <div ref={scrollRef} className="chat-scroll mt-6 flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1">
                  {messages.map((m) =>
                    m.author === 'user' ? (
                      <motion.div
                        key={m.id}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: BUBBLE_EASE }}
                        className="flex justify-end"
                      >
                        <div className="max-w-[80%] rounded-2xl rounded-br-sm border border-[#f2a28b]/25 bg-[#f2a28b]/15 px-4 py-2.5 text-sm leading-relaxed text-ink-50">
                          {m.body}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={m.id}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: BUBBLE_EASE }}
                        className="flex items-end gap-2"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-950">
                          <span className="scale-[0.22] origin-center">
                            <VertexMascot size={64} />
                          </span>
                        </span>
                        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/[0.06] px-4 py-2.5 text-sm leading-relaxed text-ink-100">
                          {m.body}
                        </div>
                      </motion.div>
                    ),
                  )}
                </div>

                {/* reply input */}
                <form onSubmit={sendReply} className="mt-5">
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-4 pr-1 transition-colors focus-within:border-[#f2a28b]/50 focus-within:ring-1 focus-within:ring-[#f2a28b]/30">
                    <input
                      type="text"
                      value={reply}
                      maxLength={5000}
                      onChange={(e) => setReply(e.target.value)}
                      onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          void sendReply();
                        }
                      }}
                      placeholder={t.account.replyPlaceholder}
                      className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink-50 placeholder:text-ink-600 outline-none"
                    />
                    <button
                      type="submit"
                      aria-label={t.account.replySend}
                      disabled={!reply.trim() || sending}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f2a28b] text-ink-950 transition-opacity disabled:opacity-30"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                  {error && (
                    <p className="mt-2 text-sm text-ink-300">
                      <LanguageTransition>{t.account.sendError}</LanguageTransition>
                    </p>
                  )}
                </form>

                {/* secondary: start a separate topic */}
                <button
                  type="button"
                  onClick={() => {
                    setComposing(true);
                    setError(false);
                  }}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500 transition-colors hover:text-ink-200"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  {t.account.newTopic}
                </button>
              </motion.div>
            )}
            </>
          ) : (
            /* ── IA tab: open the FAQ chat widget ── */
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE_PREMIUM }}
              className="mt-10 border border-ink-50/10 bg-ink-900/20 p-8 text-center"
            >
              <p className="text-sm text-ink-300">
                <LanguageTransition>{t.account.aiTabHint}</LanguageTransition>
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('vertex:open-chat'))}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-[#f2a28b] px-7 font-mono text-xs uppercase tracking-[0.06em] text-ink-950 transition-all hover:brightness-110"
              >              {t.account.aiTabCta}
            </button>
            </motion.div>
          )}
        </>
        )}
      </div>
    </main>
  );
}
