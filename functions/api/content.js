import { json, guard } from "../_lib.js";
import { cleanContent, cleanSolicitudes } from "../_content.js";

// GET: el panel lee lo guardado. PUT: el panel guarda (y deja una copia para deshacer).
export async function onRequestGet({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  const [cur, prev, sol] = await Promise.all([env.VA_KV.get("content"), env.VA_KV.get("content:prev"), env.VA_KV.get("solicitudes")]);
  return json({ content: cur ? JSON.parse(cur) : null, solicitudes: sol ? JSON.parse(sol) : [], canUndo: !!prev });
}

export async function onRequestPut({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  let content, solicitudes, raw;
  try {
    raw = await request.json();
    content = cleanContent(raw);
    solicitudes = cleanSolicitudes(raw.solicitudes);
  } catch (e) {
    return json({ error: e.message || "Contenido inválido." }, 400);
  }
  const next = JSON.stringify(content);
  const cur = await env.VA_KV.get("content");
  if (cur && cur !== next) await env.VA_KV.put("content:prev", cur);
  await env.VA_KV.put("content", next);
  if (Array.isArray(raw.solicitudes)) await env.VA_KV.put("solicitudes", JSON.stringify(solicitudes));
  return json({ ok: true, canUndo: !!cur || !!(await env.VA_KV.get("content:prev")) });
}
