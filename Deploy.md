## Preparación de Vertex Web para alojamiento público gratuito (sin desplegar)

La propuesta local actual es Cloudflare Pages para los archivos estáticos y su Function `/api/*` como proxy same-origin hacia el Fastify existente. El backend se preparó para alojarse en Railway Free sobre un volumen persistente. El proxy conserva las cookies HttpOnly de primera parte, el esquema de identidad Vertex y el contrato que comparte con la aplicación.

### Configuración del sitio Pages

- Root directory: repositorio `vertexpag`.
- Build command: `pnpm install --frozen-lockfile && pnpm build`.
- Build output: `dist`.
- El `wrangler.toml` declara la salida de Pages y `functions/api/[[path]].ts` envía las llamadas `/api/*` al backend.
- Añadir la variable privada `VERTEX_BACKEND_ORIGIN` a Pages tras obtener el host del backend. No configurar `VITE_VERTEX_API`; producción usa `/api` en el mismo origen.
- Añadir el hostname exacto resultante a `VERTEX_WEB_ORIGIN` y `CORS_ALLOWED_ORIGINS` del backend.

### Configuración del backend

- Usar el Dockerfile existente del repositorio `vertex` y `railway.json`.
- Crear/adjuntar un volumen persistente en `/app/data` antes de iniciar la instancia.
- Configurar `PERSISTENT_DATA_DIR=/app/data`, `DB_PATH=/app/data/VERTEX.db`, `UPLOAD_DIR=/app/data/uploads`, `BACKUP_DIR=/app/data/backups` y `REQUIRE_PERSISTENT_DATABASE=true`.
- Mantener `REGISTRATION_OPEN=false` durante el despliegue. Mantener `ALLOW_EMAILLESS_REGISTRATION=false` para el servicio público, porque no hay correo transaccional autenticado.
- Crear `JWT_SECRET` como secreto nuevo en el panel privado. No añadir secretos al repositorio, archivos de ejemplo o frontend.
- La base, adjuntos, partes TUS, miniaturas y snapshots permanecen en la misma cuenta Vertex. No importar la base Dev ni la de instalación.
- Crear Owner en la base vacía con `pnpm --filter @vertex/server account:bootstrap-owner` desde una terminal privada en la instancia. El script ahora admite SQLite únicamente cuando `REQUIRE_PERSISTENT_DATABASE=true` y la DB está bajo `PERSISTENT_DATA_DIR`; conserva la confirmación de contraseña oculta y rechaza cualquier base que no esté vacía. No promover ni copiar la cuenta Dev.

### Restricciones y bloqueos

- Railway Free declara $5 de uso de recursos mensual, 0,5 GB de volumen, 10 GB de bucket y suspensión del servicio inactivo. Por tanto, es una opción de staging/arranque de bajo tráfico, no un servicio siempre activo con SLA. El volumen no es respaldo independiente; una pérdida del volumen también afectaría a los snapshots. Integrar y probar replicación externa gratuita antes de llamarlo resiliente ante desastres.
- Cloudflare Pages Functions comparte el límite diario del plan Workers Free. Si se agota, las llamadas dinámicas dejan de estar disponibles aunque los assets estáticos sigan siendo públicos.
- La arquitectura de Cloudflare Workers + D1 requeriría una conversión amplia del backend actual (SQLite síncrono, Fastify, native media processing y datastore TUS). No se cambia la identidad canónica ni se intenta esa migración en esta preparación.
- No se ha iniciado sesión, creado ningún proyecto, desplegado el sitio ni modificado producción. Los pasos de panel necesitan al propietario y sus cuentas Vertex; cuando el servicio local supere la preparación, solicitaré acceso al panel solo para configurar el entorno de staging.

### Correo y alta pública

No se dispone de dominio propio ni acceso a DNS. Cloudflare Email Sending Free limita el destino a direcciones verificadas de la cuenta; los envíos a cualquier visitante requieren Workers Paid. Resend también limita su dominio de prueba al email del propietario. Mailrelay Free necesita un dominio que Vertex controle y su SMTP/API transaccional es un complemento de pago. Email Routing es entrada/reenvío, no un remitente transaccional arbitrario.

El registro debe permanecer cerrado hasta poder autenticar un dominio remitente y comprobar verificación y recuperación desde buzones externos reales. No existe una alternativa gratuita confirmada que reúna remitente confiable, entrega a cualquier visitante y recuperación segura sin dominio controlado.

### Comprobaciones antes de abrir el registro

1. Owner inicia sesión en Railway y Cloudflare bajo las cuentas Vertex, sin seleccionar recursos de Gastroverse ni añadir método de pago.
2. Desplegar backend de staging con la base aislada vacía, volumen adjunto y registro cerrado.
3. Conectar un Pages preview con el proxy y probar auth, administración, tickets, comunidad, novedades, archivos, reinicio y restauración.
4. Verificar el envío/consumo de emails de forma real tras proporcionar dominio/DNS y una cuenta gratuita válida para remitente autenticado.
5. Completar páginas legales y seguridad de Owner; mantener Netrex manual y compras apagadas.
6. Después de pruebas reales públicas y aprobación final del Owner, habilitar el host público y registro.
