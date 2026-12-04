import { json, guard } from "../_lib.js";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX = 3 * 1024 * 1024; // 3 MB por foto (el panel las achica antes de subirlas)

// Sube una foto desde el panel y devuelve la dirección para usarla en la web.
export async function onRequestPost({ request, env }) {
  const no = await guard(request, env);
  if (no) return no;
  const type = (request.headers.get("Content-Type") || "").split(";")[0].trim();
  if (!TYPES.includes(type)) return json({ error: "La foto tiene que ser JPG, PNG o WEBP." }, 415);
  const buf = await request.arrayBuffer();
  if (!buf.byteLength || buf.byteLength > MAX) return json({ error: "La foto es demasiado pesada (máximo 3 MB)." }, 413);

  const id = crypto.randomUUID().replace(/-/g, "");
  await env.VA_KV.put("img:" + id, buf, { metadata: { type } });
  return json({ url: "api/img/" + id });
}
