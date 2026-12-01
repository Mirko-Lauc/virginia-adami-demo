/* =========================================================
   VIRGINIA ADAMI · CENTRO DE ESTÉTICA (DEMO)
   Precios tomados de la lista de depilación láser.
   ========================================================= */
(function () {
  "use strict";

  var WA = "542920523672";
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

  calc();
})();
