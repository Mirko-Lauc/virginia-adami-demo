import { json, guard, checkPass, setPass, sessionCookie } from "../_lib.js";

const MAX_TRIES = 5;          // intentos con la contraseña actual equivocada
const WINDOW_SEC = 15 * 60;   // por cada 15 minutos

// Panel: cambiar la contraseña. Pide la actual y la nueva.
export async function onRequestPost({ request, env }) {
  const bad = await guard(request, env);
  if (bad) return bad;

  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const rlKey = "rlp:" + ip;
  const tries = Number((await env.VA_KV.get(rlKey)) || 0);
  if (tries >= MAX_TRIES) return json({ error: "Demasiados intentos. Esperá 15 minutos y probá de nuevo." }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Datos inválidos." }, 400); }
  const actual = String(body.actual || "").slice(0, 200);
  const nueva = String(body.nueva || "");

  if (!(await checkPass(env, actual))) {
    await env.VA_KV.put(rlKey, String(tries + 1), { expirationTtl: WINDOW_SEC });
    return json({ error: "La contraseña actual no es correcta." }, 400);
  }
  if (nueva.length < 8) return json({ error: "La nueva tiene que tener al menos 8 caracteres." }, 400);
  if (nueva.length > 100) return json({ error: "La nueva es demasiado larga (máximo 100 caracteres)." }, 400);
  if (nueva === actual) return json({ error: "La nueva tiene que ser distinta de la actual." }, 400);

  await env.VA_KV.delete(rlKey);
  await setPass(env, nueva);
  // Cookie nueva: esta sesión sigue abierta y las de otros dispositivos se cierran.
  return json({ ok: true }, 200, { "Set-Cookie": await sessionCookie(env) });
}
