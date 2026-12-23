import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '@/lib/api';
import { useI18n } from '@/i18n';

export default function VerifyEmailPage() {
  const [params] = useSearchParams(); const { lang } = useI18n(); const es = lang === 'es';
  const token = params.get('token') ?? ''; const email = params.get('email') ?? '';
  const [status, setStatus] = useState<'loading' | 'sent' | 'verified' | 'error'>('loading');
  useEffect(() => {
    if (token) void api('/api/auth/email/verify', { method: 'POST', body: { token }, authenticated: false }).then(() => setStatus('verified')).catch(() => setStatus('error'));
    else if (email) setStatus('sent'); else setStatus('error');
  }, [token, email]);
  async function resend() { setStatus('loading'); try { await api('/api/auth/email/resend', { method: 'POST', body: { email }, authenticated: false }); setStatus('sent'); } catch { setStatus('error'); } }
  return <main className="grid min-h-screen place-items-center px-5 py-20 text-[#edf1e9]"><section className="w-full max-w-lg border-t border-[#f2a28b]/45 pt-6"><Link to="/" className="font-display text-sm tracking-[.15em]">VERTEX<span className="text-[#f2a28b]">/</span></Link><p className="mt-12 font-mono text-[10px] uppercase tracking-[.2em] text-[#f2a28b]">IDENTITY / EMAIL</p><h1 className="mt-4 font-display text-4xl">{status === 'verified' ? (es ? 'Correo confirmado' : 'Email verified') : (es ? 'Confirma tu correo' : 'Verify your email')}</h1><p role="status" className="mt-4 max-w-md text-sm leading-7 text-[#b8c0b3]">{status === 'loading' ? (es ? 'Comprobando el enlace…' : 'Checking your link…') : status === 'verified' ? (es ? 'La cuenta ya está vinculada al correo. Ya puedes iniciar sesión con tu nickname.' : 'Your email is linked to the account. You can now sign in with your username.') : status === 'sent' ? (es ? `Si ${email} pertenece a una cuenta pendiente, enviaremos un nuevo enlace.` : `If ${email} belongs to a pending account, a new link will be sent.`) : (es ? 'El enlace no es válido, caducó o el correo no está configurado todavía.' : 'The link is invalid, expired, or email delivery is not configured yet.')}</p>{status === 'sent' && <button onClick={() => void resend()} className="mt-7 rounded-full border border-white/15 px-5 py-3 text-xs hover:border-[#f2a28b]/40">{es ? 'Reenviar enlace' : 'Resend link'}</button>}<div className="mt-9 flex gap-5 text-xs"><Link to="/login" className="text-[#f2a28b]">{es ? 'Iniciar sesión' : 'Sign in'} ↗</Link><Link to="/support" className="text-[#aeb6a9]">{es ? 'Ayuda' : 'Support'}</Link></div></section></main>;
}
