import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '@/lib/api';
import { useI18n } from '@/i18n';

export default function PasswordHelpPage() {
  const [params] = useSearchParams(); const token = params.get('token'); const { lang } = useI18n(); const es = lang === 'es';
  const [email, setEmail] = useState(''); const [username, setUsername] = useState(''); const [recoveryCode, setRecoveryCode] = useState('');
  const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState(''); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      if (token) {
        if (password.length < 12 || password !== confirm) throw new Error(es ? 'Usa 12 caracteres y repite la misma contraseña.' : 'Use 12 characters and confirm the same password.');
        await api('/api/auth/password/reset', { method: 'POST', body: { token, password }, authenticated: false });
        setMessage(es ? 'Contraseña actualizada. Ya puedes iniciar sesión.' : 'Password updated. You can sign in now.');
      } else if (recoveryCode) {
        if (password.length < 12 || password !== confirm) throw new Error(es ? 'Usa 12 caracteres y repite la misma contraseña.' : 'Use 12 characters and confirm the same password.');
        await api('/api/auth/recovery-code/reset', { method: 'POST', body: { username, recoveryCode, password }, authenticated: false });
        setMessage(es ? 'Contraseña actualizada. El código de recuperación ya se utilizó y no volverá a funcionar.' : 'Password updated. The recovery code was used and will no longer work.');
      } else {
        await api('/api/auth/password/forgot', { method: 'POST', body: { email }, authenticated: false });
        setMessage(es ? 'La recuperación por correo todavía no está disponible. Si guardaste tu código, úsalo aquí.' : 'Email recovery is not available yet. If you saved your recovery code, use it here.');
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : (es ? 'No se pudo completar la solicitud.' : 'The request could not be completed.')); }
    finally { setBusy(false); }
  }
  const input = 'w-full rounded-xl border border-white/10 bg-white/[.035] px-4 py-3.5 text-sm text-white placeholder:text-[#85818d] outline-none focus:border-[#f2a28b]/55';
  return <main className="grid min-h-screen place-items-center px-5 py-20 text-[#edf1e9]"><section className="w-full max-w-lg border-t border-[#f2a28b]/45 pt-6"><Link to="/" className="font-display text-sm tracking-[.15em]">VERTEX<span className="text-[#f2a28b]">/</span></Link><p className="mt-12 font-mono text-[10px] uppercase tracking-[.2em] text-[#f2a28b]">ACCOUNT / SECURITY</p><h1 className="mt-4 font-display text-4xl">{token ? (es ? 'Nueva contraseña' : 'Set a new password') : (es ? 'Recuperar acceso' : 'Recover account')}</h1><p className="mt-4 max-w-md text-sm leading-7 text-[#c6c1ce]">{token ? (es ? 'El enlace de un solo uso vence tras 30 minutos.' : 'This single-use link expires after 30 minutes.') : (es ? 'La recuperación por correo aún no está disponible mientras preparamos el dominio oficial. Puedes restablecer la contraseña con tu código de recuperación de un solo uso.' : 'Email recovery is not available while we prepare the official domain. You can reset your password with your one-time recovery code.')}</p><form onSubmit={submit} className="mt-7 space-y-3">{token ? <><input type="password" required minLength={12} maxLength={200} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder={es ? 'Contraseña nueva' : 'New password'} className={input}/><input type="password" required minLength={12} maxLength={200} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder={es ? 'Repite la contraseña' : 'Confirm password'} className={input}/></> : recoveryCode ? <><input required minLength={3} maxLength={32} autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} placeholder={es ? 'Tu nick' : 'Your username'} className={input}/><input required maxLength={128} autoComplete="off" value={recoveryCode} onChange={e => setRecoveryCode(e.target.value)} placeholder={es ? 'Código de recuperación' : 'Recovery code'} className={input}/><input type="password" required minLength={12} maxLength={200} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder={es ? 'Contraseña nueva (12 caracteres)' : 'New password (12 characters)'} className={input}/><input type="password" required minLength={12} maxLength={200} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder={es ? 'Repite la contraseña' : 'Confirm password'} className={input}/></> : <><input type="email" required maxLength={254} autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={es ? 'Correo de la cuenta' : 'Account email'} className={input}/><button type="button" onClick={() => setRecoveryCode(' ')} className="text-xs text-[#ffc2ad] underline underline-offset-4">{es ? 'Tengo un código de recuperación' : 'I have a recovery code'}</button></>}<button disabled={busy} className="w-full rounded-full bg-[#f2a28b] px-5 py-3.5 text-xs font-semibold text-[#17150f] disabled:opacity-50">{busy ? '…' : token || recoveryCode.trim() ? (es ? 'Actualizar contraseña' : 'Update password') : (es ? 'Comprobar recuperación por correo' : 'Check email recovery')}</button>{message && <p role="status" className="pt-2 text-sm text-[#ffc2ad]">{message}</p>}</form><Link to="/login" className="mt-7 inline-block text-xs text-[#c6c1ce]">← {es ? 'Volver a iniciar sesión' : 'Back to sign in'}</Link></section></main>;
}
