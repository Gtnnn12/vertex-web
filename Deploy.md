# Deploy del backend (Vertex API) para https://vertexpag.vercel.app

El backend es un **servidor Fastify con SQLite (better-sqlite3)**: NO puede correr
en Vercel Functions (necesita proceso persistente + SQLite en disco). Desplégalo
en una VM barata (Railway / Render / Fly.io / tu VPS). El frontend en Vercel ya
está preparado para apuntar a la URL que elijas vía `VITE_VERTEX_API`.

> **Repo a desplegar:** https://github.com/TheZwiss/backspace (rama `main`,
> commit `prod: web origin allowlist...` o superior). El código del servidor
> vive en `packages/server`.

## Opción A — Railway (la más rápida)

1. Crea proyecto → **Deploy from GitHub repo** → elige `TheZwiss/backspace`, rama `main`.
2. **Settings → Root Directory:** `packages/server`
3. **Build Command:** `npm install && npm run build`
4. **Start Command:** `npm run start`
5. **Volume:** monta un volumen en `/data` (Railway: Settings → Volumes → mount path `/data`). SQLite persistirá en `/data/vertex.db`.
6. **Networking → Generate Domain** → esa es tu `VITE_VERTEX_API` (ej. `https://xxx.up.railway.app`).
7. Pega las env vars de la lista de abajo → Deploy.
8. La primera vez que arranque crea/migra la BD sola (`ensureDefaults` + drizzle migrations). Si quieres partir de tus datos actuales: copia `E:\vertex\data\backspace.db` al volumen (`/data/vertex.db`) con `railway run` o `railway ssh` — **sin perder usuarios**.
9. El owner se auto-promueve al boot si `OWNER_EMAIL` coincide con el email/username de tu cuenta (idempotente).

## Opción B — Render

- Web Service → repo `TheZwiss/backspace` → Root Directory `packages/server`
- Build: `npm install && npm run build` · Start: `npm run start`
- Disk: 1 GB montado en `/data` → `DB_PATH=/data/vertex.db`
- Copia tu `backspace.db` al disco (Render Shell: `cp` desde un upload o `curl` de tu backup) y pon `DB_PATH=/data/vertex.db`.

## Opción C — VPS (Docker)

El repo trae `Dockerfile`. `docker build -t vertex-api . && docker run -d -p 3005:3005 -v /srv/vertex/data:/data --env-file .env vertex-api`

## Env vars exactas para Vercel (frontend) y para el host del backend

### Vercel → Settings → Environment Variables (proyecto vertexpag)

| Variable | Valor |
|---|---|
| `VITE_VERTEX_API` | URL pública del backend desplegado (ej. `https://vertex-api-production.up.railway.app` — **sin `/` final**) |

Eso es todo para el frontend. Después: **Redeploy**.

### Backend (Railway/Render/VPS env vars)

| Variable | Valor / nota |
|---|---|
| `JWT_SECRET` | **REQUERIDO** (mín. 32 chars). Genera uno nuevo: `openssl rand -hex 32`. Si lo reutilizas de dev, los tokens web siguen valiendo. |
| `GOOGLE_API_KEY` | Tu key de Gemini (ya la tienes en `E:\vertex\.env`) |
| `GEMINI_MODEL` | `gemini-3.6-flash` |
| `OWNER_EMAIL` | El identificador de tu cuenta owner (zzz) para el bootstrap |
| `DB_PATH` | `/data/vertex.db` (en el volumen persistente) |
| `UPLOAD_DIR` | `/data/uploads` |
| `WEB_EXTRA_ORIGINS` | Opcional. Extra origins separados por coma. `https://vertexpag.vercel.app` y localhost ya están hardcodeados en el allowlist. |
| `PORT` | El que asigne la plataforma (Railway/Render lo inyectan) |
| `HOST` | `0.0.0.0` |
| `REGISTRATION_OPEN` | `true` |
| `BACKUP_DISABLED` | `true` (recomendado en PaaS: evita writes fallidos de backup) |

No requeridas para la web: `LIVEKIT_URL/API_KEY/API_SECRET` (solo si vas a usar llamadas desde el deploy), `DOMAIN`, `PUBLIC_ORIGIN`.

## CORS ya configurado (código)

- `packages/server/src/routes/web.ts` → `webOriginAllowed()` incluye `https://vertexpag.vercel.app` + todos los localhost de dev + `WEB_EXTRA_ORIGINS`.
- `packages/server/src/routes/webChat.ts` (`POST /api/chat`) → mismo allowlist.
- `src/index.ts` → `@fastify/cors` con `origin: true, credentials: true` para el resto de rutas.
