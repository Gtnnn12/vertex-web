import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { EASE_PREMIUM } from '@/lib/motion';

export default function LoginPage() {
  const { t } = useI18n();
  const { login, account, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = 'Vertex — Sign in';
  }, []);

  useEffect(() => {
    if (!loading && account) void navigate('/account', { replace: true });
  }, [account, loading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(false);
    try {
      await login(username, password);
      navigate('/account', { replace: true });
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    'w-full rounded-lg border border-ink-50/10 bg-ink-950 px-4 py-3 text-sm text-ink-50 placeholder:text-ink-600 outline-none transition-colors focus:border-ink-50/25';

  return (
    <main className="relative flex min-h-screen items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_PREMIUM }}
        className="w-full max-w-sm"
      >
        <Link
          to="/"
          className="font-display text-lg tracking-tight text-ink-50 transition-colors hover:text-white"
        >
          VERTEX
        </Link>

        <span className="section-label mt-10 block">{t.account.loginLabel}</span>
        <h1 className="mt-4 font-display text-3xl leading-tight tracking-tight text-ink-50 md:text-4xl">
          <LanguageTransition>{t.account.loginTitle}</LanguageTransition>
        </h1>
        <p className="mt-3 text-sm text-ink-400">
          <LanguageTransition>{t.account.loginSubtitle}</LanguageTransition>
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-3">
          <input
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={t.account.username}
            className={inputCls}
          />
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.account.password}
            className={inputCls}
          />

          {error && (
            <p className="text-sm text-zinc-300">
              <LanguageTransition>{t.account.loginError}</LanguageTransition>
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="h-11 w-full rounded-full bg-ink-0 font-mono text-sm uppercase tracking-[0.06em] text-ink-950 transition-all hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? t.account.signingIn : t.account.signIn}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
