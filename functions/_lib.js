// Funciones compartidas por la API del panel de Estética V.A.
// Variables que se cargan en Cloudflare (Settings > Variables and Secrets):
//   ADMIN_USER, ADMIN_PASS, SESSION_SECRET  (y el KV enlazado como VA_KV)
// ADMIN_PASS es la contraseña inicial: si Virginia la cambia desde el panel, vale la del KV (ver más abajo).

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

/* ---------- Contraseña ----------
   Mientras Virginia no la cambie, vale ADMIN_PASS (la de Cloudflare).
   Cuando la cambia desde el panel, se guarda cifrada en el KV ("auth:pass") y pasa a valer esa.
   Para volver a ADMIN_PASS (si se la olvida): borrar la clave "auth:pass" del KV. */
const PASS_KEY = "auth:pass";
const PBKDF2_ITER = 100000;

async function readPass(env) {
  try { return JSON.parse((await env.VA_KV.get(PASS_KEY)) || "null"); } catch { return null; }
}

async function derive(pass, saltB64, iter) {
  const salt = Uint8Array.from(atob(saltB64.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
  return b64url(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}

// ¿La contraseña es la correcta? Usa la guardada en el KV o, si no hay, ADMIN_PASS.
export async function checkPass(env, pass) {
  const rec = await readPass(env);
  if (!rec) return safeEqual(pass, env.ADMIN_PASS);
  return safeEqual(await derive(pass, rec.s, rec.i), rec.h);
}

// Guarda la contraseña nueva cifrada. Sube la versión, así se cierran las otras sesiones abiertas.
export async function setPass(env, pass) {
  const rec = await readPass(env);
  const s = b64url(crypto.getRandomValues(new Uint8Array(16)));
  const next = { s, i: PBKDF2_ITER, h: await derive(pass, s, PBKDF2_ITER), v: ((rec && rec.v) || 0) + 1, t: new Date().toISOString() };
  await env.VA_KV.put(PASS_KEY, JSON.stringify(next));
  return next.v;
}

async function passVersion(env) {
  const rec = await readPass(env);
  return (rec && rec.v) || 0;
}

// Huella de lo guardado: el panel la usa para saber si otro celular o compu guardó algo después.
export async function revOf(text) {
  if (!text) return "";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function sessionMsg(exp, ver) { return ver ? "s." + exp + "." + ver : "s." + exp; }

export async function sessionCookie(env) {
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const sig = await hmac(env.SESSION_SECRET, sessionMsg(exp, await passVersion(env)));
  return `${COOKIE}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`;
}

export const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function isLogged(request, env) {
  if (!checkConfig(env)) return false;
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=(\\d+)\\.([\\w-]+)"));
  if (!m) return false;
  if (Number(m[1]) < Date.now()) return false;
  return safeEqual(m[2], await hmac(env.SESSION_SECRET, sessionMsg(m[1], await passVersion(env))));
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
