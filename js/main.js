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
     Productos y precios del catálogo de WhatsApp de Virginia (diciembre 2026).
     Fotos en img/siluma/<id>.jpg. "precio": número en pesos, o null para "Consultar precio". */
  var CATS = [
    { key: "todos", nombre: "Todos", desc: "Los productos Siluma que tengo en el centro. Tocá una categoría para ver solo lo que buscás." },
    { key: "limpieza", nombre: "Limpieza", desc: "El primer paso de toda rutina: limpiar y desmaquillar sin agredir la piel." },
    { key: "lociones", nombre: "Lociones", desc: "Brumas Be Happy para rostro y cuerpo: calman, reparan y protegen." },
    { key: "serums", nombre: "Serums", desc: "Activos concentrados para tratar lo que tu piel necesita." },
    { key: "renovadores", nombre: "Renovadores", desc: "Renuevan la piel, mejoran la textura y le devuelven la luminosidad." },
    { key: "cremas", nombre: "Cremas", desc: "Hidratación, reparación y firmeza para todos los días." },
    { key: "ojos", nombre: "Contorno de ojos", desc: "Para bolsas, ojeras y líneas de expresión." },
    { key: "especiales", nombre: "Fórmulas especiales", desc: "Para manchas, rojeces y piel grasa con tendencia acneica." },
    { key: "solar", nombre: "Protección solar", desc: "FPS 50+ para todos los días, también en invierno y durante los tratamientos." },
    { key: "cuerpo", nombre: "Cuerpo y labios", desc: "Cuidado para el cuerpo y los labios." }
  ];
  var PRODUCTOS = [
    { id: "agua-micelar", nombre: "Agua micelar", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 26000, txt: "Limpia y desmaquilla en un solo paso, con aceite de almendras. Apta para todo tipo de piel, incluso sensible." },
    { id: "leche-limpieza", nombre: "Leche de limpieza", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 26800, txt: "Emulsión cremosa que retira impurezas sin frotar ni resecar. Para piel normal, seca o sensibilizada." },
    { id: "gel-limpieza", nombre: "Gel de limpieza", tipo: "Limpieza · Rostro", cats: ["limpieza"], precio: 28700, txt: "Limpieza fresca y profunda con hamamelis, que respeta el pH. Ideal para piel mixta, grasa o sensible." },
    { id: "locion-antioxidante", nombre: "Loción antioxidante Be Happy", tipo: "Bruma · Rostro y cuerpo", cats: ["lociones"], precio: 37500, txt: "Con niacinamida y granada: revitaliza y protege la piel del estrés ambiental y la polución." },
    { id: "locion-reparadora", nombre: "Loción reparadora Be Happy", tipo: "Bruma · Rostro y cuerpo", cats: ["lociones"], precio: 40100, txt: "Con centella asiática y pantenol: descongestiona, calma las rojeces y repara." },
    { id: "soothing-serum", nombre: "Soothing Bio Serum", tipo: "Serum descongestivo · Rostro", cats: ["serums"], precio: 44100, txt: "Protege, restaura e hidrata. Equilibra la microbiota y fortalece las defensas de la piel sensible." },
    { id: "serum-antioxidante", nombre: "Serum antioxidante", tipo: "Serum · Rostro", cats: ["serums"], precio: 52400, txt: "Potente efecto antioxidante que ayuda a prevenir y corregir los signos del fotoenvejecimiento." },
    { id: "serum-pha", nombre: "Serum renovador PHA", tipo: "Gluconolactona 10% · Rostro", cats: ["serums", "renovadores"], precio: 45300, txt: "Mejora la textura y da luminosidad. Previene el fotoenvejecimiento e hidrata en profundidad." },
    { id: "serum-mandelico", nombre: "Serum renovador iluminador mandélico", tipo: "Ácido mandélico 10% · Rostro", cats: ["serums", "renovadores"], precio: 46200, txt: "Renueva la piel para reducir líneas finas, manchas y poros dilatados. Bien tolerado." },
    { id: "serum-duo", nombre: "Serum dúo renovador", tipo: "Rostro y cuerpo", cats: ["renovadores"], precio: 44100, txt: "Con alfa y beta hidroxiácidos: renueva, purifica e hidrata. Reduce imperfecciones en piel seborreica." },
    { id: "crema-reparadora", nombre: "Crema reparadora sedificada", tipo: "Crema-gel · Línea Sensitive", cats: ["cremas"], precio: 48000, txt: "Fresca y ultra liviana: calma, repara y atenúa el enrojecimiento. Ideal después del sol o de tratamientos." },
    { id: "crema-ultra", nombre: "Crema ultra hidratante", tipo: "Hidratante energizante · Rostro", cats: ["cremas"], precio: 50300, txt: "Hidratación duradera que aumenta las reservas de agua de la piel. Hipoalergénica, libre de parabenos." },
    { id: "crema-reafirmante", nombre: "Crema reafirmante avanzada", tipo: "Reafirmante · Rostro", cats: ["cremas"], precio: 55700, txt: "Reafirma y atenúa arrugas, reorganiza el colágeno e hidrata en profundidad. Hipoalergénica." },
    { id: "ojos-ultra-360", nombre: "Contorno de ojos Ultra 360", tipo: "Contorno de ojos", cats: ["ojos"], precio: 45700, txt: "Péptido de efecto lifting, árnica y castaño de Indias: descongestiona bolsas y atenúa ojeras." },
    { id: "ojos-well-age", nombre: "Contorno de ojos Well Age", tipo: "Reafirmante · Contorno de ojos", cats: ["ojos"], precio: 46100, txt: "Para piel madura: efecto tensor sobre líneas de expresión, más elasticidad y una mirada revitalizada." },
    { id: "acne-balance", nombre: "Acne Balance", tipo: "Crema gel seborreguladora", cats: ["especiales"], precio: 51800, txt: "Regula el sebo y reduce imperfecciones en piel grasa para prevenir nuevos brotes." },
    { id: "lumiskin", nombre: "Lumiskin", tipo: "Emulsión despigmentante · Rostro", cats: ["especiales"], precio: 53000, txt: "Aclara y previene las manchas poco a poco, para un tono más parejo y luminoso." },
    { id: "redness-control", nombre: "Redness Control", tipo: "Emulsión para rojeces · Rostro", cats: ["especiales"], precio: 57300, txt: "Atenúa el enrojecimiento, hidrata, suaviza y ayuda a restaurar la barrera protectora." },
    { id: "fps-color", nombre: "Protector solar FPS 50+ Color", tipo: "Con color · Rostro", cats: ["solar"], precio: 49600, txt: "Protege del sol y unifica el tono, adaptándose a cualquier fototipo. Emulsión liviana." },
    { id: "fps-luz-azul", nombre: "Protector solar FPS 50+ Luz Azul", tipo: "UVB/UVA · Rostro", cats: ["solar"], precio: 50300, txt: "Protege de los rayos UV y de la luz azul de las pantallas. Hipoalergénico." },
    { id: "fps-spray", nombre: "Protector solar FPS 50+ Spray", tipo: "Spray resistente al agua · Rostro", cats: ["solar"], precio: 50700, txt: "Emulsión fluida en spray, práctica para reaplicar. Protege de los rayos UV y la luz azul." },
    { id: "crema-corporal", nombre: "Crema hidratante corporal", tipo: "Hidratante y emoliente · Cuerpo", cats: ["cuerpo", "cremas"], precio: 44100, txt: "Hidratación duradera y extrema suavidad para la piel del cuerpo. Sin parabenos ni fragancia." },
    { id: "cera-labial", nombre: "Cera labial reparadora", tipo: "Labios", cats: ["cuerpo"], precio: 23200, txt: "Ceras y mantecas vegetales que reparan, suavizan e hidratan los labios en forma duradera." }
  ];
  function prodImg(p) {
    return '<img src="img/siluma/' + p.id + '.jpg" alt="' + p.nombre + ' de Siluma" loading="lazy" width="640" height="800">';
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
    var msg = "Hola Virginia, quiero hacer este pedido de Siluma:\n" + ids.map(function (id) { var p = prod(id); return "• " + cartData[id] + " x " + p.nombre + (p.precio ? " (" + pesos(p.precio * cartData[id]) + ")" : ""); }).join("\n") +
      (sinPrecio ? "" : "\nTotal: " + pesos(total)) + "\n¿Me confirmás si está disponible y cuándo lo puedo retirar?";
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
