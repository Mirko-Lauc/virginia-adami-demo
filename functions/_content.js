// Revisa y limpia lo que manda el panel antes de guardarlo: solo pasan los campos conocidos.

const MAX_BYTES = 1_500_000;
const MAX_ITEMS = 200;
const IMG_RE = /^(img\/[\w./-]+|api\/img\/[a-f0-9]{32})$/;
const REEL_RE = /^https:\/\/(www\.)?instagram\.com\/(reel|p)\/[\w-]+\/?(\?.*)?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const str = (v, max = 2000) => (v == null ? "" : String(v).slice(0, max));
const int = (v, min, max) => Math.max(min, Math.min(max, Math.round(Number(v) || 0)));
const price = (v) => (v == null || v === "" ? null : int(v, 0, 100_000_000));
const strs = (v, max, each = 40) => (Array.isArray(v) ? v.slice(0, max).map((x) => str(x, each)) : []);
function img(v) {
  const s = str(v, 300).trim();
  if (!IMG_RE.test(s) || s.includes("..")) throw new Error("Hay una foto con una dirección no válida.");
  return s;
}

const LOCAL_KEYS = ["wa", "waVisible", "direccion", "ciudad", "comoLlegar", "email", "instagram", "linkResena", "googleUrl", "googleNota", "aviso", "turnosModo", "reservo"];

const LISTS = {
  horarios: (h) => ({ dias: str(h.dias, 80), horas: str(h.horas, 80), d: Array.isArray(h.d) ? h.d.slice(0, 7).map((n) => int(n, 0, 6)) : [] }),
  zonas: (g) => ({ nombre: str(g.nombre, 80), zonas: Array.isArray(g.zonas) ? g.zonas.slice(0, 60).map((z) => ({ n: str(z && z.n, 80), p: int(z && z.p, 0, 100_000_000) })) : [] }),
  tratamientos: (t) => ({ key: str(t.key, 40), nombre: str(t.nombre, 120), precio: price(t.precio) }),
  promos: (p) => ({ id: str(p.id, 40), titulo: str(p.titulo, 160), texto: str(p.texto, 400), etiqueta: str(p.etiqueta, 40),
    hasta: DATE_RE.test(String(p.hasta || "")) ? p.hasta : "", activa: !!p.activa,
    zonas: strs(p.zonas, 30, 80) }),
  cats: (c) => ({ key: str(c.key, 40), nombre: str(c.nombre, 80), desc: str(c.desc, 300) }),
  catsOtros: (c) => ({ key: str(c.key, 40), nombre: str(c.nombre, 80), desc: str(c.desc, 300) }),
  productos: (p) => ({ id: str(p.id, 60), img: img(p.img), visible: p.visible !== false, stock: p.stock !== false, nombre: str(p.nombre, 120),
    tipo: str(p.tipo, 120), cats: strs(p.cats, 20), precio: price(p.precio), txt: str(p.txt, 800), linea: p.linea === "otros" ? "otros" : "siluma" }),
  resenas: (r) => ({ id: str(r.id, 40), autor: str(r.autor, 80), estrellas: int(r.estrellas, 1, 5), fecha: str(r.fecha, 40), visible: r.visible !== false, texto: str(r.texto, 1200) }),
  preguntas: (q) => ({ p: str(q.p, 300), r: str(q.r, 2000) }),
  reels: (u) => {
    const s = str(u, 300).trim();
    if (!REEL_RE.test(s)) throw new Error("Un link de reel no es válido. Copialo desde Instagram: Compartir → Copiar enlace.");
    return s;
  },
};

// Lo que se ve en la página (público). Las solicitudes de reseña y los pedidos van aparte, porque tienen teléfonos.
export function cleanContent(raw) {
  if (!raw || typeof raw !== "object") throw new Error("Contenido inválido.");
  if (JSON.stringify(raw).length > MAX_BYTES) throw new Error("El contenido es demasiado grande.");
  const out = { local: {} };
  const L = raw.local && typeof raw.local === "object" ? raw.local : {};
  for (const k of LOCAL_KEYS) if (L[k] != null) out.local[k] = str(L[k], 600);
  if (L.googleTotal != null) out.local.googleTotal = int(L.googleTotal, 0, 100000);
  out.local.wa = str(out.local.wa, 20).replace(/\D/g, "");
  if (out.local.wa && (out.local.wa.length < 10 || out.local.wa.length > 15)) throw new Error("El número de WhatsApp no es válido.");
  // Cómo reservan las clientas: por WhatsApp (por ahora), con su Reservo o con Agendame.
  if (out.local.turnosModo != null && !["whatsapp", "reservo", "agendame"].includes(out.local.turnosModo)) out.local.turnosModo = "whatsapp";
  if (out.local.reservo && !/^https:\/\/[^\s"<>]+$/.test(out.local.reservo)) throw new Error("El link de Reservo tiene que empezar con https://");
  if (raw.descuentos && typeof raw.descuentos === "object") {
    out.descuentos = {};
    for (const n of [2, 3, 4, 5]) out.descuentos[n] = int(raw.descuentos[n], 0, 90);
  }
  if (raw.efectivo != null) out.efectivo = int(raw.efectivo, 0, 50);
  if (raw.notaHorario != null) out.notaHorario = str(raw.notaHorario, 300);
  for (const [k, clean] of Object.entries(LISTS)) {
    if (raw[k] == null) continue;
    if (!Array.isArray(raw[k])) throw new Error("Contenido inválido.");
    out[k] = raw[k].slice(0, k === "reels" ? 6 : MAX_ITEMS).map((x) => clean(k === "reels" ? x : x && typeof x === "object" ? x : {}));
  }
  return out;
}

export function cleanSolicitudes(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 300).map((s) => ({ nombre: str(s && s.nombre, 80), tel: str(s && s.tel, 30), fecha: str(s && s.fecha, 40) }));
}

export const ESTADOS = ["Nuevo", "Preparando", "Listo para retirar", "Entregado"];
