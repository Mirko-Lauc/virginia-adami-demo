// Funciones compartidas por la API del panel de Estética V.A.
// Variables que se cargan en Cloudflare (Settings > Variables and Secrets):
//   ADMIN_USER, ADMIN_PASS, SESSION_SECRET  (y el KV enlazado como VA_KV)

const COOKIE = "va_s";
const SESSION_HOURS = 12;
const enc = new TextEncoder();

export function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra },
  });
}

function b64url(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}

// Compara dos textos sin filtrar por tiempo cuántos caracteres coinciden.
export async function safeEqual(a, b) {
  const k = crypto.getRandomValues(new Uint8Array(32));
  const key = await crypto.subtle.importKey("raw", k, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const [x, y] = await Promise.all([
    crypto.subtle.sign("HMAC", key, enc.encode(String(a))),
    crypto.subtle.sign("HMAC", key, enc.encode(String(b))),
  ]);
  const ax = new Uint8Array(x), ay = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < ax.length; i++) diff |= ax[i] ^ ay[i];
  return diff === 0;
}

export function checkConfig(env) {
  return !!(env.VA_KV && env.ADMIN_USER && env.ADMIN_PASS && env.SESSION_SECRET && String(env.SESSION_SECRET).length >= 32);
}

export async function sessionCookie(env) {
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const sig = await hmac(env.SESSION_SECRET, "s." + exp);
  return `${COOKIE}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
}

export const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function isLogged(request, env) {
  if (!checkConfig(env)) return false;
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=(\\d+)\\.([\\w-]+)"));
  if (!m) return false;
  if (Number(m[1]) < Date.now()) return false;
  return safeEqual(m[2], await hmac(env.SESSION_SECRET, "s." + m[1]));
}

// Los cambios solo se aceptan desde el mismo sitio (protege contra envíos desde otras páginas).
export function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return false;
  return origin === new URL(request.url).origin && request.headers.get("X-VA") === "1";
}

export async function guard(request, env) {
  if (!checkConfig(env)) return json({ error: "Falta configurar el panel en Cloudflare." }, 500);
  if (request.method !== "GET" && !sameOrigin(request)) return json({ error: "Pedido no permitido." }, 403);
  if (!(await isLogged(request, env))) return json({ error: "Tu sesión terminó. Volvé a entrar." }, 401);
  return null;
}
