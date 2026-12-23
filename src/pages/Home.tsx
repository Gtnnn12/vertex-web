import { useEffect } from 'react';
import { VertexLanding } from '@/components/sections/VertexLanding';
import { useI18n } from '@/i18n';

export function HomePage() {
  const { t, lang } = useI18n();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Vertex — ${t.landing.title.replace(/\s+/g, ' ')}`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute('content', t.landing.subtitle);
  }, [lang, t.landing.subtitle, t.landing.title]);
  return <VertexLanding />;
}
