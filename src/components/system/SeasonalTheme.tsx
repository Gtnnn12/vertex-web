import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from '@/lib/api';

type SeasonalSettings = { enabled: boolean; endsAt: number | null };
type SeasonalContextValue = SeasonalSettings & { refresh: () => Promise<void> };
const SeasonalContext = createContext<SeasonalContextValue>({ enabled: false, endsAt: null, refresh: async () => undefined });

export function SeasonalProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SeasonalSettings>({ enabled: false, endsAt: null });
  const refresh = useCallback(async () => {
    try { const response = await api<{ seasonal: SeasonalSettings }>('/api/public/site-theme', { authenticated: false }); setSettings(response.seasonal); }
    catch { setSettings({ enabled: false, endsAt: null }); }
  }, []);
  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => { if (document.visibilityState === 'visible') void refresh(); }, 300_000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, [refresh]);
  useEffect(() => {
    document.documentElement.dataset.vertexSeasonal = settings.enabled ? 'christmas' : 'off';
    if (!settings.enabled) return;
    const decorate = () => {
      document.querySelectorAll<HTMLElement>('.friend').forEach((element) => {
        const img = element.querySelector('img');
        const file = img?.getAttribute('src')?.split('/').pop()?.split('.')[0];
        if (file && ['rolo', 'mimi', 'toto', 'nori', 'luma'].includes(file)) element.dataset.vertexMascot = file;
      });
    };
    decorate();
    const observer = new MutationObserver(decorate);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [settings.enabled]);
  const value = useMemo(() => ({ ...settings, refresh }), [settings]);
  return <SeasonalContext.Provider value={value}>{children}</SeasonalContext.Provider>;
}

export function useSeasonalTheme() { return useContext(SeasonalContext); }

export function SeasonalLights() {
  const { enabled } = useSeasonalTheme();
  return enabled ? <span className="seasonal-garland" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span> : null;
}
