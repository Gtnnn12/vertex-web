import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n, LanguageTransition } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { api, ApiError } from '@/lib/api';
import { EASE_PREMIUM } from '@/lib/motion';
import { AuthShell } from '@/components/layout/AuthShell';
import { VertexMascot, type MascotMood } from '@/components/system/VertexMascot';

type Availability = 'idle' | 'checking' | 'available' | 'taken' | 'invalid' | 'closed' | 'network';
type CheckResult = { available: boolean; reason?: string };

async function findAvailableAlternatives(base: string): Promise<string[]> {
  const stem = base.slice(0, 27);
  const options = [`${stem}_v`, `${stem}_01`].filter((name) => name !== base && name.length >= 3);
  const checked = await Promise.all(options.map(async (name) => {
    try { const result = await api<CheckResult>(`/api/auth/check-username?username=${encodeURIComponent(name)}`); return result.available ? name : null; }
    catch { return null; }
  }));
  return checked.filter((name): name is string => name !== null);
}

export default function RegisterPage() {
  const { t, lang } = useI18n();
  const { account, loading, refresh } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [emaillessEnabled, setEmaillessEnabled] = useState(false);
  const [continueWithoutEmail, setContinueWithoutEmail] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState('');
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [turnstileRequired, setTurnstileRequired] = useState(false);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileHost = useRef<HTMLDivElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [availability, setAvailability] = useState<Availability>('idle');
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [welcome, setWelcome] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const normalized = useMemo(() => username.trim().toLowerCase(), [username]);
  const passwordOk = password.length >= (continueWithoutEmail ? 12 : 8);

  useEffect(() => { document.title = lang === 'es' ? 'Vertex — Reserva tu nick' : 'Vertex — Claim your username'; document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { let active = true; void api<{ emaillessRegistration?: boolean; registrationOpen?: boolean; turnstileRequired?: boolean; turnstileSiteKey?: string }>('/api/instance/info').then((result) => { if (active) { const enabled = result.emaillessRegistration === true; setEmaillessEnabled(enabled); setContinueWithoutEmail(enabled); setRegistrationOpen(result.registrationOpen === true); setTurnstileRequired(result.turnstileRequired === true); setTurnstileSiteKey(result.turnstileSiteKey ?? ''); } }).catch(() => { if (active) setEmaillessEnabled(false); }); return () => { active = false; }; }, []);
  useEffect(() => {
    if (!registrationOpen || !turnstileRequired || !turnstileSiteKey || !turnstileHost.current) return;
    type TurnstileApi = { render: (node: HTMLElement, options: Record<string, unknown>) => string; remove: (id: string) => void };
    const w = window as Window & { turnstile?: TurnstileApi };
    let widgetId: string | undefined;
    const render = () => {
      if (!w.turnstile || !turnstileHost.current || widgetId) return;
      widgetId = w.turnstile.render(turnstileHost.current, { sitekey: turnstileSiteKey, action: 'vertex-register', callback: (token: string) => setTurnstileToken(token), 'expired-callback': () => setTurnstileToken(''), 'error-callback': () => setTurnstileToken('') });
    };
    if (!w.turnstile) {
      let script = document.querySelector<HTMLScriptElement>('script[data-vertex-turnstile]');
      if (!script) { script = document.createElement('script'); script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; script.async = true; script.defer = true; script.dataset.vertexTurnstile = 'true'; document.head.appendChild(script); }
      script.addEventListener('load', render);
    } else render();
    return () => { if (widgetId && w.turnstile) w.turnstile.remove(widgetId); };
  }, [registrationOpen, turnstileRequired, turnstileSiteKey]);
  useEffect(() => { if (!welcome && !busy && !loading && account) void navigate('/account', { replace: true }); }, [account, busy, loading, navigate, welcome]);
  useEffect(() => {
    setAlternatives([]);
    if (!normalized) { setAvailability('idle'); return; }
    if (normalized.length < 3 || normalized.length > 32 || !/^[a-z0-9_]+$/.test(normalized)) { setAvailability('invalid'); return; }
    const controller = new AbortController();
    setAvailability('checking');
    const timer = window.setTimeout(async () => {
      try {
        const result = await api<CheckResult>(`/api/auth/check-username?username=${encodeURIComponent(normalized)}`, { signal: controller.signal });
        setAvailability(result.available ? 'available' : (result.reason?.includes('closed') ? 'closed' : 'taken'));
        if (!result.available && !result.reason?.includes('closed')) {
          const names = await findAvailableAlternatives(normalized);
          if (!controller.signal.aborted) setAlternatives(names);
        }
      } catch (e) { if (!controller.signal.aborted) setAvailability(e instanceof ApiError && e.status === 403 ? 'closed' : 'network'); }
    }, 420);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [normalized]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setAlternatives([]); setBusy(true);
    try {
      const result = await api<{ sessionCreated?: boolean; recoveryCode?: string }>('/api/auth/register', {
        method: 'POST',
        body: { username: normalized, password, termsAccepted: legalAccepted, ...(continueWithoutEmail ? { ...(turnstileToken ? { turnstileToken } : {}) } : { email: email.trim() }) },
        webSession: true,
      });
      if (continueWithoutEmail) {
        if (!result.sessionCreated || !result.recoveryCode) throw new ApiError(lang === 'es' ? 'El servidor no confirmó la reserva ni entregó el código de recuperación.' : 'The server did not confirm the reservation and recovery code.', 503);
        if (result.recoveryCode) setRecoveryCode(result.recoveryCode);
        await refresh();
        setSessionReady(true);
        setWelcome(true);
      } else {
        void navigate(`/verify-email?email=${encodeURIComponent(email.trim())}`, { replace: true });
      }
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) { setAvailability('taken'); setError(t.registration.conflict); setAlternatives(await findAvailableAlternatives(normalized)); }
      else if (e instanceof ApiError && e.status === 403) { setAvailability('closed'); setError(t.registration.closed); }
      else if (e instanceof ApiError) setError(e.message);
      else setError(t.registration.network);
    } finally { setBusy(false); }
  };

  const statusText = availability === 'checking' ? t.registration.checking : availability === 'available' ? t.registration.available : availability === 'taken' ? t.registration.unavailable : availability === 'invalid' ? t.registration.invalid : availability === 'closed' ? t.registration.closed : availability === 'network' ? t.registration.network : '';
  const mood: MascotMood = welcome ? 'success' : busy ? 'checking' : availability === 'taken' || availability === 'invalid' ? 'error' : availability === 'checking' ? 'thinking' : 'idle';
  const invalidState = availability === 'taken' || availability === 'invalid' || availability === 'closed' || availability === 'network';
  const inputCls = 'w-full rounded-xl border border-white/[.12] bg-[#080a08]/80 px-4 py-3.5 text-sm text-[#f0f3ec] placeholder:text-[#777e74] outline-none transition focus:border-[#f2a28b]/65 focus:bg-white/[.035]';

  return <AuthShell><main className="w-full max-w-[1040px]">
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: EASE_PREMIUM }} className="vertex-auth-card relative grid w-full overflow-hidden rounded-[26px] border border-white/[.11] bg-[#111411]/95 shadow-[0_35px_110px_rgba(0,0,0,.4)] sm:rounded-[32px] lg:grid-cols-[.8fr_1.2fr]">
      <aside className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden border-b border-white/[.08] bg-[radial-gradient(ellipse_at_50%_46%,rgba(242,162,139,.095),transparent_58%),linear-gradient(145deg,#141914,#090b09_75%)] px-5 py-5 text-center lg:min-h-[640px] lg:border-b-0 lg:border-r lg:px-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:34px_34px] [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_80%,transparent)]" />
        <div className="relative z-[1] -mt-5"><VertexMascot size={256} mood={mood} greet /></div>
        <div className="relative z-[1] -mt-4 max-w-[290px] pb-1 lg:max-w-[300px] lg:pb-0">
          <span className="vertex-kicker block">{t.registration.label}</span>
          <p className="mt-2 font-display text-xl leading-tight tracking-[-.04em] text-[#eef1e8] lg:text-2xl">{lang === 'es' ? 'Un nombre propio. Un lugar en Vertex.' : 'A name of your own. A place in Vertex.'}</p>
          <span className="mt-3 hidden items-center justify-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-[#aeb5a8] lg:inline-flex"><i className="h-1.5 w-1.5 rounded-full bg-[#f2a28b] shadow-[0_0_12px_#f2a28b]" />{lang === 'es' ? 'Identidad Vertex' : 'Vertex identity'}</span>
        </div>
      </aside>
      <div className="px-6 py-7 sm:px-9 sm:py-9 lg:px-11 lg:py-11">
      <div className="mb-5 flex items-center gap-3 border-b border-white/[.08] pb-5"><div><span className="vertex-kicker block">{t.registration.label}</span><p className="mt-1 text-xs text-[#b3b9ae]">{lang === 'es' ? 'Una identidad que te acompaña.' : 'One identity that stays yours.'}</p></div></div>
      <h1 className="mt-1 font-display text-4xl leading-[.95] tracking-[-.06em] text-[#f1f3ed] sm:text-5xl"><LanguageTransition>{t.registration.title}</LanguageTransition></h1>
      <p className="mt-4 text-sm leading-6 text-[#b9c0b5]"><LanguageTransition>{t.registration.subtitle}</LanguageTransition></p>
      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        <label className="block text-xs font-medium text-[#d3d7ce]">{t.registration.username}<input aria-describedby="username-status" aria-invalid={invalidState} className={`${inputCls} mt-2 ${availability === 'available' ? 'border-[#f2a28b]/50' : invalidState ? 'border-[#e98d7d]/65' : ''}`} name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} minLength={3} maxLength={32} required value={username} onChange={e => setUsername(e.target.value)} placeholder={lang === 'es' ? 'Tu nick' : 'Your username'} /></label>
        {!continueWithoutEmail && <label className="block text-xs font-medium text-[#d3d7ce]">{lang === 'es' ? 'Correo electrónico' : 'Email address'}<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className={`${inputCls} mt-2`} placeholder="you@example.com" /></label>}
        {emaillessEnabled && continueWithoutEmail && <div className="rounded-xl border border-[#f2a28b]/20 bg-[#f2a28b]/[.045] p-3 text-xs leading-5 text-[#d0c9d0]">{lang === 'es' ? 'La verificación y recuperación por correo aún no están disponibles. Guarda el código de recuperación que aparecerá al completar la reserva.' : 'Email verification and recovery are not available yet. Save the recovery code shown after your reservation is completed.'}</div>}
        {emaillessEnabled && registrationOpen && turnstileRequired && <div className="space-y-2"><div ref={turnstileHost} className="min-h-[65px]"/>{!turnstileSiteKey && <p className="text-xs text-[#ffc2ad]">{lang === 'es' ? 'La protección del registro aún no está configurada. Las reservas permanecen cerradas hasta activarla.' : 'Registration protection is not configured yet. Reservations remain unavailable until it is enabled.'}</p>}</div>}
        <AnimatePresence mode="wait"><motion.div key={availability} id="username-status" aria-live="polite" className={`min-h-5 text-xs ${availability === 'available' ? 'text-[#f2a28b]' : invalidState ? 'text-[#f0a08f]' : 'text-[#a5ada0]'}`} initial={invalidState ? { opacity: 0, x: 0 } : { opacity: 0 }} animate={invalidState ? { opacity: 1, x: [0, -3, 3, -2, 0] } : { opacity: 1 }} transition={{ duration: .28 }}>{statusText}</motion.div></AnimatePresence>
        <AnimatePresence initial={false}>{alternatives.length > 0 && <motion.div initial={{ opacity: 0, height: 0, y: -5 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0 }} className="-mt-1 overflow-hidden"><p className="mb-2 text-[11px] text-[#c2c8bc]">{t.registration.alternatives}</p><div className="flex flex-wrap gap-2">{alternatives.map((name, index) => <motion.button key={name} type="button" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} className="group inline-flex items-center gap-2 rounded-xl border border-[#f2a28b]/25 bg-[#f2a28b]/[.055] px-3 py-2 font-mono text-[11px] text-[#e3f7ca] transition-colors hover:border-[#f2a28b]/60 hover:bg-[#f2a28b]/[.11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2a28b]" onClick={() => setUsername(name)}><span>@{name}</span><span className="text-[#f2a28b]">✓</span></motion.button>)}</div></motion.div>}</AnimatePresence>
        <div><label className="block text-xs font-medium text-[#d3d7ce]" htmlFor="vertex-password">{t.registration.password}</label><div className="relative mt-2"><input id="vertex-password" className={`${inputCls} pr-24`} type={showPassword ? 'text' : 'password'} name="new-password" autoComplete="new-password" minLength={continueWithoutEmail ? 12 : 8} required value={password} onChange={e => setPassword(e.target.value)} /><button type="button" className="password-reveal absolute inset-y-0 right-3 my-auto inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] font-medium text-[#f2a28b] transition hover:bg-white/[.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2a28b]" aria-label={showPassword ? (lang === 'es' ? 'Ocultar contraseña' : 'Hide password') : (lang === 'es' ? 'Mostrar contraseña' : 'Show password')} onClick={() => setShowPassword((value) => !value)}><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="M2 10s2.7-5 8-5 8 5 8 5-2.7 5-8 5-8-5-8-5Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5"/></svg>{showPassword ? t.registration.hidePassword : t.registration.showPassword}</button></div><div className="mt-2 flex items-center gap-2"><div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"><span className={`block h-full rounded-full transition-[width,background-color] ${passwordOk ? 'w-full bg-[#f2a28b]' : password.length > 0 ? 'w-1/2 bg-[#d6b66f]' : 'w-0 bg-transparent'}`} /></div><p className={`text-[11px] ${passwordOk ? 'text-[#f2a28b]' : 'text-[#a5ada0]'}`}>{passwordOk ? t.registration.passwordStrong : continueWithoutEmail ? (lang === 'es' ? 'Mínimo 12 caracteres' : 'At least 12 characters') : t.registration.passwordHint}</p></div></div>
        {error && <p role="alert" className="text-sm text-[#f0a08f]">{error}</p>}
        <label className="flex items-start gap-2 text-[11px] leading-5 text-[#bdb7c2]"><input type="checkbox" required checked={legalAccepted} onChange={(event) => setLegalAccepted(event.target.checked)} className="mt-1 accent-[#f2a28b]"/><span>{lang === 'es' ? 'He leído y acepto los' : 'I have read and agree to the'} <Link to="/terms" target="_blank" className="text-[#ffc2ad] underline underline-offset-2">{lang === 'es' ? 'Términos de uso' : 'Terms'}</Link> {lang === 'es' ? 'y la' : 'and the'} <Link to="/privacy" target="_blank" className="text-[#ffc2ad] underline underline-offset-2">{lang === 'es' ? 'Política de privacidad' : 'Privacy policy'}</Link>.</span></label>
        <button type="submit" disabled={busy || !legalAccepted || availability !== 'available' || !passwordOk || (!continueWithoutEmail && !email.includes('@')) || (continueWithoutEmail && registrationOpen && turnstileRequired && (!turnstileSiteKey || !turnstileToken))} className="vertex-auth-submit mt-2 h-12 w-full rounded-full bg-[#f2a28b] px-5 font-mono text-[11px] font-semibold uppercase tracking-[.09em] text-[#171b12] transition hover:bg-[#ffb9a2] disabled:cursor-not-allowed disabled:opacity-40">{busy ? t.registration.checking : (lang === 'es' ? 'Reservar mi nombre' : 'Reserve my username')}</button>
      </form>
      <p className="mt-6 border-t border-white/[.08] pt-5 text-center text-sm text-[#aab0a6]">{t.registration.existing} <Link className="ml-1 font-medium text-[#eff2ea] underline decoration-white/25 underline-offset-4 hover:decoration-[#f2a28b]" to="/login">{t.account.signIn}</Link></p>
      </div>
    </motion.section>
    <AnimatePresence>{welcome && <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-[#030503]/90 px-5 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="welcome-title"><motion.div initial={{ opacity: 0, y: 24, scale: .94, rotateX: 3 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} transition={{ duration: .72, ease: EASE_PREMIUM }} className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-[#f2a28b]/20 bg-[#111611] px-7 pb-7 pt-3 text-center shadow-[0_30px_120px_rgba(0,0,0,.65)]"><div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2a28b]/70 to-transparent"/><motion.div initial={{ scale: .72, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .12, duration: .7, ease: EASE_PREMIUM }} className="mx-auto h-52 w-52"><VertexMascot size={208} mood="success" celebrate held="chat" /></motion.div><p className="vertex-kicker">VERTEX / {lang === 'es' ? 'BIENVENIDA' : 'WELCOME'}</p><h2 id="welcome-title" className="mt-3 font-display text-3xl tracking-tight text-white">{t.registration.welcomeTitle.replace('{username}', normalized)}</h2><p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#b9c0b5]">{t.registration.welcomeBody}</p>{recoveryCode && <div className="mt-5 rounded-2xl border border-[#f2a28b]/25 bg-black/25 p-4 text-left"><p className="font-mono text-[10px] uppercase tracking-wider text-[#ffc2ad]">{lang === 'es' ? 'Código de recuperación · guárdalo ahora' : 'Recovery code · save it now'}</p><code className="mt-2 block break-all text-sm text-white">{recoveryCode}</code><button type="button" onClick={() => void navigator.clipboard.writeText(recoveryCode)} className="mt-3 rounded-full border border-white/15 px-3 py-2 text-xs text-white">{lang === 'es' ? 'Copiar código' : 'Copy code'}</button><p className="mt-2 text-[11px] leading-5 text-[#b9c0b5]">{lang === 'es' ? 'Se muestra una vez. Si lo pierdes y no vinculaste un correo, el acceso no se podrá recuperar.' : 'Shown once. If you lose it and have not linked email, account access cannot be recovered.'}</p></div>}<button type="button" onClick={() => { if (sessionReady) void navigate('/account', { replace: true }); else void navigate('/login', { replace: true }); }} className="mt-7 h-12 w-full rounded-full bg-[#f2a28b] px-5 text-sm font-semibold text-[#171b12] hover:bg-[#ffb9a2]">{sessionReady ? t.registration.continueToAccount : t.account.signIn} ↗</button></motion.div></motion.div>}</AnimatePresence>
  </main></AuthShell>;
}
