import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SmoothScroll } from '@/components/system/SmoothScroll';
import { ChatWidget } from '@/components/system/ChatWidget';
import { SupportNotificationPop } from '@/components/system/SupportNotificationPop';
import { AuthProvider } from '@/lib/auth';
import { HomePage } from '@/pages/Home';

const UpdatesPage = lazy(() => import('@/pages/Updates'));
const LoginPage = lazy(() => import('@/pages/Login'));
const AccountPage = lazy(() => import('@/pages/Account'));
const SupportPage = lazy(() => import('@/pages/Support'));
const AdminPage = lazy(() => import('@/pages/Admin'));

export default function App() {
  return (
    <SmoothScroll>
      <AuthProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/updates" element={<UpdatesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
        <ChatWidget />
        <SupportNotificationPop />
      </AuthProvider>
    </SmoothScroll>
  );
}
