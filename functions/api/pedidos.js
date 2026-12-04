import { json, guard, checkConfig } from "../_lib.js";
import { ESTADOS } from "../_content.js";

const MAX_PEDIDOS = 300;
const MAX_POR_HORA = 10; // pedidos desde una misma conexión

// Público: el carrito de la tienda anota el pedido al mandarlo por WhatsApp.
export async function onRequestPost({ request, env }) {
  if (!checkConfig(env)) return json({ error: "Falta configurar el panel." }, 500);
  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) return json({ error: "Pedido no permitido." }, 403);

  const ip = request.headers.get("CF-Connecting-IP") || "local";
  const rl = "rlp:" + ip;
  const n = Number((await env.VA_KV.get(rl)) || 0);
  if (n >= MAX_POR_HORA) return json({ error: "Demasiados pedidos seguidos." }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Datos inválidos." }, 400); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 40) : [];
  if (!items.length) return json({ error: "El pedido está vacío." }, 400);

  // Los precios salen de la tienda guardada, no de lo que manda el navegador.
  const content = JSON.parse((await env.VA_KV.get("content")) || "null");
  const prods = content && Array.isArray(content.productos) ? content.productos : null;
  const clean = items.map((it) => {
    const id = String((it && it.id) || "").slice(0, 60);
    const p = prods && prods.find((x) => x.id === id);
    return {
      id,
      nombre: String(p ? p.nombre : (it && it.nombre) || "").slice(0, 120),
      qty: Math.max(1, Math.min(50, Math.round(Number(it && it.qty) || 1))),
      precio: p ? p.precio || 0 : Math.max(0, Math.min(100_000_000, Math.round(Number(it && it.precio) || 0))),
    };
  });

  const list = JSON.parse((await env.VA_KV.get("pedidos")) || "[]");
  const num = Number((await env.VA_KV.get("pedidos:n")) || list.length) + 1;
  list.unshift({
    id: "P-" + String(num).padStart(4, "0"),
    cliente: String(body.cliente || "").trim().slice(0, 40) || "Clienta de la web",
    tel: "",
    fecha: new Date().toISOString(),
    estado: "Nuevo",
    items: clean,
  });
  await env.VA_KV.put("pedidos", JSON.stringify(list.slice(0, MAX_PEDIDOS)));
  await env.VA_KV.put("pedidos:n", String(num));
  await env.VA_KV.put(rl, String(n + 1), { expirationTtl: 3600 });
  return json({ ok: true });
}

// Panel: ver los pedidos.
export async function onRequestGet({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  return json({ pedidos: JSON.parse((await env.VA_KV.get("pedidos")) || "[]") });
}

// Panel: cambiar el estado de un pedido.
export async function onRequestPut({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  let body;
  try { body = await request.json(); } catch { return json({ error: "Datos inválidos." }, 400); }
  if (!ESTADOS.includes(body.estado)) return json({ error: "Estado inválido." }, 400);
  const list = JSON.parse((await env.VA_KV.get("pedidos")) || "[]");
  const p = list.find((x) => x.id === body.id);
  if (!p) return json({ error: "No encontré ese pedido." }, 404);
  p.estado = body.estado;
  await env.VA_KV.put("pedidos", JSON.stringify(list));
  return json({ ok: true });
}
