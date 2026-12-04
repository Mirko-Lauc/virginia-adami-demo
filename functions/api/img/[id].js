// Público: muestra una foto subida desde el panel.
export async function onRequestGet({ params, env }) {
  const id = String(params.id || "");
  if (!/^[a-f0-9]{32}$/.test(id)) return new Response("No encontrada", { status: 404 });
  const { value, metadata } = await env.VA_KV.getWithMetadata("img:" + id, { type: "arrayBuffer" });
  if (!value) return new Response("No encontrada", { status: 404 });
  return new Response(value, {
    headers: {
      "Content-Type": (metadata && metadata.type) || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
