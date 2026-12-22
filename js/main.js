/* =========================================================
   ESTÉTICA V.A · VIRGINIA ADAMI
   Precios tomados de la lista de depilación láser.
   ========================================================= */
(function () {
  "use strict";

  var D = VA.load(), esc = VA.esc;
  var WA = D.local.wa;
  var MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.local.direccion + ", " + D.local.ciudad);
  function pct(n) { return n < 2 ? 0 : +(D.descuentos[Math.min(n, 5)] || 0); }
  function trat(k) { var t = D.tratamientos.filter(function (x) { return x.key === k; })[0]; return t && t.precio ? VA.pesos(t.precio) : "Consultar"; }

  // Turnos online con Agendame. "id" = id del tratamiento en Agendame (abre la reserva con ese tratamiento elegido).
  var AGENDA = "https://virginiaadami.agendameturnos.com";
  var TURNOS = [
    { key: "laser1", nombre: "Depilación láser · 1 zona", dur: "20 min", precio: "Según la zona", id: "7dcd23af-6450-4fcc-a59d-b4634c90875e" },
    { key: "laser2", nombre: "Depilación láser · 2 o 3 zonas", dur: "40 min", precio: pct(2) + "% a " + pct(3) + "% off", id: "e9398642-2b83-4a4d-be1c-51c7881666a3" },
    { key: "laser4", nombre: "Depilación láser · 4 zonas o más", dur: "60 min", precio: pct(4) + "% a " + pct(5) + "% off", id: "6cdaa356-5e7d-4661-9589-63157a81c116" },
    { key: "cristal", nombre: "Cristal Skin", dur: "60 min", precio: trat("cristal"), id: "71e8add8-8dd7-4659-b210-ba2aac3f802d" },
    // Estos dos no se reservan online: se piden por WhatsApp (respuesta del cuestionario)
    { key: "skincare", online: false, nombre: "Asesoramiento skin care", dur: "45 min", precio: trat("skincare"), id: "69fe0e82-e080-4222-862f-33787a9f1eec" },
    { key: "consulta", online: false, nombre: "Consulta y evaluación", dur: "20 min", precio: trat("consulta"), id: "bad37119-fc1b-451e-a35c-fce1574a8703" }
  ];

  // Preguntas: panel → Preguntas frecuentes. La de descuentos se arma sola con los precios.
  var FAQ = D.preguntas.filter(function (f) { return f.p && f.r; }).map(function (f) { return [esc(f.p), esc(f.r)]; });
  FAQ.push(["¿Cómo funcionan los descuentos?", "Si combinás zonas en la misma sesión tenés " + pct(2) + "% con 2 zonas, " + pct(3) + "% con 3, " + pct(4) + "% con 4 y " + pct(5) + "% con 5 o más." + (D.efectivo ? " Pagando en efectivo sumás un " + D.efectivo + "% más." : "")]);

  var ICONS = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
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
    $(sel).innerHTML = D.horarios.map(function (h) {
      return '<li' + ((h.d || []).indexOf(hoy) > -1 ? ' class="today"' : "") + "><b>" + esc(h.dias) + "</b><span>" + esc(h.horas) + "</span></li>";
    }).join("");
  });

  /* ---------- Calculadora de precios ---------- */
  var elegidas = [];
  $("#zones").innerHTML = D.zonas.filter(function (g) { return g.zonas.length; }).map(function (g) {
    return '<div class="zgroup"><h3>' + esc(g.nombre) + "</h3>" + (/peque/i.test(g.nombre) ? '<p class="zgroup__note">Cada una cuenta como una zona. Podés marcar varias.</p>' : "") + g.zonas.map(function (z) {
      return '<label class="zone"><input type="checkbox" value="' + esc(z.n) + '" data-p="' + z.p + '"><span class="zone__box"></span><span class="zone__name">' + esc(z.n) + '</span><span class="zone__price">' + money(z.p) + "</span></label>";
    }).join("") + "</div>";
  }).join("");

  // Promos del mes con zonas (panel → Promociones): avisan cuando están marcadas todas las suyas.
  function promosElegidas() {
    var marcadas = elegidas.map(function (z) { return z.nombre; });
    return D.promos.filter(function (p) {
      return VA.promoVigente(p) && (p.zonas || []).length && p.zonas.every(function (z) { return marcadas.indexOf(z) > -1; });
    });
  }
  function promoTexto() {
    return promosElegidas().map(function (p) { return p.titulo + (p.etiqueta ? " (" + p.etiqueta + ")" : ""); }).join(" y ");
  }

  function calc() {
    elegidas = $$("#zones input:checked").map(function (i) { return { nombre: i.value, precio: +i.dataset.p }; });
    var n = elegidas.length;
    var sub = elegidas.reduce(function (a, z) { return a + z.precio; }, 0);
    var p = pct(n), d = sub * p / 100;
    var cash = $("#cash").checked, c = cash ? (sub - d) * D.efectivo / 100 : 0;
    var total = sub - d - c;
    $("#calcList").innerHTML = n ? elegidas.map(function (z) { return "<li>" + esc(z.nombre) + "</li>"; }).join("") : '<li class="empty">Todavía no elegiste zonas.</li>';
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
    else hint = "¡Tenés el descuento máximo del " + pct(5) + "%!";
    if (n && sub - d - c < sub) hint = (d + c > 0 ? "Ahorrás " + money(d + c) + ". " : "") + hint;
    $("#cHint").textContent = hint;
    var enPromo = promoTexto();
    $("#cPromo").hidden = !enPromo;
    $("#cPromo").innerHTML = enPromo ? "<b>¡Descuento especial del mes!</b>" + esc(enPromo) + ". El total de arriba no lo incluye: te lo confirmo por WhatsApp." : "";
    $("#toBook").disabled = !n;
    $("#toWa").href = waLink(n ? "Hola Virginia, quería consultar por estas zonas: " + elegidas.map(function (z) { return z.nombre; }).join(", ") + "." + (enPromo ? " Vi la promo del mes: " + enPromo + "." : "") : "Hola Virginia, quería consultar por los precios de depilación láser.");
    return total;
  }
  $("#zones").addEventListener("change", calc);
  $("#cash").addEventListener("change", calc);
  $("#toBook").addEventListener("click", function () {
    var n = elegidas.length;
    var t = turno(n >= 4 ? "laser4" : n >= 2 ? "laser2" : "laser1");
    if (MODO === "whatsapp") {
      var total = calc();
      window.open(waLink("Hola Virginia, quería pedir un turno de depilación láser para estas zonas: " + elegidas.map(function (z) { return z.nombre; }).join(", ") +
        ". Según la calculadora de la página son " + money(total) + " por sesión" + ($("#cash").checked ? " pagando en efectivo" : "") + "." + (promoTexto() ? " Vi la promo del mes: " + promoTexto() + "." : "")), "_blank", "noopener");
      toast("Te abrimos WhatsApp con tus zonas. Virginia te responde para coordinar el día.");
      return;
    }
    openBook(t);
    toast("Abrimos tu reserva: " + t.nombre + ". Las zonas se confirman en el gabinete.");
  });

  /* ---------- Turnos ----------
     Panel → Datos y horarios → "¿Cómo reservan tus clientas?":
     "whatsapp" (por ahora): cada botón abre su WhatsApp con el tratamiento ya escrito.
     "reservo": los botones abren su Reservo.
     "agendame": como estaba, abre su Agendame con el tratamiento elegido (TURNOS de arriba). */
  var MODO = D.local.turnosModo === "reservo" && D.local.reservo ? "reservo" : D.local.turnosModo === "agendame" ? "agendame" : "whatsapp";
  if (MODO === "whatsapp") $("#toBook").textContent = "Pedir turno con estas zonas";
  function turno(k) { return TURNOS.filter(function (t) { return t.key === k; })[0]; }
  function bookUrl(t) {
    if (MODO === "whatsapp") return waLink(t ? "Hola Virginia, quería pedir un turno para " + t.nombre.replace(" · ", " (") + (t.nombre.indexOf(" · ") > -1 ? ")" : "") + "." : "Hola Virginia, quería pedir un turno.");
    if (MODO === "reservo") return D.local.reservo;
    return AGENDA + (t && t.id ? "/?servicio=" + encodeURIComponent(t.id) : "");
  }
  function openBook(t) { window.open(bookUrl(t), "_blank", "noopener"); }

  // Por WhatsApp se pueden pedir todos los tratamientos; online, los que están en la agenda.
  $("#tlist").innerHTML = TURNOS.filter(function (t) { return MODO === "whatsapp" || t.online !== false; }).map(function (t) {
    return '<li><a class="trow js-book" data-t="' + t.key + '"><span class="trow__name">' + t.nombre +
      '<small>' + t.dur + " · " + t.precio + '</small></span><span class="trow__go">' + (MODO === "whatsapp" ? "Pedir turno" : "Reservar") + "</span></a></li>";
  }).join("");
  $$(".js-book").forEach(function (a) {
    a.href = bookUrl(turno(a.dataset.t)); a.target = "_blank"; a.rel = "noopener";
  });
  if (MODO !== "agendame") {
    var bk = $("#turnos");
    $(".book__txt .eyebrow", bk).textContent = MODO === "whatsapp" ? "Turnos" : "Turnos online";
    $(".book__txt h2", bk).textContent = MODO === "whatsapp" ? "Pedí tu turno por WhatsApp" : "Reservá tu turno online";
    $(".book__txt > p:not(.eyebrow)", bk).textContent = MODO === "whatsapp"
      ? "Marcá tus zonas en la calculadora de precios y tocá \u201cPedir turno con estas zonas\u201d: se abre mi WhatsApp con el detalle y el precio. Te respondo yo y coordinamos el día y horario."
      : "Elegís el tratamiento, el día y el horario entre los que están libres.";
    $(".wa-preview", bk).hidden = true;
    var perks = $(".perks", bk);
    if (MODO === "whatsapp") {
      perks.innerHTML = [["wa", "Te respondo yo", "Atención personal, sin vueltas."], ["cal", "Día y horario a tu medida", "Coordinamos según mis horarios de atención."], ["swap", "Cambios fáciles", "Si no podés venir, avisame con 48 h."]].map(function (x) {
        return '<li><span class="ico ico--sm">' + ICONS[x[0]] + "</span><div><b>" + x[1] + "</b>" + x[2] + "</div></li>";
      }).join("");
      // Por ahora los turnos se piden solo desde la calculadora (pedido de Virginia, 15/12).
      $(".book__card > .book__kicker", bk).hidden = true;
      $("#tlist").hidden = true;
      var todos = $(".book__card > .js-book", bk);
      todos.textContent = "Elegir mis zonas en la calculadora";
      todos.href = "#precios"; todos.target = "_self"; todos.rel = "";
      $(".book__wa", bk).hidden = true;
      $(".book__alt", bk).innerHTML = 'Para Cristal Skin o asesoramiento skin care, <a href="' + waLink("Hola Virginia, quería consultar por un turno.") + '" target="_blank" rel="noopener">escribime por WhatsApp</a>.';
      $$('a[href="#turnos"]').forEach(function (a) { if (!a.classList.contains("skip")) a.href = "#precios"; });
    } else {
      perks.hidden = true;
    }
  }

  /* ---------- Reseñas y preguntas ---------- */
  // Reseñas de Google: panel → Reseñas
  var L0 = D.local, estrellas = function (n) { n = Math.max(1, Math.min(5, +n || 5)); return '<span class="stars" aria-label="' + n + ' estrellas">' + "★★★★★".slice(0, n) + '<i>' + "★★★★★".slice(n) + "</i></span>"; };
  $("#gSum").innerHTML = L0.googleTotal ? '<span class="g-logo" aria-hidden="true">G</span><b>' + esc(L0.googleNota) + "</b>" + estrellas(Math.round(parseFloat(String(L0.googleNota).replace(",", ".")))) +
    "<span>" + esc(L0.googleTotal) + (L0.googleTotal == 1 ? " opinión" : " opiniones") + ' en Google</span>' + (L0.googleUrl ? '<a class="link-arrow" target="_blank" rel="noopener" href="' + esc(L0.googleUrl) + '">Ver en Google</a>' : "") : "";
  var RES = D.resenas.filter(function (r) { return r.visible !== false && (r.texto || "").trim(); });
  $("#reviews").innerHTML = RES.map(function (r) {
    return '<article class="review">' + estrellas(r.estrellas) + "<p>“" + esc(r.texto) + "”</p><small>" + esc(r.autor) + " · Google" + (r.fecha ? " · " + esc(r.fecha) : "") + "</small></article>";
  }).join("") + '<article class="review review--cta"><p class="review__q">¿Ya te atendiste conmigo?</p><p>Contame cómo te fue. Tu reseña ayuda a otras personas a encontrarme.</p>' +
    '<a class="btn btn--primary btn--sm" target="_blank" rel="noopener" href="' + esc(L0.linkResena || L0.googleUrl) + '">Dejar mi reseña en Google</a></article>';
  $("#faq").innerHTML = FAQ.map(function (f, i) {
    return "<details" + (i === 0 ? " open" : "") + "><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>";
  }).join("");

  /* ---------- Datos del gabinete, precios de piel y promociones (se cambian desde el panel) ---------- */
  $$("[data-d]").forEach(function (el) { el.textContent = pct(+el.dataset.d) + "%"; });
  $$("[data-precio]").forEach(function (el) { el.textContent = trat(el.dataset.precio); });
  $$("[data-v]").forEach(function (el) {
    var k = el.dataset.v, L = D.local;
    if (k === "direccion") el.textContent = L.direccion;
    if (k === "wa") el.textContent = L.waVisible;
    if (k === "ig") { el.textContent = "@" + L.instagram.replace(/^@/, ""); el.href = "https://www.instagram.com/" + L.instagram.replace(/^@/, "") + "/"; }
    if (k === "maxdesc") el.textContent = pct(5) + "%";
    if (k === "efectivo") el.textContent = D.efectivo + "%";
    if (k === "nota") { el.textContent = D.notaHorario || ""; el.hidden = !D.notaHorario; }
    if (k === "llegar") { el.textContent = L.comoLlegar || ""; el.hidden = !L.comoLlegar; }
    if (k === "email") { el.textContent = L.email || ""; el.href = "mailto:" + (L.email || ""); el.closest("li").hidden = !L.email; }
    if (k === "ig-btn") el.href = "https://www.instagram.com/" + L.instagram.replace(/^@/, "") + "/";
  });
  if (!D.efectivo) { $("#cash").closest(".cash").hidden = true; }

  var aviso = (D.local.aviso || "").trim();
  if (aviso) {
    var bar = document.createElement("a");
    bar.className = "promo-bar"; bar.href = "#promos"; bar.textContent = aviso;
    var hd = document.querySelector(".header"); hd.parentNode.insertBefore(bar, hd);
  }
  var promos = D.promos.filter(VA.promoVigente);
  $("#promos").hidden = !promos.length;
  $("#promoList").innerHTML = promos.map(function (p) {
    var msg = "Hola Virginia, quiero aprovechar la promo: " + p.titulo + ".";
    return '<article class="promo">' + (p.etiqueta ? '<span class="promo__tag">' + esc(p.etiqueta) + "</span>" : "") +
      "<h3>" + esc(p.titulo) + "</h3><p>" + esc(p.texto) + "</p>" +
      '<div class="promo__foot">' + (p.hasta ? "<small>Hasta el " + VA.fechaCorta(p.hasta) + "</small>" : "<small>Por tiempo limitado</small>") +
      '<a class="link-arrow" target="_blank" rel="noopener" href="' + waLink(msg) + '">La quiero</a></div></article>';
  }).join("");
  if (!promos.length) $$('a[href="#promos"]').forEach(function (a) { a.hidden = true; });

  /* ---------- Tienda Siluma (productos, fotos y precios: panel → Tienda Siluma) ---------- */
  var CATS = D.cats;
  // Dos líneas: Siluma y "otros" (óleos y beauty). ?tienda=a muestra productos de ejemplo mientras la segunda línea esté vacía.
  var DEMO = /[?&]tienda=a\b/.test(location.search);
  var linea = function (p) { return p.linea === "otros" ? "otros" : "siluma"; };
  if (DEMO && !D.productos.some(function (p) { return linea(p) === "otros"; })) D.productos = D.productos.concat(D.ejemplosOtros || []);
  var PRODUCTOS = D.productos.filter(function (p) { return p.visible !== false; });
  function prodImg(p) {
    return '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + (linea(p) === "siluma" ? " de Siluma" : "") + '" loading="lazy" width="640" height="800">';
  }
  var pesos = VA.pesos;
  var prod = function (id) { return PRODUCTOS.filter(function (p) { return p.id === id && p.stock !== false; })[0]; };
  var cartData = {};
  try { cartData = JSON.parse(localStorage.getItem("va-pedido") || "{}"); } catch (e) { cartData = {}; }
  var tiendas = [];
  function crearTienda(sec, lin) {
    var t = { lin: lin, cat: "todos", filter: sec.querySelector(".shop-filter"), grid: sec.querySelector(".shop-grid"), desc: sec.querySelector(".shop-desc") };
    t.filter.addEventListener("click", function (e) {
      var b = e.target.closest("[data-c]"); if (!b) return;
      t.cat = b.dataset.c; renderFilter(t); renderGrid(t);
    });
    tiendas.push(t); return t;
  }
  function catsDe(t) { return t.lin === "otros" ? (D.catsOtros || []) : CATS; }
  function deTienda(t) { return PRODUCTOS.filter(function (p) { return linea(p) === t.lin; }); }

  function qtyHtml(id) {
    return '<span class="qty"><button type="button" data-dec="' + id + '" aria-label="Quitar uno">−</button><span>' + cartData[id] +
      '</span><button type="button" data-add="' + id + '" aria-label="Sumar uno">+</button></span>';
  }
  function enCat(p, k) { return k === "todos" || (p.cats || []).indexOf(k) > -1; }
  function renderFilter(t) {
    var lista = deTienda(t), cats = catsDe(t);
    t.filter.innerHTML = cats.map(function (c) {
      var n = lista.filter(function (p) { return enCat(p, c.key); }).length;
      if (!n && c.key !== "todos") return "";
      return '<button type="button" class="chip' + (c.key === t.cat ? " is-on" : "") + '" data-c="' + c.key + '" aria-pressed="' + (c.key === t.cat) + '">' + esc(c.nombre) + " <small>" + n + "</small></button>";
    }).join("");
    var cat = cats.filter(function (c) { return c.key === t.cat; })[0];
    t.desc.textContent = cat ? cat.desc : "";
  }
  function renderGrid(t) {
    var lista = deTienda(t).filter(function (p) { return enCat(p, t.cat); });
    t.grid.innerHTML = lista.map(function (p) {
      var sin = p.stock === false;
      return '<article class="prod' + (sin ? " is-out" : "") + '"><div class="prod__img">' + prodImg(p) + (sin ? '<span class="prod__out">Sin stock</span>' : "") + '</div><div class="prod__body">' +
        '<p class="prod__type">' + esc(p.tipo) + "</p><h3>" + esc(p.nombre) + "</h3><p>" + esc(p.txt) + "</p>" +
        '<div class="prod__foot"><b>' + (p.precio ? pesos(p.precio) : "Consultar precio") + "</b>" +
        (sin ? '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="' + waLink("Hola Virginia, ¿cuándo te vuelve a entrar " + p.nombre + "?") + '">Avisame</a>' :
          cartData[p.id] ? qtyHtml(p.id) : '<button type="button" class="btn btn--primary btn--sm" data-add="' + p.id + '">Agregar</button>') +
        "</div></div></article>";
    }).join("");
  }
  function save() { try { localStorage.setItem("va-pedido", JSON.stringify(cartData)); } catch (e) {} }
  function items() { return Object.keys(cartData).filter(function (id) { return cartData[id] > 0 && prod(id); }); }
  var pedido = { total: 0, sinPrecio: false };
  function cartMsg() {
    var ids = items(), nombre = ($("#cartName").value || "").trim();
    var soloSiluma = ids.every(function (id) { return linea(prod(id)) === "siluma"; });
    return "Hola Virginia" + (nombre ? ", soy " + nombre : "") + ". Quiero hacer este pedido" + (soloSiluma ? " de Siluma" : "") + ":\n" + ids.map(function (id) { var p = prod(id); return "• " + cartData[id] + " x " + p.nombre + (p.precio ? " (" + pesos(p.precio * cartData[id]) + ")" : ""); }).join("\n") +
      (pedido.sinPrecio ? "" : "\nTotal: " + pesos(pedido.total)) + "\n¿Me confirmás si está disponible y cuándo lo puedo retirar?";
  }
  function renderCart() {
    var ids = items(), total = 0, sinPrecio = false, count = 0;
    ids.forEach(function (id) { var p = prod(id); count += cartData[id]; if (p.precio) total += p.precio * cartData[id]; else sinPrecio = true; });
    pedido = { total: total, sinPrecio: sinPrecio };
    $("#cartCount").textContent = count;
    $("#cartBtn").hidden = !count;
    $("#cartList").innerHTML = ids.length ? ids.map(function (id) {
      var p = prod(id);
      return '<li><div class="cart__img">' + prodImg(p) + '</div><div class="cart__name"><b>' + esc(p.nombre) + "</b><small>" + esc(p.tipo) + "</small></div>" + qtyHtml(id) + "</li>";
    }).join("") : '<li class="cart__empty">Todavía no agregaste productos.</li>';
    $("#cartTotal").textContent = !count ? "" : sinPrecio ? count + (count === 1 ? " producto" : " productos") + " · te confirmo el total por WhatsApp" : "Total: " + pesos(total);
    $("#cartSend").href = waLink(cartMsg());
    $("#cartSend").classList.toggle("is-off", !count);
  }
  function refresh() { save(); tiendas.forEach(renderGrid); renderCart(); }
  function openCart(on) { $("#cart").hidden = !on; document.body.style.overflow = on ? "hidden" : ""; if (on) $(".cart__x").focus(); }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), d = e.target.closest("[data-dec]");
    if (a) {
      var id = a.dataset.add, nuevo = !cartData[id];
      cartData[id] = (cartData[id] || 0) + 1; refresh();
      if (nuevo && a.closest(".shop-grid")) toast("Agregaste " + prod(id).nombre + " a tu pedido");
    }
    if (d) { var k = d.dataset.dec; cartData[k] = Math.max(0, (cartData[k] || 0) - 1); if (!cartData[k]) delete cartData[k]; refresh(); }
    if (e.target.closest("[data-close]")) openCart(false);
  });
  $("#cartName").addEventListener("input", function () { $("#cartSend").href = waLink(cartMsg()); });
  $("#cartBtn").addEventListener("click", function () { openCart(true); });
  $("#cartClear").addEventListener("click", function () { cartData = {}; refresh(); openCart(false); });
  // Al enviar, el pedido además queda anotado en el panel (Pedidos)
  $("#cartSend").addEventListener("click", function (e) {
    var ids = items(); if (!ids.length) { e.preventDefault(); return; }
    var cliente = ($("#cartName").value || "").trim(), lista = ids.map(function (id) { var p = prod(id); return { id: id, nombre: p.nombre, qty: cartData[id], precio: p.precio || 0 }; });
    if (VA.SERVER) {
      // Con servidor el pedido queda anotado para el panel (aunque WhatsApp se abra en otra pestaña).
      try { fetch("api/pedidos", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cliente: cliente, items: lista }) }); } catch (x) {}
    } else {
      var fresh = VA.load(), n = fresh.pedidos.length + 1;
      fresh.pedidos.unshift({ id: "P-" + String(n).padStart(4, "0"), cliente: cliente || "Clienta de la web", tel: "", fecha: new Date().toISOString(), estado: "Nuevo", items: lista });
      VA.save(fresh);
    }
    setTimeout(function () { cartData = {}; refresh(); openCart(false); toast("¡Listo! Te respondo por WhatsApp."); }, 400);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#cart").hidden) openCart(false); });
  var tSiluma = crearTienda($("#tienda"), "siluma");
  var LIN = D.lineas || [];
  if (PRODUCTOS.some(function (p) { return linea(p) === "otros"; }) && LIN.length > 1) {
    $("#shopLines").innerHTML = LIN.map(function (l, i) {
      return '<button type="button" class="shop-line' + (i ? "" : " is-on") + '" data-l="' + l.key + '" aria-pressed="' + !i + '"><b>' + esc(l.nombre) + "</b><small>" + esc(l.sub || "") + "</small></button>";
    }).join("");
    $("#shopLines").hidden = false;
    $("#shopEyebrow").textContent = "Mi tienda";
    $("#shopLead").textContent = "Productos Siluma para tu piel, " + LIN[1].nombre.charAt(0).toLowerCase() + LIN[1].nombre.slice(1) + ". Armá tu pedido, te lo confirmo por WhatsApp y lo retirás en el gabinete.";
    $("#shopLines").addEventListener("click", function (e) {
      var b = e.target.closest("[data-l]"); if (!b) return;
      tSiluma.lin = b.dataset.l; tSiluma.cat = "todos";
      $$("#shopLines [data-l]").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b); });
      $("#shopKit").hidden = tSiluma.lin !== "siluma";
      renderFilter(tSiluma); renderGrid(tSiluma);
    });
    if (DEMO) { $("#demoNote").hidden = false; $("#demoNote").innerHTML = "<b>Vista de prueba:</b> tocá «" + esc(LIN[1].nombre) + "» para ver la segunda línea. Los productos que aparecen ahí son de ejemplo: los reales los cargás desde tu panel."; }
  }
  tiendas.forEach(function (t) { renderFilter(t); renderGrid(t); });
  renderCart();

  // Reels de Instagram (panel → Datos y horarios). Solo se cargan cuando la sección está por verse.
  var reels = (D.reels || []).map(function (u) { var m = /instagram\.com\/(reel|p)\/([\w-]+)/.exec(u); return m && [m[1], m[2]]; }).filter(Boolean).slice(0, 4);
  if (reels.length) {
    var box = $("#reels");
    box.hidden = false;
    box.innerHTML = reels.map(function (r) {
      return '<iframe loading="lazy" title="Reel de Instagram de Estética V.A" src="https://www.instagram.com/' + r[0] + '/' + encodeURIComponent(r[1]) + '/embed" allowtransparency="true"></iframe>';
    }).join("");
  }

  calc();
})();
