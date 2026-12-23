import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { api, getToken, setToken, type AccountResponse, type WebAccount } from '@/lib/api';

interface AuthContextType {
  account: WebAccount | null;
  /** Unread support messages for the logged-in user (badge + popup). */
  unreadResponses: number;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
  /** Re-query the unread count (called after marking threads seen). */
  refreshUnread: () => Promise<void>;
  /** Force the SupportNotificationPop to show again on the next poll tick. */
  resetPopupSeen: () => void;
  /** True when the notification popup should currently be visible. */
  shouldShowPopup: boolean;
  /** Record that the popup has been shown for this unread batch (session). */
  markPopupShown: () => void;
}

const POPUP_SEEN_KEY = 'vertex-support-popup-seen';

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<WebAccount | null>(null);
  const [unreadResponses, setUnreadResponses] = useState(0);
  const [loading, setLoading] = useState<boolean>(() => getToken() !== null);
  const [popupSeen, setPopupSeen] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(POPUP_SEEN_KEY) === '1';
    } catch {
      return false;
    }
  });

  const refresh = useCallback(async () => {
    if (!getToken()) {
      setAccount(null);
      setUnreadResponses(0);
      return;
    }
    try {
      const data = await api<AccountResponse>('/api/web/account');
      setAccount(data.account);
      setUnreadResponses(data.support.unreadResponses);
    } catch {
      // Session expired/revoked — clear stale client-side state.
      setToken(null);
      setAccount(null);
      setUnreadResponses(0);
    }
  }, []);

  // Unread count from the thread system (drives badge + popup).
  const refreshUnread = useCallback(async () => {
    if (!getToken()) {
      setUnreadResponses(0);
      return;
    }
    try {
      const d = await api<{ unreadTotal: number }>('/api/web/support/unread');
      setUnreadResponses(d.unreadTotal);
    } catch {
      /* keep the last known count */
    }
  }, []);

  useEffect(() => {
    void refresh().finally(() => setLoading(false));
  }, [refresh]);

  // Poll unread every 15s — powers the nav badge and the home popup.
  useEffect(() => {
    if (!getToken()) return;
    void refreshUnread();
    const interval = setInterval(() => void refreshUnread(), 15_000);
    return () => clearInterval(interval);
  }, [refreshUnread]);

  const login = useCallback(async (username: string, password: string) => {
    const data = await api<{ account: WebAccount }>('/api/web/session', {
      method: 'POST',
      body: { username, password },
    });
    setAccount(data.account);
    await refresh();
    // Prime the unread count right away so the badge/popup react on login.
    await refreshUnread();
  }, [refresh, refreshUnread]);

  const logout = useCallback(async () => {
    try { await api('/api/web/session', { method: 'DELETE' }); } catch { /* clear local UI even if the network is unavailable */ }
    setToken(null);
    setAccount(null);
    setUnreadResponses(0);
    setPopupSeen(false);
    try {
      sessionStorage.removeItem(POPUP_SEEN_KEY);
    } catch {
      /* private mode */
    }
  }, []);

  const resetPopupSeen = useCallback(() => {
    setPopupSeen(false);
  }, []);

  // Popup gating: session-scoped "already shown" flag; a NEW unread batch
  // (count grows past what this session has already been told about) can
  // re-arm it. Simple heuristic: popup shows whenever unread > 0 and the
  // session hasn't dismissed/shown it for the current highest count.
  const shouldShowPopup = unreadResponses > 0 && !popupSeen;

  const value = useMemo(
    () => ({
      account,
      unreadResponses,
      loading,
      login,
      logout,
      refresh,
      refreshUnread,
      resetPopupSeen,
      shouldShowPopup,
      markPopupShown: () => {
        setPopupSeen(true);
        try {
          sessionStorage.setItem(POPUP_SEEN_KEY, '1');
        } catch {
          /* private mode */
        }
      },
    }),
    [account, unreadResponses, loading, login, logout, refresh, refreshUnread, resetPopupSeen, shouldShowPopup],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
