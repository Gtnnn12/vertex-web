/**
 * Vertex API client for the marketing site.
 *
 * Talks to the running Vertex instance (the same backend the desktop app
 * uses). The web session reuses the app's JWT scheme — no separate auth
 * server. Override the base with VITE_VERTEX_API for other environments.
 */

export const VERTEX_API_BASE: string =
  ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_VERTEX_API as
    | string
    | undefined) ?? ((import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV ? 'http://127.0.0.1:3005' : '');

const LEGACY_TOKEN_KEY = 'vertex-web-token';
const CSRF_COOKIE = 'vertex_web_csrf';

function readCsrfCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const entry = document.cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${CSRF_COOKIE}=`));
  return entry ? decodeURIComponent(entry.slice(CSRF_COOKIE.length + 1)) : null;
}

export function getToken(): string | null {
  // The web portal no longer keeps bearer credentials in browser storage.
  // This marker only tells UI code that the companion HttpOnly cookie exists.
  try {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  } catch {
    /* private mode */
  }
  return readCsrfCookie() ? 'http-only-session' : null;
}

export function setToken(token: string | null): void {
  // The token is intentionally ignored; authentication stays in the HttpOnly cookie.
  void token;
  try {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  } catch {
    /* private mode */
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  /** Skip the browser session token for public endpoints (for example FAQ chat). */
  authenticated?: boolean;
  /** Mark a first-party web auth request so the API can issue an HttpOnly cookie. */
  webSession?: boolean;
}

export async function api<T>(path: string, opts: ApiOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (opts.webSession) headers['X-Vertex-Web-Client'] = '1';
  const csrf = opts.method && !['GET', 'HEAD'].includes(opts.method) ? readCsrfCookie() : null;
  if (csrf) headers['X-CSRF-Token'] = csrf;
  if (opts.body !== undefined) headers['Content-Type'] = 'application/json';

  // Production deployments use the same-origin Pages Function proxy unless
  // an explicit VITE_VERTEX_API override is configured. An empty base is
  // therefore intentional and should keep the request relative to this site.
  const url = VERTEX_API_BASE ? `${VERTEX_API_BASE}${path}` : path;
  const res = await fetch(url, {
    method: opts.method ?? 'GET',
    headers,
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    signal: opts.signal,
    credentials: 'include',
  });

  const data = (await res.json().catch(() => ({}))) as T & { error?: string };

  if (!res.ok) {
    throw new ApiError(data.error ?? `Request failed (${res.status})`, res.status);
  }
  return data;
}

// ─── Types ──────────────────────────────────────────────────────────────────

export interface NetrexStatus {
  active: boolean;
  plan: string | null;
  until: number | null;
  billingEmail: string | null;
}

export interface WebAccount {
  id: string;
  username: string;
  displayName: string | null;
  email: string | null;
  emailVerified: boolean;
  hasRecoveryCode: boolean;
  createdAt: number | null;
  isAdmin: boolean;
  /** 'owner' | administrator-grade role or null for regular users (UI only). */
  staffRole: string | null;
  netrex: NetrexStatus;
}

export interface AccountResponse {
  account: WebAccount;
  support: { unreadResponses: number };
}

export interface SupportMessage {
  id: string;
  subject: string;
  category: 'doubt' | 'bug' | 'report' | 'other';
  message: string;
  status: 'new' | 'answered';
  response: string | null;
  respondedAt: number | null;
  responseSeenAt: number | null;
  createdAt: number;
}

export interface AdminSupportMessage extends Omit<SupportMessage, 'responseSeenAt'> {
  userId: string | null;
  username: string;
}

// ─── Support threads (conversational inbox) ───────────────────────────────

export interface ThreadMessage {
  id: string;
  author: 'user' | 'admin';
  authorName: string;
  body: string;
  createdAt: number;
}

export interface ThreadSummary {
  id: string;
  username: string;
  subject: string;
  category: string;
  status: 'open' | 'closed' | string;
  unread: number;
  lastMessage: ThreadMessage | null;
  lastMessageAt: number;
  createdAt: number;
}

export interface ThreadDetail {
  thread: { id: string; subject: string; category: string; status: string; username?: string };
  messages: ThreadMessage[];
}
