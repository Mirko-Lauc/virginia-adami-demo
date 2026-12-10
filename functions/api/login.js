import { json, safeEqual, checkPass, checkConfig, sessionCookie, sameOrigin } from "../_lib.js";

const MAX_TRIES = 8;          // intentos fallidos permitidos
const WINDOW_SEC = 15 * 60;   // por cada 15 minutos

export async function onRequestPost({ request, env }) {
  if (!checkConfig(env)) return json({ error: "Falta configurar el panel en Cloudflare." }, 500);
  if (!sameOrigin(request)) return json({ error: "Pedido no permitido." }, 403);

  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const rlKey = "rl:" + ip;
  const tries = Number((await env.VA_KV.get(rlKey)) || 0);
  if (tries >= MAX_TRIES) return json({ error: "Demasiados intentos. Esperá 15 minutos y probá de nuevo." }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Datos inválidos." }, 400); }
  const user = String(body.user || "").trim().slice(0, 200);
  const pass = String(body.pass || "").slice(0, 200);

  const okUser = await safeEqual(user.toLowerCase(), String(env.ADMIN_USER).toLowerCase());
  const okPass = await checkPass(env, pass);
  if (!(okUser && okPass)) {
    await env.VA_KV.put(rlKey, String(tries + 1), { expirationTtl: WINDOW_SEC });
    return json({ error: "Usuario o contraseña incorrectos." }, 401);
  }
  await env.VA_KV.delete(rlKey);
  return json({ ok: true }, 200, { "Set-Cookie": await sessionCookie(env) });
}
