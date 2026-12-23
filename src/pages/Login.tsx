import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { AuthShell } from '@/components/layout/AuthShell';
import { EASE_PREMIUM } from '@/lib/motion';

export default function LoginPage() {
  const { t } = useI18n();
  const { login, account, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { document.title = 'Vertex — Sign in'; }, []);
  useEffect(() => { if (!loading && account) void navigate('/account', { replace: true }); }, [account, loading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setError(false);
    try { await login(username, password); navigate('/account', { replace: true }); }
    catch { setError(true); }
    finally { setBusy(false); }
  };

  const inputCls = 'w-full rounded-xl border border-white/[.1] bg-[#080a08]/80 px-4 py-3.5 text-sm text-[#f0f3ec] placeholder:text-[#777e74] outline-none transition focus:border-[#f2a28b]/55 focus:bg-white/[.035]';
  return <AuthShell><main className="w-full max-w-[460px]">
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: EASE_PREMIUM }} className="rounded-[26px] border border-white/[.1] bg-[#111411]/90 p-6 shadow-[0_35px_110px_rgba(0,0,0,.4)] sm:rounded-[32px] sm:p-9">
      <span className="vertex-kicker block">{t.account.loginLabel}</span>
      <h1 className="mt-4 font-display text-4xl leading-[.95] tracking-[-.06em] text-[#f1f3ed] sm:text-5xl"><LanguageTransition>{t.account.loginTitle}</LanguageTransition></h1>
      <p className="mt-4 text-sm leading-6 text-[#aab0a6]"><LanguageTransition>{t.account.loginSubtitle}</LanguageTransition></p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block text-xs font-medium text-[#d3d7ce]">{t.account.username}<input type="text" required autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} className={`${inputCls} mt-2`} /></label>
        <label className="block text-xs font-medium text-[#d3d7ce]">{t.account.password}<input type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} className={`${inputCls} mt-2`} /></label>
        {error && <p role="alert" className="text-sm text-rose-300"><LanguageTransition>{t.account.loginError}</LanguageTransition></p>}
        <button type="submit" disabled={busy} className="vertex-auth-submit mt-2 h-12 w-full rounded-full bg-[#f2a28b] px-5 font-mono text-[11px] font-semibold uppercase tracking-[.09em] text-[#171b12] transition hover:bg-[#ffb9a2] disabled:cursor-not-allowed disabled:opacity-50">{busy ? t.account.signingIn : t.account.signIn}<span className="float-right text-base">↗</span></button>
      </form>
      <p className="mt-6 border-t border-white/[.08] pt-5 text-sm text-[#aeb5a8]">{t.registration.needAccount} <Link className="ml-1 font-medium text-[#eff2ea] underline decoration-white/25 underline-offset-4 hover:decoration-[#f2a28b]" to="/register">{t.registration.submit}</Link></p>
      <Link to="/password-help" className="mt-4 inline-block text-xs text-[#f2a28b] underline-offset-4 hover:underline">{document.documentElement.lang === 'es' ? '¿Olvidaste tu contraseña?' : 'Forgot your password?'}</Link>
    </motion.section>
  </main></AuthShell>;
}
