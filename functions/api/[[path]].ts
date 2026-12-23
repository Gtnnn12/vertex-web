interface Env {
  VERTEX_BACKEND_ORIGIN: string;
}

const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']);

export const onRequest = async ({ request, env }: { request: Request; env: Env }) => {
  let backend: URL;
  try {
    backend = new URL(env.VERTEX_BACKEND_ORIGIN);
  } catch {
    return new Response('Vertex API proxy is not configured.', { status: 503 });
  }
  if (backend.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(backend.hostname)) {
    return new Response('Vertex API proxy requires HTTPS.', { status: 503 });
  }
  if (!ALLOWED_METHODS.has(request.method)) return new Response('Method not allowed.', { status: 405 });

  const incoming = new URL(request.url);
  backend.pathname = `${backend.pathname.replace(/\/$/, '')}${incoming.pathname}`;
  backend.search = incoming.search;
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('x-forwarded-host');
  headers.delete('x-forwarded-for');
  const clientIp = request.headers.get('cf-connecting-ip');
  if (clientIp) headers.set('x-forwarded-for', clientIp);
  headers.set('origin', incoming.origin);

  try {
    return await fetch(backend, {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
      redirect: 'manual',
    });
  } catch {
    return new Response('Vertex API is temporarily unavailable.', { status: 502 });
  }
};
