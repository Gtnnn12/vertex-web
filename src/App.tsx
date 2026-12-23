import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { SmoothScroll } from '@/components/system/SmoothScroll';
import { ChatWidget } from '@/components/system/ChatWidget';
import { SupportNotificationPop } from '@/components/system/SupportNotificationPop';
import { CommunityNotifications } from '@/components/system/CommunityNotifications';
import { AuthProvider } from '@/lib/auth';
import { HomePage } from '@/pages/Home';
import { useI18n } from '@/i18n';

function RouteMetadata() {
  const { pathname } = useLocation();
  const { lang, t } = useI18n();
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': `Vertex — ${t.landing.title.replace(/\s+/g, ' ')}`,
      '/register': lang === 'es' ? 'Vertex — Reserva tu nombre' : 'Vertex — Reserve your name',
      '/login': lang === 'es' ? 'Vertex — Iniciar sesión' : 'Vertex — Sign in',
      '/account': lang === 'es' ? 'Vertex — Tu cuenta' : 'Vertex — Your account',
      '/support': lang === 'es' ? 'Vertex — Soporte' : 'Vertex — Support',
      '/netrex': 'Netrex — Vertex',
      '/admin': 'Vertex — Admin',
      '/updates': lang === 'es' ? 'Vertex — Novedades' : 'Vertex — Updates',
      '/news': lang === 'es' ? 'Vertex — Novedades' : 'Vertex — Newsroom',
      '/suggestions': lang === 'es' ? 'Vertex — Vertex Escucha' : 'Vertex — Vertex Listens',
      '/password-help': lang === 'es' ? 'Vertex — Recuperar acceso' : 'Vertex — Recover account',
      '/terms': lang === 'es' ? 'Vertex — Términos de uso' : 'Vertex — Terms of service',
      '/privacy': lang === 'es' ? 'Vertex — Privacidad' : 'Vertex — Privacy',
      '/verify-email': lang === 'es' ? 'Vertex — Verificar correo' : 'Vertex — Verify email',
    };
    document.documentElement.lang = lang;
    document.title = titles[pathname] ?? titles['/'];
    const privateRoute = ['/login', '/account', '/admin', '/password-help', '/verify-email'].includes(pathname);
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    robots.content = privateRoute ? 'noindex,nofollow' : 'index,follow';
    const description = pathname === '/' ? t.landing.subtitle : pathname === '/register'
      ? (lang === 'es' ? 'Reserva tu nombre Vertex con una cuenta persistente en el backend.' : 'Reserve your Vertex username with an account stored by the backend.')
      : pathname.startsWith('/news') ? (lang === 'es' ? 'Novedades y comunicados confirmados de Vertex.' : 'Confirmed Vertex news and announcements.')
      : pathname === '/suggestions' ? (lang === 'es' ? 'Comparte y sigue propuestas para Vertex Escucha.' : 'Share and follow product ideas in Vertex Listens.')
      : (lang === 'es' ? 'Vertex es una aplicación de comunicación en desarrollo. Consulta información confirmada y soporte.' : 'Vertex is a communication app in development. Find confirmed information and support.');
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', `https://vertexpag.vercel.app${pathname}`);
  }, [lang, pathname, t.landing.subtitle, t.landing.title]);
  return null;
}

const UpdatesPage = lazy(() => import('@/pages/Updates'));
const LoginPage = lazy(() => import('@/pages/Login'));
const RegisterPage = lazy(() => import('@/pages/Register'));
const AccountPage = lazy(() => import('@/pages/Account'));
const SupportPage = lazy(() => import('@/pages/Support'));
const AdminPage = lazy(() => import('@/pages/Admin'));
const NetrexPage = lazy(() => import('@/pages/Netrex'));
const NewsPage = lazy(() => import('@/pages/News'));
const SuggestionsPage = lazy(() => import('@/pages/Suggestions'));
const VerifyEmailPage = lazy(() => import('@/pages/VerifyEmail'));
const PasswordHelpPage = lazy(() => import('@/pages/PasswordHelp'));
const LegalPage = lazy(() => import('@/pages/Legal'));

export default function App() {
  return (
    <SmoothScroll>
      <AuthProvider>
        <RouteMetadata />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/updates" element={<UpdatesPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsPage />} />
            <Route path="/suggestions" element={<SuggestionsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/password-help" element={<PasswordHelpPage />} />
            <Route path="/terms" element={<LegalPage />} />
            <Route path="/privacy" element={<LegalPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/netrex" element={<NetrexPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
        <ChatWidget />
        <SupportNotificationPop />
        <CommunityNotifications />
      </AuthProvider>
    </SmoothScroll>
  );
}
