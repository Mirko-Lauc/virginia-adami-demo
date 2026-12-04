# Estética V.A · página de Virginia Adami

Página hecha por Mirko Sistemas: depilación láser con calculadora de descuentos por zonas, cuidado de la piel, tienda Siluma con pedido por WhatsApp, reels y turnos online con Agendame. Tiene un panel para la dueña (`admin.html`).

## Dos formas de funcionar

- **En GitHub Pages (la demo):** el panel guarda en el navegador (localStorage), con usuario `virginia` y la contraseña de la demo.
- **En Cloudflare Pages (la versión final):** el panel guarda en un KV y todas las personas ven los cambios.
  - `functions/api/` tiene el login, el guardado, deshacer, la subida de fotos y los pedidos de la tienda.
  - La página carga lo guardado desde `api/datos`. Si el KV está vacío, muestra lo de `js/data.js`.
  - La primera vez que Virginia entra al panel se guarda lo de `data.js`, así los pedidos toman los precios del servidor.

## Probar en la compu

1. Crear `.dev.vars` con ADMIN_USER, ADMIN_PASS y SESSION_SECRET. Ese archivo no se sube a GitHub.
2. Desde esta carpeta, correr `npx wrangler@4 pages dev --port 8788` y abrir http://127.0.0.1:8788/admin.html

## Publicar en Cloudflare

1. Workers & Pages → Create → Pages → conectar este repo. Sin build; la carpeta de salida es `/`.
2. Crear un KV (Storage & Databases → KV) y enlazarlo al proyecto como `VA_KV`. Poner su id en `wrangler.toml`.
3. Settings → Variables and Secrets:
   - `ADMIN_USER`: virginia
   - `ADMIN_PASS`: una contraseña nueva
   - `SESSION_SECRET`: 64 caracteres al azar

   Guardarlos fuera del repo.
4. Volver a publicar, conectar su dominio y sacar el `noindex` de `index.html`.
