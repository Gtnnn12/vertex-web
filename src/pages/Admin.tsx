import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { api, type ThreadMessage, type ThreadSummary } from '@/lib/api';
import { EASE_PREMIUM } from '@/lib/motion';
import { RobotMascot } from '@/components/system/RobotMascot';

const BUBBLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function AdminPage() {
  const { t, lang } = useI18n();
  const { account, loading } = useAuth();
  const reduced = useReducedMotion();
  const location = useLocation();

  const [threads, setThreads] = useState<ThreadSummary[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Vertex — Admin';
  }, []);

  const loadThreads = useCallback(async () => {
    const d = await api<{ threads: ThreadSummary[] }>('/api/web/admin/support/threads');
    setThreads(d.threads);
    setLoaded(true);
  }, []);

  const loadMessages = useCallback(async (id: string) => {
    const d = await api<{ messages: ThreadMessage[] }>(`/api/web/admin/support/threads/${id}`);
    setMessages(d.messages);
  }, []);

  useEffect(() => {
    if (account?.isAdmin) void loadThreads().catch(() => setLoaded(true));
  }, [account?.isAdmin, loadThreads]);

  // Poll: keep the inbox fresh (new user messages light the unread dot up).
  useEffect(() => {
    if (!account?.isAdmin) return;
    const interval = setInterval(() => void loadThreads().catch(() => undefined), 15_000);
    return () => clearInterval(interval);
  }, [account?.isAdmin, loadThreads]);

  const openThread = (id: string) => {
    setOpenId(id);
    setReply('');
    void loadMessages(id).catch(() => undefined);
    // Opening marks it read for the admin side — refresh the list without it.
    void loadThreads().catch(() => undefined);
  };

  // Auto-scroll to newest message in the open thread.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [messages, reduced]);

  // Poll the open conversation too, so admin sees the user's follow-ups.
  useEffect(() => {
    if (!account?.isAdmin || !openId) return;
    const interval = setInterval(() => void loadMessages(openId).catch(() => undefined), 15_000);
    return () => clearInterval(interval);
  }, [account?.isAdmin, openId, loadMessages]);

  const sendReply = async (e?: FormEvent) => {
    e?.preventDefault();
    const text = reply.trim();
    if (!text || !openId || sending) return;
    setSending(true);
    setMessages((m) => [
      ...m,
      { id: `tmp-${Date.now()}`, author: 'admin', authorName: account?.username ?? 'Vertex', body: text, createdAt: Date.now() },
    ]);
    setReply('');
    try {
      await api(`/api/web/admin/support/threads/${openId}/reply`, { method: 'POST', body: { message: text } });
      await loadMessages(openId);
      await loadThreads();
      setSavedId(openId);
      setTimeout(() => setSavedId(null), 2500);
    } catch {
      /* message stays optimistic; next poll reconciles */
    } finally {
      setSending(false);
    }
  };

  const toggleStatus = async (id: string, current: 'open' | 'closed' | string) => {
    await api(`/api/web/admin/support/threads/${id}/status`, {
      method: 'POST',
      body: { status: current === 'open' ? 'closed' : 'open' },
    });
    void loadThreads();
  };

  const fmt = (ms: number) =>
    new Date(ms).toLocaleString(lang === 'es' ? 'es-ES' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

  if (loading) return <main className="min-h-screen" />;

  // Route guard: non-admins never see the inbox — they are bounced (logged
  // out → /login preserving the return path; logged in → back where they came).
  if (!account || !account.isAdmin) {
    const from = location.state?.from ?? '/';
    return <Navigate to={account ? from : '/login'} state={{ from: location.pathname }} replace />;
  }

  const openThreadData = threads.find((th) => th.id === openId) ?? null;

  return (
    <main className="relative min-h-screen">
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_PREMIUM }}
        >
          <span className="section-label block">{t.account.adminLabel}</span>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink-50 md:text-5xl">
            <LanguageTransition>{t.account.adminTitle}</LanguageTransition>
          </h1>
        </motion.div>

        {/* ── Thread list ── */}
        <div className="mt-12">
          {loaded && threads.length === 0 && (
            <p className="text-sm text-ink-500">
              <LanguageTransition>{t.account.adminEmpty}</LanguageTransition>
            </p>
          )}

          {threads.map((th, i) => (
            <motion.button
              key={th.id}
              type="button"
              onClick={() => openThread(th.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: Math.min(i * 0.05, 0.2), ease: EASE_PREMIUM }}
              className={`block w-full border-b border-white/[0.06] py-5 text-left transition-colors hover:bg-white/[0.02] ${
                th.id === openId ? 'bg-white/[0.03]' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                {/* unread dot */}
                {th.unread > 0 ? (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#57f287] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#57f287]" />
                  </span>
                ) : (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-ink-700" />
                )}
                <span className={`text-sm ${th.unread > 0 ? 'text-ink-50' : 'text-ink-200'}`}>{th.subject}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                    th.status === 'answered'
                      ? 'border-[#57f287]/40 bg-[#57f287]/10 text-[#57f287]'
                      : 'border-ink-50/15 bg-ink-50/[0.04] text-ink-400'
                  }`}
                >
                  {th.status === 'answered' ? t.account.statusAnswered : t.account.statusNew}
                </span>
                {th.unread > 0 && (
                  <span className="rounded-full bg-[#57f287] px-2 py-0.5 font-mono text-[10px] text-ink-950">
                    {th.unread}
                  </span>
                )}
                <span className="font-mono text-[11px] text-ink-600">{fmt(th.lastMessageAt)}</span>
              </div>

              <p className="mt-2 font-mono text-xs text-ink-500">
                {t.account.from} @{th.username}
                {th.category ? ` · ${th.category}` : ''}
              </p>
              {th.lastMessage && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-400">
                  <span className={th.lastMessage.author === 'admin' ? 'text-[#57f287]/80' : ''}>
                    {th.lastMessage.author === 'admin' ? '↳ ' : ''}
                  </span>
                  {th.lastMessage.body}
                </p>
              )}
            </motion.button>
          ))}
        </div>

        {/* ── Open thread conversation ── */}
        {openThreadData && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="mt-10 rounded-2xl border border-white/10 bg-ink-900/30 p-6"
          >
            <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
              <span className="font-display text-lg tracking-tight text-ink-50">{openThreadData.subject}</span>
              <span className="font-mono text-xs text-ink-500">@{openThreadData.username}</span>
              <button
                type="button"
                onClick={() => void toggleStatus(openThreadData.id, openThreadData.status)}
                className="ml-auto rounded-full border border-ink-50/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-400 transition-all hover:border-ink-50/25 hover:text-ink-100"
              >
                {openThreadData.status === 'open' ? t.account.closeThread : t.account.reopenThread}
              </button>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="rounded-full p-1.5 text-ink-500 transition-colors hover:bg-white/5 hover:text-ink-100"
                aria-label={t.chat.closeAria}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* conversation bubbles */}
            <div ref={scrollRef} className="chat-scroll mt-5 flex max-h-[400px] flex-col gap-3 overflow-y-auto pr-1">
              {messages.map((m) =>
                m.author === 'user' ? (
                  <motion.div
                    key={m.id}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: BUBBLE_EASE }}
                    className="flex justify-end"
                  >
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm leading-relaxed text-ink-100">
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
                        <RobotMascot size={64} />
                      </span>
                    </span>
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm border border-[#57f287]/25 bg-[#57f287]/15 px-4 py-2.5 text-sm leading-relaxed text-ink-50">
                      {m.body}
                    </div>
                  </motion.div>
                ),
              )}
            </div>

            {/* inline reply */}
            <form onSubmit={sendReply} className="mt-5">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-4 pr-1 transition-colors focus-within:border-[#57f287]/50 focus-within:ring-1 focus-within:ring-[#57f287]/30">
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
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#57f287] text-ink-950 transition-opacity disabled:opacity-30"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
              {savedId === openThreadData.id && (
                <p className="mt-2 font-mono text-[11px] text-ink-400">{t.account.replySaved}</p>
              )}
            </form>
          </motion.div>
        )}
      </div>
    </main>
  );
}
