// Público: la página carga este archivo antes de store.js para mostrar lo guardado en el panel.
export async function onRequestGet({ env }) {
  let body = "window.VA_SAVED=null;";
  try {
    const cur = env.VA_KV && (await env.VA_KV.get("content"));
    // "<" se escapa para que ningún texto pueda cerrar la etiqueta <script>.
    if (cur) body = "window.VA_SAVED=" + cur.replace(/</g, "\\u003c") + ";";
  } catch (e) { /* si falla, la página muestra lo de data.js */ }
  return new Response(body, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
