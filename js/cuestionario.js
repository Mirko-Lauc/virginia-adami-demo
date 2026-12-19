/* Cuestionario de la página final de Virginia Adami.
   Las respuestas se guardan en localStorage y al final se mandan a Mirko por WhatsApp. */
(function () {
  "use strict";
  var WA_MIRKO = "5493875461860";
  /* Otra página puede traer sus propias preguntas en window.CUEST = { key, titulo, otroSiempre, pasos } */
  var CFG = window.CUEST || {};
  var KEY = CFG.key || "va-cuestionario-v1";
  var TITULO = CFG.titulo || "Mi página final · Virginia Adami";

  var PASOS = CFG.pasos || [
    { t: "Tu objetivo", i: "Lo primero: para qué querés la página. Con esto decido qué se ve más.", q: [
      { id: "objetivos", tipo: "orden", t: "Ordená tus objetivos, del más importante al menos importante", h: "Usá las flechas ▲ ▼ para subir o bajar cada uno.",
        items: ["Que me reserven más turnos de láser", "Vender más productos Siluma", "Que me encuentren clientas nuevas en Google e Instagram", "Contestar menos preguntas por WhatsApp", "Que se vea lo profesional que es mi trabajo"] },
      { id: "obj_otro", tipo: "text", t: "¿Hay otro objetivo que no esté en la lista?" },
      { id: "meta", tipo: "radio", t: "¿Cuántas clientas nuevas por mes te gustaría sumar?", o: ["1 a 5", "5 a 10", "10 a 20", "Más de 20", "No lo sé todavía"] },
      { id: "estrella", tipo: "text", t: "¿Qué tratamiento querés que más se vea?", h: "El que más te gusta hacer o el que más te conviene." },
      { id: "clienta", tipo: "area", t: "¿Cómo es tu clienta ideal?", h: "Edad, de dónde viene, qué busca, qué le preocupa." },
      { id: "llegan", tipo: "check", t: "¿Cómo te encuentran hoy tus clientas?", o: ["Instagram", "Me recomienda otra clienta", "Google o Google Maps", "Facebook", "Pasan por el gabinete"], otro: true },
      { id: "pregwa", tipo: "area", t: "¿Qué te preguntan siempre por WhatsApp?", h: "Así la página lo contesta antes y te ahorra mensajes." }
    ]},
    { t: "La demo", i: "Contame qué te gustó y qué cambiarías. Sé sincera: es tu página.", q: [
      { id: "gusto", tipo: "area", t: "¿Qué es lo que más te gustó de la demo?" },
      { id: "nogusto", tipo: "area", t: "¿Hay algo que no te gustó o que harías distinto?" },
      { id: "colores", tipo: "radio", t: "Los colores (malva y rosa, como tu logo)", o: ["Me encantan, así quedan", "Más claros y suaves", "Más fuertes, con más contraste", "Quiero otros colores"], otro: true },
      { id: "estilo", tipo: "radio", t: "El estilo general", o: ["Elegante y delicado, como está", "Más moderno y minimalista", "Más cálido y cercano"], otro: true },
      { id: "fotos", tipo: "radio", t: "Las fotos de la página", h: "Las de la demo son de muestra.", o: ["Tengo fotos mías y del gabinete", "Puedo sacarlas con el celular (Mirko me pasa tips)", "Quiero una sesión de fotos profesional", "Usemos fotos de muestra por ahora"] },
      { id: "refs", tipo: "area", t: "¿Hay alguna página o Instagram que te guste cómo se ve?", h: "Pegá el link o escribí el nombre." }
    ]},
    { t: "El orden de tu página", i: "La portada va siempre arriba. El resto lo ordenás vos, y podés ocultar lo que no quieras.", q: [
      { id: "secciones", tipo: "orden", ocultar: true, t: "Ordená las secciones como te gustaría verlas", h: "Las flechas suben o bajan cada sección. El ojito la oculta de la página.",
        items: ["Depilación láser", "Precios y calculadora de zonas", "Cuidado de la piel (Cristal Skin y skin care)", "Tienda Siluma", "Turnos online", "Sobre mí", "Reseñas de Google", "Preguntas frecuentes", "Contacto y mapa"] },
      { id: "primero", tipo: "radio", t: "Apenas entran, ¿qué querés que hagan primero?", o: ["Reservar un turno", "Ver los precios", "Escribirme por WhatsApp", "Mirar la tienda Siluma"] },
      { id: "falta_sec", tipo: "area", t: "¿Falta alguna sección?" }
    ]},
    { t: "Tratamientos y precios", i: "Revisemos lo que ofrecés y cómo se muestra.", q: [
      { id: "trat_ok", tipo: "radio", t: "¿La lista de tratamientos de la demo está completa?", o: ["Sí, está completa", "Falta alguno", "Sobra alguno"] },
      { id: "trat_cambios", tipo: "area", t: "¿Qué tratamientos agregarías o sacarías?", h: "Si podés, con duración y precio." },
      { id: "precios", tipo: "radio", t: "¿Mostramos los precios en la página?", o: ["Sí, todos", "Solo \"desde $…\"", "No, que consulten por WhatsApp"] },
      { id: "desc", tipo: "radio", t: "Descuentos por zonas (10, 20, 30 y 35%) y 10% extra en efectivo", o: ["Están bien así", "Cambiaron"], otro: true, otroT: "¿Cuáles son ahora?" },
      { id: "aparatos", tipo: "area", t: "¿Querés contar algo de tu aparatología?", h: "Cristal 3D Plus, Body Health: por qué es mejor, certificaciones, para qué pieles sirve." }
    ]},
    { t: "Tienda Siluma", i: "Cómo querés vender tus productos.", q: [
      { id: "tienda", tipo: "radio", t: "¿Qué tan importante es la tienda para vos?", o: ["Mucho: quiero vender más online", "Es un complemento de los tratamientos", "Prefiero solo mostrar el catálogo, sin carrito"] },
      { id: "entrega", tipo: "check", t: "¿Cómo entregás los productos?", o: ["Retiro en el gabinete", "Envío dentro de Viedma", "Envío a otras ciudades"], otro: true },
      { id: "pago", tipo: "check", t: "¿Cómo te pueden pagar?", o: ["Efectivo", "Transferencia", "Mercado Pago", "Tarjeta"] },
      { id: "kits", tipo: "radio", t: "¿Armamos rutinas o kits?", h: "Por ejemplo \"Rutina piel grasa\" con 3 productos y un precio especial.", o: ["Sí", "Más adelante", "No"] },
      { id: "destacar", tipo: "area", t: "¿Qué productos querés destacar? ¿Hay alguno que ya no vendas o que falte?" }
    ]},
    { t: "Turnos y atención", i: "Cómo querés que funcionen tus turnos online con Agendame.", q: [
      { id: "online", tipo: "check", t: "¿Qué se puede reservar online sin escribirte?", o: ["Láser 1 zona", "Láser 2 o 3 zonas", "Láser 4 o más zonas", "Cristal Skin", "Asesoramiento skin care", "Consulta"] },
      { id: "sabados", tipo: "radio", t: "Los sábados", o: ["Turnos online como cualquier día", "Solo con cita previa por WhatsApp"] },
      { id: "sena", tipo: "radio", t: "¿Pedimos seña para reservar?", h: "Se paga por Mercado Pago y va directo a tu cuenta.", o: ["No", "Sí, para todos los turnos", "Solo para los tratamientos largos", "Lo vemos más adelante"], otro: true, otroT: "¿De cuánto?" },
      { id: "cancela", tipo: "radio", t: "Tus clientas pueden cancelar o cambiar el turno solas hasta", o: ["24 h antes", "48 h antes", "12 h antes"] },
      { id: "record", tipo: "radio", t: "El recordatorio por WhatsApp, ¿cuándo?", o: ["El día anterior", "El mismo día a la mañana", "Los dos"] },
      { id: "reservo", tipo: "radio", t: "¿Qué hacemos con Reservo?", o: ["Lo dejo cuando Agendame ande bien", "Lo uso un tiempo en paralelo", "Lo charlamos"] }
    ]},
    { t: "Las fichas de tus clientas", i: "Las fichas van a estar dentro de tu Agendame, unidas a los turnos y en privado: solo las ves vos. Contame cómo trabajás hoy, así las armo a tu medida. No me pases datos de ninguna clienta, solo cómo usás las fichas.", q: [
      { id: "f_uso", tipo: "check", t: "¿Para qué usás las fichas?", o: ["Saber qué zonas y cuántas sesiones lleva cada clienta", "Anotar los parámetros del equipo en cada sesión", "Ver la evolución con fotos", "Tener a mano alergias, medicación y contraindicaciones", "Guardar el consentimiento firmado", "Recordar qué productos Siluma le recomendé", "Saber cuándo le toca volver"], otro: true },
      { id: "f_datos", tipo: "check", t: "¿Qué datos anotás en cada ficha?", h: "Marcá todos los que uses.", o: ["Fecha de nacimiento", "Fototipo o tipo de piel", "Zonas tratadas", "Parámetros por sesión (energía, fluencia, spot)", "Cantidad de sesiones hechas", "Alergias y medicación", "Embarazo o lactancia", "Enfermedades o tratamientos de la piel", "Fotos de antes y después", "Rutina y productos que usa", "Observaciones de cada sesión", "Pagos o señas de cada sesión"], otro: true },
      { id: "f_cuantas", tipo: "radio", t: "¿Cuántas fichas tenés hoy en Reservo, más o menos?", o: ["Menos de 50", "50 a 200", "200 a 500", "Más de 500", "No sé"] },
      { id: "f_migrar", tipo: "radio", t: "¿Querés pasar tus fichas de Reservo a Agendame?", o: ["Sí, todas", "Solo las de las clientas que siguen viniendo", "Prefiero empezar de cero", "No sé si Reservo deja descargarlas"] },
      { id: "f_quien", tipo: "radio", t: "¿Quién completa y mira las fichas?", o: ["Solo yo", "Yo y mi equipo, todas ven todo", "Cada una ve solo las de sus clientas"] },
      { id: "f_cuando", tipo: "radio", t: "¿Cuándo completás la ficha?", o: ["Durante la sesión, desde el celular", "Después de la sesión, en la compu", "Un poco y un poco"] },
      { id: "f_previo", tipo: "radio", t: "¿Te serviría que la clienta nueva complete sus datos antes de venir?", h: "Desde el celular: datos, alergias y medicación, y que firme el consentimiento. Vos lo encontrás ya cargado en su ficha.", o: ["Sí, me ahorraría mucho tiempo", "Tal vez", "No, prefiero hacerlo yo en la primera sesión"] },
      { id: "f_fotos", tipo: "radio", t: "¿Sacás fotos de antes y después?", o: ["Sí, siempre", "A veces", "No"] },
      { id: "f_consent", tipo: "radio", t: "¿Hacés firmar un consentimiento?", o: ["Sí, en papel", "Sí, digital", "No"] },
      { id: "f_aviso", tipo: "radio", t: "¿Te sirve que el sistema te avise cuándo le toca la próxima sesión a cada clienta?", h: "Por ejemplo, a los 30 o 45 días del último láser, para mandarle un mensaje.", o: ["Sí", "No", "Lo pensamos"] },
      { id: "f_reservo", tipo: "area", t: "¿Qué te gusta y qué no de las fichas de Reservo? ¿Qué te falta?", h: "Si podés, mandame por WhatsApp una captura de una ficha vacía, sin datos de clientas." }
    ]},
    { t: "Mejoras posibles", i: "Todo lo que se le puede sumar a tu página. Marcá cada una: algunas entran ahora y otras pueden ser una segunda etapa. Yo te digo cuáles.", q: [
      { id: "mejoras", tipo: "prioridad", t: "¿Qué te gustaría sumar?", items: [
        ["promos", "Promos del mes destacadas", "Un aviso arriba y una sección con tus promos, con fecha de fin."],
        ["antes", "Galería de antes y después", "Fotos de resultados, con permiso de tus clientas."],
        ["gift", "Gift card", "Para regalar un tratamiento o un producto. Se pide por WhatsApp."],
        ["packs", "Packs de sesiones", "Por ejemplo, 6 sesiones de láser con un precio especial."],
        ["test", "Test de piel", "Unas preguntas cortas que recomiendan la rutina Siluma ideal."],
        ["cuidados", "Cuidados antes y después de la sesión", "Una página con las indicaciones, para mandar por WhatsApp."],
        ["blog", "Consejos de cuidado de la piel", "Notas cortas que también ayudan a aparecer en Google."],
        ["reels", "Tus reels de Instagram en la página", "Los videos que ya hacés, dentro de tu web."],
        ["mp", "Pago online en la tienda", "Que paguen los productos con Mercado Pago al hacer el pedido."],
        ["puntos", "Beneficios para las que vuelven", "Puntos o sellos: a la quinta sesión, un regalo."],
        ["difusion", "Novedades por WhatsApp", "Avisar promos y productos nuevos a tus clientas."],
        ["zonas", "Una página por zona de láser", "Por ejemplo \"Depilación láser de axilas en Viedma\", para aparecer en Google."],
        ["hombres", "Sección para hombres", "Depilación láser masculina, si la hacés."]
      ]},
      { id: "mejora_otra", tipo: "area", t: "¿Se te ocurre otra cosa que te gustaría tener?" }
    ]},
    { t: "Prioridades", i: "Si hay que elegir, ¿qué va primero?", q: [
      { id: "top3", tipo: "trio", t: "Si el día del lanzamiento solo pudieran estar listas 3 cosas, ¿cuáles serían?", h: "En orden: la 1 es la más importante." },
      { id: "cuando", tipo: "radio", t: "¿Para cuándo te gustaría tenerla?", o: ["Lo antes posible", "Antes de Navidad", "Antes de fin de año", "En enero, sin apuro"] },
      { id: "panel", tipo: "radio", t: "¿Quién va a usar el panel para cambiar precios y promos?", o: ["Yo", "Alguien de mi equipo", "Prefiero que lo haga Mirko"] }
    ]},
    { t: "Tus datos para la página", i: "Lo que va escrito en la página.", q: [
      { id: "nombre", tipo: "text", t: "¿Cómo querés que aparezca el nombre?", ph: "Virginia Adami · Centro de Estética" },
      { id: "dominio", tipo: "radio", t: "¿Qué dirección web te gusta?", o: ["esteticavirginiaadami.com.ar", "virginiaadami.com.ar"], otro: true, otroT: "¿Cuál?" },
      { id: "historia", tipo: "area", t: "Contame tu historia", h: "Formación, cursos, cómo empezaste, por qué elegiste esto. Con esto armo \"Sobre mí\"." },
      { id: "equipo", tipo: "area", t: "¿Trabajás sola o con más gente?", h: "Nombres y qué hace cada una, si querés que aparezcan." },
      { id: "redes", tipo: "area", t: "Tus redes", h: "Links de Instagram, Facebook, TikTok." },
      { id: "email", tipo: "text", t: "Email de contacto (si querés que aparezca)", inType: "email" },
      { id: "llegar", tipo: "area", t: "¿Cómo se llega al gabinete?", h: "Entre qué calles, si hay estacionamiento, timbre o piso." },
      { id: "material", tipo: "check", t: "¿Qué me podés mandar?", o: ["Logo en buena calidad", "Fotos tuyas", "Fotos del gabinete", "Fotos de la aparatología", "Certificados o diplomas", "Videos o reels"] }
    ]},
    { t: "Para cerrar", i: "Último paso antes de mandármelo.", q: [
      { id: "mas", tipo: "area", t: "¿Algo más que quieras contarme o pedirme?" }
    ]}
  ];

  if (CFG.otroSiempre) PASOS.forEach(function (p) { p.q.forEach(function (q) { if (q.tipo === "radio" || q.tipo === "check") q.otro = true; }); });

  /* ---------- estado ---------- */
  var A = {};
  try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { A = {}; }
  var paso = typeof A._paso === "number" ? A._paso : 0;
  var $ = function (id) { return document.getElementById(id); };
  var savedT;
  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  function guardar() {
    A._paso = paso;
    try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {}
    $("saved").textContent = "Guardado ✓";
    clearTimeout(savedT); savedT = setTimeout(function () { $("saved").textContent = ""; }, 1600);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- render ---------- */
  function ordenVal(q) {
    var v = A[q.id];
    if (!Array.isArray(v) || v.length !== q.items.length) v = q.items.map(function (t) { return { t: t, on: true }; });
    return v;
  }
  function campoOtro(q) {
    return '<input class="in otro" data-otro="' + q.id + '" placeholder="' + esc(q.otroT || "Contame cuál") + '" value="' + esc(A[q.id + "_otro"] || "") + '">';
  }
  function valQ(q) {
    var v = A[q.id];
    if (v === undefined && q.def) v = q.def.slice ? q.def.slice() : q.def;
    if (q.tipo === "filas" && !Array.isArray(v)) v = (q.ej || [["", ""]]).map(function (r) { return [r[0], r[1] || ""]; });
    return v;
  }
  function htmlQ(q) {
    var head = '<span class="q__t">' + esc(q.t) + "</span>" + (q.h ? '<span class="q__h">' + esc(q.h) + "</span>" : "");
    var v = valQ(q);
    if (q.tipo === "html") return '<div class="q q--html">' + (q.t ? head : "") + q.html + "</div>";
    if (q.tipo === "min") {
      var mv = v || {};
      return '<div class="q" role="group" aria-label="' + esc(q.t) + '">' + head + '<div class="mins">' + q.items.map(function (it) {
        return '<label class="mins__row"><span>' + esc(it) + '</span><span class="mins__in"><input class="in" type="number" inputmode="numeric" min="0" max="300" step="5" data-min="' + q.id + '" data-k="' + esc(it) + '" value="' + esc(mv[it] || "") + '" aria-label="Minutos de ' + esc(it) + '"><small>min</small></span></label>';
      }).join("") + "</div></div>";
    }
    if (q.tipo === "filas") {
      return '<div class="q" role="group" aria-label="' + esc(q.t) + '">' + head + '<div class="filas">' + v.map(function (r, i) {
        return '<div class="filas__row"><input class="in" data-fila="' + q.id + '" data-i="' + i + '" data-c="0" placeholder="' + esc(q.cols[0]) + '" value="' + esc(r[0]) + '" aria-label="' + esc(q.cols[0]) + " " + (i + 1) + '">' +
          '<span class="mins__in"><input class="in" type="number" inputmode="numeric" min="0" max="300" step="5" data-fila="' + q.id + '" data-i="' + i + '" data-c="1" placeholder="' + esc(q.cols[1]) + '" value="' + esc(r[1]) + '" aria-label="' + esc(q.cols[1]) + " " + (i + 1) + '"><small>min</small></span>' +
          '<button type="button" class="ib" data-del="' + q.id + '" data-i="' + i + '" aria-label="Sacar esta fila">×</button></div>';
      }).join("") + '</div><button type="button" class="btn btn--ghost btn--add" data-add="' + q.id + '">+ ' + esc(q.add || "Agregar otro") + "</button></div>";
    }
    if (q.tipo === "text") return '<label class="q">' + head + '<input class="in" type="' + (q.inType || "text") + '" data-q="' + q.id + '" placeholder="' + esc(q.ph || "") + '" value="' + esc(v || "") + '"></label>';
    if (q.tipo === "area") return '<label class="q">' + head + '<textarea class="ta" data-q="' + q.id + '">' + esc(v || "") + "</textarea></label>";
    if (q.tipo === "radio" || q.tipo === "check") {
      var multi = q.tipo === "check", sel = multi ? (v || []) : v;
      var ops = q.o.concat(q.otro && !q.otroT ? ["Otro"] : []).map(function (o) {
        var on = multi ? sel.indexOf(o) > -1 : sel === o;
        return '<label class="opt"><input type="' + (multi ? "checkbox" : "radio") + '" name="' + q.id + '" value="' + esc(o) + '"' + (on ? " checked" : "") + "><span>" + esc(o) + "</span></label>";
      }).join("");
      var corto = q.o.length >= 4 && q.o.every(function (o) { return o.length <= 24; });
      return '<fieldset class="q"><legend>' + head + '</legend><div class="opts' + (corto ? " opts--2" : "") + '">' + ops + "</div>" + (q.otro ? campoOtro(q) : "") + "</fieldset>";
    }
    if (q.tipo === "orden") {
      var items = ordenVal(q);
      var lis = items.map(function (it, i) {
        return '<li class="' + (it.on ? "" : "off") + '"><span class="ord__n">' + (i + 1) + '</span><span class="ord__t">' + esc(it.t) + "</span>" +
          (q.ocultar ? '<button type="button" class="eye" data-sw="' + q.id + '" data-i="' + i + '" aria-pressed="' + (!it.on) + '" aria-label="' + (it.on ? "Ocultar " : "Mostrar ") + esc(it.t) + '" title="' + (it.on ? "Ocultar" : "Mostrar") + '">' + (it.on ? EYE : EYE_OFF) + "</button>" : "") +
          '<span class="ord__mv"><button type="button" class="ib" data-up="' + q.id + '" data-i="' + i + '" aria-label="Subir"' + (i === 0 ? " disabled" : "") + ">▲</button>" +
          '<button type="button" class="ib" data-down="' + q.id + '" data-i="' + i + '" aria-label="Bajar"' + (i === items.length - 1 ? " disabled" : "") + ">▼</button></span></li>";
      }).join("");
      return '<div class="q" role="group" aria-label="' + esc(q.t) + '">' + head + '<ol class="ord">' + lis + "</ol></div>";
    }
    if (q.tipo === "prioridad") {
      var pv = v || {};
      var CH = [["ya", "Sí, ya", ""], ["luego", "Más adelante", "s-luego"], ["no", "No", "s-no"]];
      var its = q.items.map(function (it) {
        return '<div class="pri__it' + (pv[it[0]] === "ya" ? " is-ya" : "") + '"><span class="pri__t">' + esc(it[1]) + '</span><span class="pri__d">' + esc(it[2]) + '</span><div class="seg" role="group" aria-label="' + esc(it[1]) + '">' +
          CH.map(function (c) { return '<button type="button" class="' + c[2] + '" data-pri="' + q.id + '" data-k="' + it[0] + '" data-v="' + c[0] + '" aria-pressed="' + (pv[it[0]] === c[0]) + '">' + c[1] + "</button>"; }).join("") +
          "</div></div>";
      }).join("");
      return '<div class="q">' + head + '<div class="pri">' + its + "</div></div>";
    }
    if (q.tipo === "trio") {
      var tv = v || ["", "", ""];
      return '<div class="q">' + head + '<div class="trio">' + [0, 1, 2].map(function (i) {
        return '<div class="trio__row"><b>' + (i + 1) + '</b><input class="in" data-trio="' + q.id + '" data-i="' + i + '" aria-label="Prioridad ' + (i + 1) + '" value="' + esc(tv[i] || "") + '"></div>';
      }).join("") + "</div></div>";
    }
    return "";
  }

  function mostrar() {
    var total = PASOS.length;
    $("intro").hidden = true;
    if (paso >= total) {
      $("form").hidden = true; $("end").hidden = false;
      var txt = resumen();
      $("summary").innerHTML = esc(txt).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
      $("sendWa").href = "https://wa.me/" + WA_MIRKO + "?text=" + encodeURIComponent(txt);
      $("barFill").style.width = "100%";
      $("topStep").hidden = false; $("topStep").textContent = "Listo ✓";
    } else {
      var p = PASOS[paso];
      $("end").hidden = true; $("form").hidden = false;
      $("stepN").textContent = "Paso " + (paso + 1) + " de " + total;
      $("topStep").hidden = false; $("topStep").textContent = (paso + 1) + " / " + total;
      $("stepT").textContent = p.t;
      $("stepI").textContent = p.i;
      $("stepQ").innerHTML = p.q.map(htmlQ).join("");
      $("prev").disabled = paso === 0;
      $("next").textContent = paso === total - 1 ? "Ver mis respuestas" : "Siguiente";
      $("barFill").style.width = Math.round((paso / total) * 100) + "%";
    }
    window.scrollTo(0, 0);
  }

  /* ---------- eventos ---------- */
  var form = $("form");
  function qDe(id) { return PASOS[paso].q.filter(function (x) { return x.id === id; })[0]; }
  function repintar(sel) {
    var y = window.scrollY; $("stepQ").innerHTML = PASOS[paso].q.map(htmlQ).join(""); window.scrollTo(0, y);
    var el = sel && form.querySelector(sel); if (el) el.focus();
  }
  form.addEventListener("input", function (e) {
    var t = e.target;
    if (t.dataset.q) A[t.dataset.q] = t.value;
    else if (t.dataset.otro) A[t.dataset.otro + "_otro"] = t.value;
    else if (t.dataset.min) { var m = A[t.dataset.min] || {}; m[t.dataset.k] = t.value; A[t.dataset.min] = m; }
    else if (t.dataset.fila) { var fq = qDe(t.dataset.fila), fv = valQ(fq); fv[+t.dataset.i][+t.dataset.c] = t.value; A[fq.id] = fv; }
    else if (t.dataset.trio) { var a = A[t.dataset.trio] || ["", "", ""]; a[+t.dataset.i] = t.value; A[t.dataset.trio] = a; }
    else if (t.type === "radio") A[t.name] = t.value;
    else if (t.type === "checkbox") A[t.name] = [].map.call(form.querySelectorAll('input[name="' + t.name + '"]:checked'), function (x) { return x.value; });
    guardar();
  });
  form.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var d = b.dataset, q, v, i;
    if (d.up || d.down || d.sw) {
      var id = d.up || d.down || d.sw;
      q = PASOS[paso].q.filter(function (x) { return x.id === id; })[0];
      v = ordenVal(q); i = +d.i;
      if (d.up && i > 0) v.splice(i - 1, 0, v.splice(i, 1)[0]);
      if (d.down && i < v.length - 1) v.splice(i + 1, 0, v.splice(i, 1)[0]);
      if (d.sw) v[i].on = !v[i].on;
      A[id] = v; guardar();
      var y = window.scrollY; $("stepQ").innerHTML = PASOS[paso].q.map(htmlQ).join(""); window.scrollTo(0, y);
      var again = form.querySelector('[data-' + (d.up ? "up" : d.down ? "down" : "sw") + '="' + id + '"][data-i="' + (d.up ? i - 1 : d.down ? i + 1 : i) + '"]');
      if (again && !again.disabled) again.focus();
    } else if (d.add || d.del) {
      q = qDe(d.add || d.del); v = valQ(q);
      if (d.add) v.push(["", ""]); else v.splice(+d.i, 1);
      if (!v.length) v.push(["", ""]);
      A[q.id] = v; guardar();
      repintar(d.add ? '[data-fila="' + q.id + '"][data-i="' + (v.length - 1) + '"][data-c="0"]' : '[data-add="' + q.id + '"]');
    } else if (d.pri) {
      v = A[d.pri] || {};
      v[d.k] = v[d.k] === d.v ? undefined : d.v;
      A[d.pri] = v; guardar();
      [].forEach.call(form.querySelectorAll('[data-pri="' + d.pri + '"][data-k="' + d.k + '"]'), function (c) { c.setAttribute("aria-pressed", v[d.k] === c.dataset.v); });
      b.closest(".pri__it").classList.toggle("is-ya", v[d.k] === "ya");
    }
  });
  $("start").addEventListener("click", function () { mostrar(); guardar(); });
  $("next").addEventListener("click", function () { paso++; guardar(); mostrar(); });
  $("prev").addEventListener("click", function () { if (paso > 0) { paso--; guardar(); mostrar(); } });
  $("back").addEventListener("click", function () { paso = PASOS.length - 1; guardar(); mostrar(); });
  $("print").addEventListener("click", function () { window.print(); });
  $("copy").addEventListener("click", function () {
    var txt = resumen();
    var ok = function () { $("copied").textContent = "Copiado. Pegalo en un WhatsApp para Mirko."; };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, function () { $("copied").textContent = "No se pudo copiar: mandalo con el botón de WhatsApp."; });
  });

  /* ---------- resumen ---------- */
  function resumen() {
    var out = ["*" + TITULO + "*"];
    PASOS.forEach(function (p, n) {
      var lineas = [];
      p.q.forEach(function (q) {
        var v = valQ(q), r = "";
        if (q.tipo === "html") return;
        if (q.tipo === "min") r = q.items.filter(function (it) { return v && String(v[it] || "").trim(); }).map(function (it) { return "\n  " + it + ": " + v[it] + " min"; }).join("");
        else if (q.tipo === "filas") r = v.filter(function (x) { return x[0].trim() && String(x[1]).trim(); }).map(function (x) { return "\n  " + x[0].trim() + ": " + x[1] + " min"; }).join("") +
          (A[q.id] === undefined ? [] : v).filter(function (x) { return x[0].trim() && !String(x[1]).trim(); }).map(function (x) { return "\n  " + x[0].trim() + ": (sin tiempo)"; }).join("");
        else if (q.tipo === "text" || q.tipo === "area") r = (v || "").trim();
        else if (q.tipo === "radio") r = v || "";
        else if (q.tipo === "check") r = (v || []).join(", ");
        else if (q.tipo === "orden") {
          if (Array.isArray(v)) {
            var on = v.filter(function (x) { return x.on; }).map(function (x, i) { return (i + 1) + ". " + x.t; });
            var off = v.filter(function (x) { return !x.on; }).map(function (x) { return x.t; });
            r = "\n" + on.join("\n") + (off.length ? "\nOcultar: " + off.join(", ") : "");
          }
        } else if (q.tipo === "prioridad") {
          var pv = v || {}, g = { ya: [], luego: [], no: [] };
          q.items.forEach(function (it) { if (pv[it[0]]) g[pv[it[0]]].push(it[1]); });
          r = [g.ya.length ? "\n✅ Ya: " + g.ya.join(", ") : "", g.luego.length ? "\n⏳ Más adelante: " + g.luego.join(", ") : "", g.no.length ? "\n✖️ No: " + g.no.join(", ") : ""].join("");
        } else if (q.tipo === "trio") {
          r = (v || []).map(function (x, i) { return x && x.trim() ? "\n" + (i + 1) + ". " + x.trim() : ""; }).join("");
        }
        var otro = (A[q.id + "_otro"] || "").trim();
        if (otro) r = r ? r + " (" + otro + ")" : otro;
        if (r) lineas.push("• " + q.t + ": " + r);
      });
      if (lineas.length) out.push("", "*" + (n + 1) + ". " + p.t + "*", lineas.join("\n"));
    });
    if (out.length === 1) out.push("", "(Todavía no contesté nada)");
    return out.join("\n");
  }

  if (A._paso !== undefined && Object.keys(A).length > 1) {
    $("start").textContent = "Seguir donde dejé";
  }
})();
