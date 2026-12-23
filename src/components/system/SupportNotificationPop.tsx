import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { api } from '@/lib/api';
import { VertexMascot } from '@/components/system/VertexMascot';

/**
 * SupportNotificationPop — when the logged-in user has unread support
 * messages, a support character appears bottom-right from ANY page (home included):
 * it hops once + waves, next to a bubble ("New support message") and a
 * "View conversation" button. Clicking navigates to /support (which opens the
 * thread and marks it read) and also posts seen-all as a safety net.
 *
 * The popup shows at most once per unread batch per session (sessionStorage
 * gate in AuthProvider) so it never nags for the same message twice.
 */
export function SupportNotificationPop() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const { account, shouldShowPopup, markPopupShown, refreshUnread } = useAuth();

  const visible = Boolean(account) && shouldShowPopup;

  const openConversation = async () => {
    markPopupShown();
    try {
      await api('/api/web/support/seen-all', { method: 'POST' });
    } catch {
      /* navigation still proceeds; /support marks read on open */
    }
    void refreshUnread();
    navigate('/support');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="support-pop"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9, transition: { duration: 0.18 } }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 right-6 z-40 flex items-end gap-3"
        >
          <div
            role="button"
            tabIndex={0}
            onClick={() => void openConversation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') void openConversation();
            }}
            className="group relative cursor-pointer rounded-2xl border border-white/10 bg-[#0a0a0a]/95 p-4 pr-10 text-left shadow-2xl backdrop-blur transition-colors hover:border-white/20"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f2a28b]">
              Vertex · {t.account.supportLabel}
            </span>
            <p className="mt-1 text-sm text-ink-100">
              <LanguageTransition>{t.account.popupMessage}</LanguageTransition>
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-300 transition-colors group-hover:text-ink-50">
              {t.account.popupCta}
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>

            {/* close */}
            <button
              type="button"
              aria-label={t.chat.closeAria}
              onClick={(e) => {
                e.stopPropagation();
                markPopupShown();
              }}
              className="absolute right-2 top-2 rounded-full p-1 text-ink-500 transition-colors hover:bg-white/5 hover:text-ink-100"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* support character: one hop + arm wave on entry (fade only if reduced) */}
          <motion.button
            type="button"
            aria-label={t.account.popupCta}
            onClick={() => void openConversation()}
            className="shrink-0"
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={reduced ? undefined : { duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          >
            <span className="block rounded-full border border-white/10 bg-ink-950 p-1 shadow-xl">
              <span className="block overflow-hidden rounded-full">
                <span className="block scale-[0.62] origin-center">
                  <VertexMascot size={96} greet={!reduced} />
                </span>
              </span>
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
