/* =========================================================
   VIRGINIA ADAMI · CENTRO DE ESTÉTICA (DEMO)
   Precios tomados de la lista de depilación láser.
   ========================================================= */
(function () {
  "use strict";

  var WA = "5492920523672";
  var MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Dr. Baraja 227, Viedma, Río Negro");

  // Turnos online con Agendame. "id" = id del tratamiento en Agendame (abre la reserva con ese tratamiento elegido).
  var AGENDA = "https://virginiaadami.agendameturnos.com";
  var TURNOS = [
    { key: "laser1", nombre: "Depilación láser · 1 zona", dur: "20 min", precio: "Según la zona", id: "7dcd23af-6450-4fcc-a59d-b4634c90875e" },
    { key: "laser2", nombre: "Depilación láser · 2 o 3 zonas", dur: "40 min", precio: "10% a 20% off", id: "e9398642-2b83-4a4d-be1c-51c7881666a3" },
    { key: "laser4", nombre: "Depilación láser · 4 zonas o más", dur: "60 min", precio: "30% a 35% off", id: "6cdaa356-5e7d-4661-9589-63157a81c116" },
    { key: "cristal", nombre: "Cristal Skin", dur: "60 min", precio: "$45.000", id: "71e8add8-8dd7-4659-b210-ba2aac3f802d" },
    { key: "skincare", nombre: "Asesoramiento skin care", dur: "45 min", precio: "Consultar", id: "69fe0e82-e080-4222-862f-33787a9f1eec" },
    { key: "consulta", nombre: "Consulta y evaluación", dur: "20 min", precio: "Consultar", id: "bad37119-fc1b-451e-a35c-fce1574a8703" }
  ];

  var GRUPOS = [
    { nombre: "Rostro", zonas: [["Rostro completo", 24000], ["Bozo y mentón", 19000]] },
    { nombre: "Tronco", zonas: [["Axilas", 19000], ["Abdomen", 26000], ["Hombros", 18000], ["Espalda", 34000], ["Media espalda", 24000], ["Pecho", 28000]] },
    { nombre: "Extremidades superiores", zonas: [["Brazo completo", 27000], ["Medio brazo", 18000]] },
    { nombre: "Pelvis", zonas: [["Cavado completo", 28000], ["Cavado simple", 24000], ["Glúteos", 20000]] },
    { nombre: "Extremidades inferiores", zonas: [["Media pierna alta", 32000], ["Media pierna baja", 28000], ["Piernas completas", 46000]] },
    { nombre: "Otras", zonas: [["Zonas pequeñas", 15000]] }
  ];
  var DESC = { 2: 10, 3: 20, 4: 30 }; // 5 o más: 35

  // Horarios: 0 domingo ... 6 sábado. [apertura, cierre] en horas.
  var HORARIOS = {
    1: [12, 20], 2: [9, 17], 3: [12, 20], 4: [9, 17], 5: [9, 17], 6: [9, 14]
  };
  var HOR_TXT = [
    ["Lunes y miércoles", "12:00 a 20:00 h", [1, 3]],
    ["Martes, jueves y viernes", "9:00 a 17:00 h", [2, 4, 5]],
    ["Sábados", "9:00 a 14:00 h", [6]],
    ["Domingos", "Cerrado", [0]]
  ];

  var RESENAS = [
    { autor: "Lucía M.", texto: "Excelente atención, Virginia te explica todo con mucha paciencia. Ya en la tercera sesión se notaba un montón." },
    { autor: "Florencia R.", texto: "Hice piernas completas y axilas. Las sesiones son rápidas y el lugar es súper cálido y limpio." },
    { autor: "Camila B.", texto: "Me armó una rutina de skin care a medida y mi piel cambió muchísimo. ¡La recomiendo siempre!" }
  ];

  var FAQ = [
    ["¿Duele la depilación láser?", "La mayoría siente un leve calor o un pequeño pinchazo. El equipo tiene sistema de enfriamiento, así que es muy tolerable. En la primera consulta probamos juntas cómo lo sentís."],
    ["¿Cuántas sesiones voy a necesitar?", "Depende de cada piel, del tipo de vello y de la zona. En la consulta evaluamos tu caso y te digo una cantidad aproximada."],
    ["¿Cada cuánto tengo que ir?", "Al principio las sesiones se espacian unas semanas, y después cada vez más, a medida que el vello va saliendo menos."],
    ["¿Qué tengo que hacer antes de la sesión?", "Venir con la zona rasurada con maquinita (no con cera ni pinza), sin cremas ni perfumes, y evitar el sol fuerte los días previos."],
    ["¿Se puede hacer en verano?", "Sí, con algunos cuidados: protector solar todos los días y evitar exponer la zona al sol justo antes y después de la sesión."],
    ["¿Cómo funcionan los descuentos?", "Si combinás zonas en la misma sesión tenés 10% con 2 zonas, 20% con 3, 30% con 4 y 35% con 5 o más. Pagando en efectivo sumás un 10% más."]
  ];

  var ICONS = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + Math.round(n).toLocaleString("es-AR"); };
  var waLink = function (t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); };
  function toast(t) { var el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("show"); }, 2600); }

  /* ---------- Menú, links, íconos ---------- */
  var menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }); });
  $$(".js-wa").forEach(function (a) { a.href = waLink(a.dataset.msg || "Hola Virginia"); a.target = "_blank"; a.rel = "noopener"; });
  $(".wa-float").innerHTML = ICONS.wa;
  $$(".ico").forEach(function (s) { s.innerHTML = ICONS[s.dataset.i] || ""; });
  $("#mapBtn").href = MAP;

  /* ---------- Horarios ---------- */
  var hoy = new Date().getDay();
  ["#hoursList", "#hoursList2"].forEach(function (sel) {
    $(sel).innerHTML = HOR_TXT.map(function (h) {
      return '<li' + (h[2].indexOf(hoy) > -1 ? ' class="today"' : "") + "><b>" + h[0] + "</b><span>" + h[1] + "</span></li>";
    }).join("");
  });

  /* ---------- Calculadora de precios ---------- */
  var elegidas = [];
  $("#zones").innerHTML = GRUPOS.map(function (g) {
    return '<div class="zgroup"><h3>' + g.nombre + "</h3>" + g.zonas.map(function (z) {
      return '<label class="zone"><input type="checkbox" value="' + z[0] + '" data-p="' + z[1] + '"><span class="zone__box"></span><span class="zone__name">' + z[0] + '</span><span class="zone__price">' + money(z[1]) + "</span></label>";
    }).join("") + "</div>";
  }).join("");

  function pct(n) { return n >= 5 ? 35 : (DESC[n] || 0); }

  function calc() {
    elegidas = $$("#zones input:checked").map(function (i) { return { nombre: i.value, precio: +i.dataset.p }; });
    var n = elegidas.length;
    var sub = elegidas.reduce(function (a, z) { return a + z.precio; }, 0);
    var p = pct(n), d = sub * p / 100;
    var cash = $("#cash").checked, c = cash ? (sub - d) * 0.10 : 0;
    var total = sub - d - c;
    $("#calcList").innerHTML = n ? elegidas.map(function (z) { return "<li>" + z.nombre + "</li>"; }).join("") : '<li class="empty">Todavía no elegiste zonas.</li>';
    $("#cSub").textContent = money(sub);
    $("#cDiscRow").hidden = !p;
    $("#cDiscLbl").textContent = "Descuento " + n + " zonas (" + p + "%)";
    $("#cDisc").textContent = "−" + money(d);
    $("#cCashRow").hidden = !(cash && n);
    $("#cCash").textContent = "−" + money(c);
    $("#cTotal").textContent = money(total);
    var hint = "";
    if (n === 0) hint = "Elegí 2 zonas o más y tenés descuento.";
    else if (n < 5) hint = "Sumando 1 zona más llegás al " + pct(n + 1) + "% de descuento.";
    else hint = "¡Tenés el descuento máximo del 35%!";
    if (n && sub - d - c < sub) hint = (d + c > 0 ? "Ahorrás " + money(d + c) + ". " : "") + hint;
    $("#cHint").textContent = hint;
    $("#toBook").disabled = !n;
    return total;
  }
  $("#zones").addEventListener("change", calc);
  $("#cash").addEventListener("change", calc);
  $("#toBook").addEventListener("click", function () {
    var n = elegidas.length;
    var t = turno(n >= 4 ? "laser4" : n >= 2 ? "laser2" : "laser1");
    openBook(t);
    toast("Abrimos tu reserva: " + t.nombre + ". Las zonas se confirman en el gabinete.");
  });

  /* ---------- Turnos online (Agendame) ---------- */
  function turno(k) { return TURNOS.filter(function (t) { return t.key === k; })[0]; }
  function bookUrl(t) { return AGENDA + (t && t.id ? "/?servicio=" + encodeURIComponent(t.id) : ""); }
  function openBook(t) { window.open(bookUrl(t), "_blank", "noopener"); }

  $("#tlist").innerHTML = TURNOS.map(function (t) {
    return '<li><a class="trow js-book" data-t="' + t.key + '"><span class="trow__name">' + t.nombre +
      '<small>' + t.dur + " · " + t.precio + '</small></span><span class="trow__go">Reservar</span></a></li>';
  }).join("");
  $$(".js-book").forEach(function (a) {
    a.href = bookUrl(turno(a.dataset.t)); a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Reseñas y preguntas ---------- */
  $("#reviews").innerHTML = RESENAS.map(function (r) {
    return '<article class="review"><div class="stars" aria-label="5 estrellas">★★★★★</div><p>“' + r.texto + "”</p><small>" + r.autor + " · Google</small></article>";
  }).join("");
  $("#faq").innerHTML = FAQ.map(function (f, i) {
    return "<details" + (i === 0 ? " open" : "") + "><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>";
  }).join("");

  /* ---------- Tienda Siluma ----------
     Productos de uso en casa del vademécum oficial de Siluma.
     "precio": número en pesos, o null para "Consultar precio" (se completa con su lista). */
  var CATS = [
    { key: "todos", nombre: "Todos", desc: "Toda la línea de Siluma para usar en casa. Tocá una necesidad para ver solo lo que te sirve." },
    { key: "limpieza", nombre: "Limpieza", desc: "El primer paso de toda rutina: limpiar y desmaquillar sin agredir la piel." },
    { key: "hidratacion", nombre: "Hidratación", desc: "Línea Ultra: hidratación profunda y duradera para rostro, ojos y cuerpo." },
    { key: "antiedad", nombre: "Antiedad", desc: "Para reafirmar y suavizar arrugas en la piel madura." },
    { key: "sensible", nombre: "Piel sensible", desc: "Línea Soothing: calma, descongestiona y repara la piel sensible o irritada." },
    { key: "manchas", nombre: "Manchas y renovación", desc: "Renuevan la piel, emparejan el tono y le devuelven la luminosidad." },
    { key: "grasa", nombre: "Piel grasa y acné", desc: "Regulan el sebo y ayudan a prevenir imperfecciones." },
    { key: "solar", nombre: "Protección solar", desc: "FPS 50+ para todos los días, también en invierno y durante los tratamientos." }
  ];
  var PRODUCTOS = [
    { id: "micellar", nombre: "Micellar Water", tipo: "Agua micelar · Rostro", pres: "200 cc", cats: ["limpieza"], forma: "frasco", txt: "Limpia y desmaquilla en profundidad. Ideal para piel normal, mixta o grasa.", precio: null },
    { id: "milk", nombre: "Cleansing Milk", tipo: "Leche de limpieza · Rostro", pres: "192 cc", cats: ["limpieza", "sensible"], forma: "frasco", txt: "Limpia y desmaquilla dejando la piel suave. Para piel normal a muy seca, incluso sensible.", precio: null },
    { id: "ultra-cream", nombre: "Ultra Hydrating & Energizing Cream", tipo: "Crema hidratante energizante · Rostro", pres: "50 cc", cats: ["hidratacion"], forma: "pote", txt: "Hidratación intensa que dura todo el día y le da energía a la piel apagada.", precio: null },
    { id: "ultra-eye", nombre: "Ultra Smoothing Eye Cream", tipo: "Crema suavizante · Contorno de ojos", pres: "20 cc", cats: ["hidratacion", "antiedad"], forma: "pomo", txt: "Suaviza las líneas de expresión del contorno de ojos.", precio: null },
    { id: "ultra-serum", nombre: "Ultra Regenerating Serum", tipo: "Sérum regenerador · Rostro", pres: "30 cc", cats: ["hidratacion", "antiedad"], forma: "gotero", txt: "Hidrata y estimula el colágeno para una piel más firme.", precio: null },
    { id: "body", nombre: "Hydrating & Emollient Cream", tipo: "Crema hidratante · Cuerpo", pres: "350 cc", cats: ["hidratacion"], forma: "frasco", txt: "Hidratación duradera para el cuerpo. Repara la piel seca.", precio: null },
    { id: "adv-cream", nombre: "Advanced Lifting & Restructuring Cream", tipo: "Crema reafirmante · Rostro", pres: "50 cc", cats: ["antiedad"], forma: "pote", txt: "Reafirma y reestructura la piel madura, con textura liviana.", precio: null },
    { id: "adv-eye", nombre: "Advanced Lifting Eye Cream", tipo: "Crema reafirmante · Contorno de ojos", pres: "20 cc", cats: ["antiedad"], forma: "pomo", txt: "Reafirma y atenúa arrugas, bolsas y ojeras.", precio: null },
    { id: "repair", nombre: "Be Happy & Repair Lotion", tipo: "Loción reparadora · Rostro y cuerpo", pres: "200 cc", cats: ["sensible"], forma: "frasco", txt: "Equilibra, repara y regenera la piel sensibilizada.", precio: null },
    { id: "detox", nombre: "Be Happy & Detox Lotion", tipo: "Loción detox · Rostro y cuerpo", pres: "", cats: ["sensible"], forma: "frasco", txt: "Equilibra, protege y previene los signos del estrés de la piel.", precio: null },
    { id: "s-mask", nombre: "Soothing Light Silky Mask", tipo: "Máscara descongestiva · Rostro", pres: "50 cc", cats: ["sensible"], forma: "pote", txt: "Calma y descongestiona al instante la piel irritada.", precio: null },
    { id: "s-serum", nombre: "Soothing Bio Serum", tipo: "Sérum descongestivo · Rostro", pres: "30 cc", cats: ["sensible"], forma: "gotero", txt: "Reduce el enrojecimiento y cuida la microbiota de la piel sensible.", precio: null },
    { id: "aha", nombre: "AHA Renewing Cream", tipo: "Crema con ácido glicólico 10% · Rostro", pres: "50 g", cats: ["manchas", "antiedad"], forma: "pote", txt: "Renueva, ilumina y suaviza la textura de la piel.", precio: null },
    { id: "glow", nombre: "Renewing Glow Serum", tipo: "Sérum renovador iluminador · Rostro", pres: "30 cc", cats: ["manchas"], forma: "gotero", txt: "Con ácido mandélico: reduce líneas finas, manchas y poros.", precio: null },
    { id: "pha", nombre: "PHA Renewing Serum", tipo: "Sérum renovador con PHA · Rostro", pres: "30 cc", cats: ["manchas", "sensible"], forma: "gotero", txt: "Renueva con suavidad y da luminosidad, incluso en piel sensible.", precio: null },
    { id: "lumiskin", nombre: "Lumiskin", tipo: "Emulsión despigmentante · Rostro", pres: "60 cc", cats: ["manchas"], forma: "pomo", txt: "Aclara las manchas poco a poco y empareja el tono.", precio: null },
    { id: "acne", nombre: "Acne Balance", tipo: "Crema gel seborreguladora · Rostro", pres: "60 cc", cats: ["grasa"], forma: "pomo", txt: "Regula el sebo y ayuda a prevenir brotes en piel grasa.", precio: null },
    { id: "fps-luz", nombre: "Protector solar FPS 50+ Luz Azul", tipo: "Emulsión toque seco · Rostro", pres: "50 g", cats: ["solar"], forma: "pomo", txt: "Protege del sol y de la luz azul de las pantallas. Se absorbe rápido.", precio: null },
    { id: "fps-color", nombre: "Protector solar FPS 50+ Color", tipo: "Con color · Rostro", pres: "50 g", cats: ["solar"], forma: "pomo", txt: "Protege y unifica el tono de la piel.", precio: null },
    { id: "fps-spray", nombre: "Protector solar FPS 50+ Spray", tipo: "Formato spray · Rostro", pres: "60 g", cats: ["solar"], forma: "spray", txt: "Liviano y práctico para reaplicar durante el día.", precio: null }
  ];
  var TINTE = { limpieza: "#DCE9EA", hidratacion: "#DDE4F0", antiedad: "#EBDDE6", sensible: "#E3ECDD", manchas: "#F3E6D3", grasa: "#E1ECE7", solar: "#F5E3CF" };
  var FORMAS = {
    frasco: '<rect x="44" y="14" width="12" height="10" rx="2"/><rect x="38" y="22" width="24" height="8" rx="3"/><rect x="30" y="30" width="40" height="68" rx="10"/>',
    pote: '<rect x="26" y="46" width="48" height="12" rx="4"/><rect x="24" y="56" width="52" height="42" rx="12"/>',
    pomo: '<rect x="40" y="86" width="20" height="12" rx="3"/><path d="M32 18h36l-5 68H37z"/>',
    gotero: '<rect x="45" y="12" width="10" height="16" rx="5"/><rect x="41" y="28" width="18" height="10" rx="2"/><rect x="34" y="38" width="32" height="60" rx="9"/>',
    spray: '<rect x="42" y="14" width="16" height="8" rx="2"/><rect x="46" y="22" width="8" height="8"/><rect x="36" y="30" width="28" height="68" rx="12"/>'
  };
  var TXT_Y = { frasco: 68, pote: 80, pomo: 56, gotero: 72, spray: 68 };
  function prodImg(p) {
    var bg = TINTE[p.cats[0]] || "#EEE";
    return '<svg viewBox="-45 6 190 100" aria-hidden="true"><rect x="-45" width="190" height="110" fill="' + bg + '"/><g fill="#fff" stroke="#A8737B" stroke-width="1.4">' +
      FORMAS[p.forma] + '</g><text x="50" y="' + TXT_Y[p.forma] + '" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="' + (p.forma === "pomo" ? 6.5 : 8) + '" fill="#8E5A63" letter-spacing="1.2">SILUMA</text></svg>';
  }
  var pesos = function (n) { return "$" + n.toLocaleString("es-AR"); };
  var prod = function (id) { return PRODUCTOS.filter(function (p) { return p.id === id; })[0]; };
  var cartData = {};
  try { cartData = JSON.parse(localStorage.getItem("va-pedido") || "{}"); } catch (e) { cartData = {}; }
  var catActual = "todos";

  function qtyHtml(id) {
    return '<span class="qty"><button type="button" data-dec="' + id + '" aria-label="Quitar uno">−</button><span>' + cartData[id] +
      '</span><button type="button" data-add="' + id + '" aria-label="Sumar uno">+</button></span>';
  }
  function renderFilter() {
    $("#shopFilter").innerHTML = CATS.map(function (c) {
      var n = c.key === "todos" ? PRODUCTOS.length : PRODUCTOS.filter(function (p) { return p.cats.indexOf(c.key) > -1; }).length;
      return '<button type="button" class="chip' + (c.key === catActual ? " is-on" : "") + '" data-c="' + c.key + '" aria-pressed="' + (c.key === catActual) + '">' + c.nombre + " <small>" + n + "</small></button>";
    }).join("");
    $("#shopDesc").textContent = CATS.filter(function (c) { return c.key === catActual; })[0].desc;
  }
  function renderGrid() {
    var lista = PRODUCTOS.filter(function (p) { return catActual === "todos" || p.cats.indexOf(catActual) > -1; });
    $("#shopGrid").innerHTML = lista.map(function (p) {
      return '<article class="prod"><div class="prod__img">' + prodImg(p) + '</div><div class="prod__body">' +
        '<p class="prod__type">' + p.tipo + (p.pres ? " · " + p.pres : "") + "</p><h3>" + p.nombre + "</h3><p>" + p.txt + "</p>" +
        '<div class="prod__foot"><b>' + (p.precio ? pesos(p.precio) : "Consultar precio") + "</b>" +
        (cartData[p.id] ? qtyHtml(p.id) : '<button type="button" class="btn btn--primary btn--sm" data-add="' + p.id + '">Agregar</button>') +
        "</div></div></article>";
    }).join("");
  }
  function save() { try { localStorage.setItem("va-pedido", JSON.stringify(cartData)); } catch (e) {} }
  function items() { return Object.keys(cartData).filter(function (id) { return cartData[id] > 0 && prod(id); }); }
  function renderCart() {
    var ids = items(), total = 0, sinPrecio = false, count = 0;
    ids.forEach(function (id) { var p = prod(id); count += cartData[id]; if (p.precio) total += p.precio * cartData[id]; else sinPrecio = true; });
    $("#cartCount").textContent = count;
    $("#cartBtn").hidden = !count;
    $("#cartList").innerHTML = ids.length ? ids.map(function (id) {
      var p = prod(id);
      return '<li><div class="cart__img">' + prodImg(p) + '</div><div class="cart__name"><b>' + p.nombre + "</b><small>" + (p.pres || p.tipo) + "</small></div>" + qtyHtml(id) + "</li>";
    }).join("") : '<li class="cart__empty">Todavía no agregaste productos.</li>';
    $("#cartTotal").textContent = !count ? "" : sinPrecio ? count + (count === 1 ? " producto" : " productos") + " · te confirmo el total por WhatsApp" : "Total: " + pesos(total);
    var msg = "Hola Virginia, quiero hacer este pedido de Siluma:\n" + ids.map(function (id) { var p = prod(id); return "• " + cartData[id] + " x " + p.nombre + (p.pres ? " (" + p.pres + ")" : ""); }).join("\n") +
      "\n¿Me confirmás el precio y cuándo lo puedo retirar?";
    $("#cartSend").href = waLink(msg);
    $("#cartSend").classList.toggle("is-off", !count);
  }
  function refresh() { save(); renderGrid(); renderCart(); }
  function openCart(on) { $("#cart").hidden = !on; document.body.style.overflow = on ? "hidden" : ""; if (on) $(".cart__x").focus(); }

  $("#shopFilter").addEventListener("click", function (e) {
    var b = e.target.closest("[data-c]"); if (!b) return;
    catActual = b.dataset.c; renderFilter(); renderGrid();
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), d = e.target.closest("[data-dec]");
    if (a) {
      var id = a.dataset.add, nuevo = !cartData[id];
      cartData[id] = (cartData[id] || 0) + 1; refresh();
      if (nuevo && a.closest("#shopGrid")) toast("Agregaste " + prod(id).nombre + " a tu pedido");
    }
    if (d) { var k = d.dataset.dec; cartData[k] = Math.max(0, (cartData[k] || 0) - 1); if (!cartData[k]) delete cartData[k]; refresh(); }
    if (e.target.closest("[data-close]")) openCart(false);
  });
  $("#cartBtn").addEventListener("click", function () { openCart(true); });
  $("#cartClear").addEventListener("click", function () { cartData = {}; refresh(); openCart(false); });
  $("#cartSend").addEventListener("click", function (e) { if (!items().length) e.preventDefault(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#cart").hidden) openCart(false); });
  renderFilter(); renderGrid(); renderCart();

  calc();
})();
