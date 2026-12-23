import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';
import { SeasonalLights, useSeasonalTheme } from '@/components/system/SeasonalTheme';

export function VertexMark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={className}><path d="M16 2.75 28.5 9.8v12.4L16 29.25 3.5 22.2V9.8L16 2.75Z" fill="currentColor"/><path d="m8.1 8.6 7.9 14.5 7.9-14.5" stroke="#201e2b" strokeWidth="3.15" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function Nav() {
  const { t, lang } = useI18n(); const { account, unreadResponses } = useAuth(); const [open, setOpen] = useState(false);
  const { enabled: christmas } = useSeasonalTheme();
  const es = lang === 'es';
  const destinations = [
    { label: es ? 'La app' : 'The app', href: '/#app' },
    { label: es ? 'Novedades' : 'Updates', href: '/news' },
    { label: es ? 'Escucha' : 'Listen', href: '/suggestions' },
    { label: 'Netrex', href: '/netrex' },
  ];
  const close = () => setOpen(false);
  return <header className="vertex-nav world-nav">
    {christmas && <SeasonalLights />}
    <div className="world-nav-inner">
      <Link to="/" aria-label="Vertex — inicio" className="world-wordmark"><span className="world-mark"><VertexMark className="h-7 w-7"/></span><b>vertex</b></Link>
      <nav className="world-nav-links" aria-label={es ? 'Navegación principal' : 'Main navigation'}>{destinations.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}<Link to="/support" className="world-support-link">{t.account.supportLabel}{unreadResponses > 0 && <span className="world-unread">{unreadResponses}</span>}</Link></nav>
      <div className="world-nav-actions"><span className="world-language"><LanguageSwitcher/></span>{!account && <Link className="world-signin" to="/login">{es ? 'Entrar' : 'Sign in'}</Link>}<Link className="world-nav-cta" to={account ? '/account' : '/register'}>{account ? `@${account.username}` : (es ? 'Reservar nombre' : 'Reserve your name')} <span>↗</span></Link><button className="world-menu-button" type="button" aria-label={open ? (es ? 'Cerrar menú' : 'Close menu') : (es ? 'Abrir menú' : 'Open menu')} aria-expanded={open} onClick={() => setOpen(v=>!v)}><span>{open ? '×' : '＋'}</span></button></div>
    </div>
    {open && <nav className="world-mobile-menu" aria-label={es ? 'Navegación móvil' : 'Mobile navigation'}>{destinations.map((item,i)=><Link onClick={close} key={item.href} to={item.href}><small>0{i+1}</small>{item.label}<span>↗</span></Link>)}<Link onClick={close} to="/support"><small>05</small>{t.account.supportLabel}<span>{unreadResponses > 0 ? unreadResponses : '↗'}</span></Link><div><LanguageSwitcher/>{!account && <Link to="/login" onClick={close}>{es?'Iniciar sesión':'Sign in'}</Link>}</div></nav>}
  </header>;
}
