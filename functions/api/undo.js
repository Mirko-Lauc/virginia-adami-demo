import { json, guard } from "../_lib.js";

// Vuelve a la versión guardada antes del último cambio (y permite rehacer tocando de nuevo).
export async function onRequestPost({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  const [cur, prev] = await Promise.all([env.VA_KV.get("content"), env.VA_KV.get("content:prev")]);
  if (!prev) return json({ error: "No hay una versión anterior." }, 404);
  await env.VA_KV.put("content", prev);
  if (cur) await env.VA_KV.put("content:prev", cur);
  return json({ ok: true, content: JSON.parse(prev) });
}
