/* Panel de Estética V.A. Con servidor guarda en Cloudflare (functions/); en la demo, en el navegador (js/store.js). */
(function () {
  "use strict";
  var D = VA.load(), esc = VA.esc, money = VA.pesos;
  var $ = function (id) { return document.getElementById(id); };
  var content = $("content"), view = "inicio";
  var AGENDA = "https://virginiaadami.agendameturnos.com";

  var P = {
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    price: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    cart: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.18 14H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.18V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.82 10H21a2 2 0 1 1 0 4h-.09A1.65 1.65 0 0 0 19.4 15Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    store: '<path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
  };
  var WAI = '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  function I(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || "") + "</svg>"; }
  var canUndo = false;
  // base: lo último que quedó guardado. vistas: las versiones del servidor que este panel ya conoce.
  var base = null, vistas = [], cola = Promise.resolve(), BORRADOR = "va_sin_guardar";
  var copia = function (o) { return JSON.parse(JSON.stringify(o)); };
  var limpio = function (d) { var c = copia(d); delete c.pedidos; return c; };
  function borrador(on) {
    try { if (on) localStorage.setItem(BORRADOR, JSON.stringify({ base: base, d: limpio(D) })); else localStorage.removeItem(BORRADOR); } catch (e) {}
  }
  function mandar(vuelta) {
    var enviado = limpio(D);
    return VA.save(D, vistas).then(function (j) { base = enviado; vistas.push(j.rev); return j; }, function (e) {
      if (e.status !== 409 || !e.data || !e.data.content || vuelta > 2) throw e;
      // Otro aparato guardó después: se suman los dos cambios y se vuelve a mandar.
      var ped = D.pedidos; D = VA.juntar(base, limpio(D), e.data.content); D.pedidos = ped;
      base = Object.assign(copia(base), copia(e.data.content)); vistas.push(e.data.rev);
      return mandar(vuelta + 1).then(function (j) { j.junto = true; return j; });
    });
  }
  function guardar() {
    borrador(true);
    var r = cola.then(function () { return mandar(0); });
    cola = r.then(function () { if (JSON.stringify(base) === JSON.stringify(limpio(D))) borrador(false); }, function () {});
    return r;
  }
  function sinGuardar(m) {
    var b = $("noSave"); b.hidden = !m; if (!m) return;
    b.innerHTML = "<span><b>No se guardó.</b> " + esc(m) + ' No cierres el panel.</span><button type="button" class="btn btn--light">Reintentar</button>';
    b.querySelector("button").addEventListener("click", function () { save(); });
  }
  window.addEventListener("beforeunload", function (e) { if (VA.SERVER && !$("noSave").hidden) { e.preventDefault(); e.returnValue = ""; } });
  function save(msg) {
    var r = VA.SERVER ? guardar() : VA.save(D);
    if (!VA.SERVER) { if (r) toast(msg || "Guardado. Ya se ve en la página."); else toast("No hay más espacio. Probá con fotos más livianas."); return; }
    toast("Guardando…");
    r.then(function (j) { canUndo = !!j.canUndo; sinGuardar(""); if (j.junto && !document.querySelector("dialog[open]")) go(view); toast(msg || "Guardado. Ya se ve en la página."); },
      function (e) { if (e.status === 401) salir("Tu sesión terminó. Entrá de nuevo y se guarda lo que estabas cargando."); else { sinGuardar(e.message); toast("No se guardó"); } });
  }
  // Con una ventana abierta el aviso va adentro: afuera queda tapado y no se lee.
  function toast(m) { var t = $("toast"), caja = document.querySelector("dialog[open]") || document.body; if (t.parentNode !== caja) { caja.appendChild(t); void t.offsetWidth; } t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("show"); }, 2800); }
  function totalPedido(p) { return p.items.reduce(function (s, it) { return s + it.precio * it.qty; }, 0); }
  function cuando(iso) { try { return new Date(iso).toLocaleString("es-AR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); } catch (e) { return iso; } }
  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-"); }
  function telWa(t) { t = String(t || "").replace(/\D/g, ""); if (!t) return ""; return t.indexOf("54") === 0 ? t : "549" + t; }

  /* ---------- Ingreso ---------- */
  function enter() { $("login").hidden = true; $("app").hidden = false; go(location.hash.slice(1) || "inicio"); }
  // Con servidor: trae lo guardado y los pedidos antes de mostrar el panel.
  function cargar() {
    return Promise.all([VA.api("content"), VA.api("pedidos")]).then(function (r) {
      D = VA.merge(JSON.parse(JSON.stringify(window.VA_DEFAULT)), r[0].content);
      D.solicitudes = r[0].solicitudes || []; D.pedidos = r[1].pedidos || []; canUndo = !!r[0].canUndo;
      // La primera vez guarda lo de data.js, así el servidor conoce los productos y sus precios (los pedidos los toman de ahí).
      base = limpio(D); vistas = r[0].rev ? [r[0].rev] : [];
      if (!r[0].content) return guardar();
      var pend = null; try { pend = JSON.parse(localStorage.getItem(BORRADOR) || "null"); } catch (e) {}
      if (pend && pend.base && pend.d) { // quedó algo sin guardar la última vez en este aparato
        var ped = D.pedidos; D = VA.juntar(pend.base, pend.d, limpio(D)); D.pedidos = ped;
        return guardar().then(function () { sinGuardar(""); setTimeout(function () { toast("Se guardó lo que había quedado pendiente."); }, 300); }, function (e) { sinGuardar(e.message); });
      }
    });
  }
  function loginErr(m) { $("lErr").textContent = m; $("lErr").hidden = !m; }
  function salir(m) { $("app").hidden = true; $("login").hidden = false; loginErr(m || ""); }
  if (VA.SERVER) {
    $("lUser").value = ""; $("lPass").value = "";
    $("lNote").textContent = "Si te olvidaste la contraseña, escribile a Mirko.";
  }
  $("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!VA.SERVER) { try { sessionStorage.setItem("va_in", "1"); } catch (x) {} enter(); return; }
    var b = this.querySelector("button[type=submit]"); b.disabled = true; loginErr("");
    VA.api("login", "POST", { user: $("lUser").value, pass: $("lPass").value })
      .then(cargar).then(function () { $("lPass").value = ""; enter(); }, function (x) { loginErr(x.message); })
      .then(function () { b.disabled = false; });
  });
  $("logout").innerHTML = I("logout") + "<span>Salir</span>";
  $("logout").addEventListener("click", function () {
    if (VA.SERVER) { VA.api("logout", "POST", {}).then(null, function () {}).then(function () { location.hash = ""; location.reload(); }); return; }
    try { sessionStorage.removeItem("va_in"); } catch (x) {} location.hash = ""; location.reload();
  });
  $("viewSite").innerHTML = I("eye") + "<span>Ver mi página</span>";

  /* ---------- Navegación ---------- */
  var VIEWS = [
    ["inicio", "Inicio", "home"], ["promos", "Promociones", "tag"], ["precios", "Precios", "price"],
    ["tienda", "Tienda", "box"], ["pedidos", "Pedidos", "cart"], ["turnos", "Turnos", "cal"],
    ["resenas", "Reseñas", "star"], ["preguntas", "Preguntas frecuentes", "msg"], ["datos", "Datos y horarios", "settings"],
    ["cuenta", "Mi contraseña", "lock"]
  ];
  function drawNav() {
    var nuevos = D.pedidos.filter(function (p) { return p.estado === "Nuevo"; }).length;
    $("sideNav").innerHTML = VIEWS.map(function (v) {
      var on = view === v[0], badge = v[0] === "pedidos" && nuevos ? nuevos : "";
      return '<a href="#' + v[0] + '" class="side__item' + (on ? " is-on" : "") + '"' + (on ? ' aria-current="page"' : "") + ">" + I(v[2]) + "<span>" + v[1] + "</span>" + (badge ? '<em class="badge">' + badge + "</em>" : "") + "</a>";
    }).join("");
  }
  window.addEventListener("hashchange", function () { if (!$("app").hidden) go(location.hash.slice(1)); });
  function go(v) {
    if (!R[v]) v = "inicio"; view = v;
    $("title").textContent = VIEWS.filter(function (x) { return x[0] === v; })[0][1];
    $("topActions").innerHTML = ""; drawNav(); content.innerHTML = ""; R[v](); window.scrollTo(0, 0);
  }
  var R = {};

  /* ---------- Inicio ---------- */
  R.inicio = function () {
    var nuevos = D.pedidos.filter(function (p) { return p.estado === "Nuevo"; });
    var vis = D.productos.filter(function (p) { return p.visible !== false; }).length;
    var sinStock = D.productos.filter(function (p) { return p.stock === false; }).length;
    var promos = D.promos.filter(VA.promoVigente).length;
    var zonas = D.zonas.reduce(function (s, g) { return s + g.zonas.length; }, 0);
    content.innerHTML =
      '<div class="hello"><div><h2>¡Hola, Virginia! <span class="hand">qué lindo verte</span></h2><p>Desde acá cambiás tus precios y promociones, cargás los productos de tu tienda y ves los pedidos que llegan por la página. Lo que guardás se ve en tu página al instante.</p></div>' +
      '<a class="btn btn--primary" href="#promos">' + I("plus") + "Nueva promo</a></div>" +
      '<div class="kpis">' +
      kpi("cart", nuevos.length, "pedidos nuevos", D.pedidos.length + " en total", "pedidos") +
      kpi("tag", promos, "promos en la página", D.local.aviso ? "Con aviso arriba" : "Sin aviso arriba", "promos") +
      kpi("box", vis, "productos en la tienda", sinStock ? sinStock + " sin stock" : "Todos con stock", "tienda") +
      kpi("price", zonas, "zonas de láser", "Descuento hasta " + D.descuentos[5] + "%", "precios") + "</div>" +
      '<div class="cols2"><section class="panel"><div class="panel__head"><h3>Últimos pedidos de la tienda</h3><a href="#pedidos" class="link-arrow">Ver todos</a></div>' +
      (D.pedidos.length ? '<ul class="mini">' + D.pedidos.slice(0, 4).map(function (p) {
        return "<li><div><b>" + esc(p.cliente) + "</b><small>" + p.items.length + (p.items.length === 1 ? " producto · " : " productos · ") + cuando(p.fecha) + '</small></div><span class="pill pill--' + slug(p.estado) + '">' + esc(p.estado) + "</span><b>" + money(totalPedido(p)) + "</b></li>";
      }).join("") + "</ul>" : '<div class="empty-sm">' + I("cart") + "<p>Todavía no llegaron pedidos.</p></div>") + "</section>" +
      '<section class="panel panel--cta"><span class="panel__ico">' + I("cal") + "</span><h3>Tus turnos</h3><p>" + (modoTurnos() === "agendame" ? "La agenda, las clientas, los recordatorios por WhatsApp y quién vino o faltó están en tu Agendame." : "Hoy tus clientas piden turno " + (modoTurnos() === "reservo" ? "con tu Reservo" : "por tu WhatsApp") + ". Lo cambiás cuando quieras desde Turnos.") + "</p>" +
      '<a class="btn btn--light" href="#turnos">Ver turnos</a></section></div>';
  };
  function kpi(ic, n, label, sub, href) { return '<a class="kpi" href="#' + href + '"><span class="kpi__ico">' + I(ic) + "</span><b>" + n + "</b><span>" + label + "</span><small>" + sub + "</small></a>"; }

  /* ---------- Promociones ---------- */
  R.promos = function () {
    $("topActions").innerHTML = '<button class="btn btn--primary" id="newM">' + I("plus") + "Nueva promo</button>";
    $("newM").addEventListener("click", function () { openPromo(); });
    content.innerHTML =
      '<form class="panel" id="avisoForm"><h3>Aviso de arriba de todo</h3><p class="muted">Una frase corta que se ve en una franja arriba de tu página. Dejala vacía para sacarla.</p>' +
      '<div class="inline-form"><label class="field grow"><span class="sr">Aviso</span><input id="aviso" maxlength="110" value="' + esc(D.local.aviso) + '" placeholder="Ej.: Diciembre: piernas completas + cavado con 25% off"></label><button class="btn btn--primary" type="submit">Guardar aviso</button></div></form>' +
      '<section class="panel"><div class="panel__head"><h3>Tus promos</h3><small class="muted">Se ven en la sección "Promos del mes". Al vencer se sacan solas.</small></div><div id="mlist"></div></section>';
    $("avisoForm").addEventListener("submit", function (e) { e.preventDefault(); D.local.aviso = $("aviso").value.trim(); save(D.local.aviso ? "Aviso guardado. Ya se ve arriba de tu página." : "Aviso sacado de la página."); });
    listPromos();
  };
  function listPromos() {
    var el = $("mlist"); if (!el) return;
    el.innerHTML = D.promos.length ? D.promos.map(function (p) {
      var vig = VA.promoVigente(p), vencida = p.hasta && !vig && p.activa;
      return '<article class="mrow' + (vig ? "" : " is-off") + '"><div class="mrow__tag">' + esc(p.etiqueta || "Promo") + '</div><div class="mrow__txt"><b>' + esc(p.titulo) + "</b><small>" + esc(p.texto) + "</small><small>" +
        (vencida ? "Venció el " + VA.fechaCorta(p.hasta) : p.hasta ? "Hasta el " + VA.fechaCorta(p.hasta) : "Sin fecha de fin") + "</small></div>" +
        '<label class="tgl tgl--sm"><input type="checkbox" data-act="' + p.id + '"' + (p.activa ? " checked" : "") + "><span></span><em>" + (vig ? "En la página" : vencida ? "Vencida" : "Oculta") + "</em></label>" +
        '<button class="icon-btn" data-editm="' + p.id + '" aria-label="Editar ' + esc(p.titulo) + '">' + I("edit") + "</button></article>";
    }).join("") : '<div class="empty-sm">' + I("tag") + "<p>No tenés promos cargadas. Tocá <b>Nueva promo</b>.</p></div>";
  }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-editm]"); if (b) openPromo(b.getAttribute("data-editm")); });
  document.addEventListener("change", function (e) {
    var id = e.target.getAttribute && e.target.getAttribute("data-act"); if (!id) return;
    var p = D.promos.filter(function (x) { return x.id === id; })[0]; p.activa = e.target.checked;
    save(p.activa ? "Promo activada" : "Promo oculta"); listPromos();
  });
  var mm = $("mModal"), mEdit = null;
  $("mClose").innerHTML = I("x");
  function openPromo(id) {
    mEdit = id ? D.promos.filter(function (x) { return x.id === id; })[0] : null;
    $("mTitle").textContent = mEdit ? "Editar promo" : "Nueva promo";
    $("mTit").value = mEdit ? mEdit.titulo : ""; $("mTxt").value = mEdit ? mEdit.texto : "";
    $("mTag").value = mEdit ? mEdit.etiqueta || "" : ""; $("mHasta").value = mEdit ? mEdit.hasta || "" : "";
    var enPromo = (mEdit && mEdit.zonas) || [];
    $("mZonas").innerHTML = D.zonas.reduce(function (a, g) { return a.concat(g.zonas); }, []).map(function (z) {
      return '<label class="chk"><input type="checkbox" value="' + esc(z.n) + '"' + (enPromo.indexOf(z.n) > -1 ? " checked" : "") + "><span>" + esc(z.n) + "</span></label>";
    }).join("");
    $("mAct").checked = mEdit ? !!mEdit.activa : true; $("mDelete").hidden = !mEdit;
    mm.showModal(); setTimeout(function () { $("mTit").focus(); }, 50);
  }
  ["mClose", "mCancel"].forEach(function (b) { $(b).addEventListener("click", function () { mm.close(); }); });
  $("mForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var t = $("mTit").value.trim(); if (!t) { $("mTit").focus(); toast("Poné un título"); return; }
    var p = (mEdit && D.promos.filter(function (x) { return x.id === mEdit.id; })[0]) || mEdit || { id: "pr" + Date.now() };
    Object.assign(p, { titulo: t, texto: $("mTxt").value.trim(), etiqueta: $("mTag").value.trim(), hasta: $("mHasta").value, activa: $("mAct").checked,
      zonas: Array.prototype.map.call($("mZonas").querySelectorAll("input:checked"), function (i) { return i.value; }) });
    if (!mEdit) D.promos.unshift(p);
    mm.close(); save(mEdit ? "Promo actualizada. Ya se ve en la página." : "Promo cargada. Ya se ve en la página."); if (view === "promos") listPromos(); else go("promos");
  });
  $("mDelete").addEventListener("click", function () {
    if (!mEdit || !confirm("¿Eliminar la promo \"" + mEdit.titulo + "\"?")) return;
    D.promos = D.promos.filter(function (x) { return x.id !== mEdit.id; }); mm.close(); save("Promo eliminada"); listPromos();
  });

  /* ---------- Precios ---------- */
  R.precios = function () {
    var g = D.zonas;
    content.innerHTML =
      '<div class="note">' + I("price") + "<p>Cambiá un precio y tocá <b>Guardar precios</b>: la calculadora de tu página usa estos valores al instante.</p></div>" +
      '<form id="prForm"><section class="panel"><div class="panel__head"><h3>Depilación láser · precio por zona</h3><small class="muted">Precio de una sesión, sin descuento</small></div>' +
      '<div class="zgrid">' + g.map(function (gr, gi) {
        return '<div class="zcol"><h4>' + esc(gr.nombre) + "</h4>" + gr.zonas.map(function (z, zi) {
          return '<div class="zrow"><input class="zname" data-g="' + gi + '" data-z="' + zi + '" value="' + esc(z.n) + '" aria-label="Nombre de la zona"><div class="money-in money-in--sm"><b>$</b><input type="number" inputmode="numeric" min="0" step="500" class="zprice" data-g="' + gi + '" data-z="' + zi + '" value="' + z.p + '" aria-label="Precio de ' + esc(z.n) + '"></div>' +
            '<button type="button" class="icon-btn icon-btn--sm" data-delz="' + gi + "-" + zi + '" aria-label="Quitar ' + esc(z.n) + '">' + I("trash") + "</button></div>";
        }).join("") + '<button type="button" class="add-row" data-addz="' + gi + '">' + I("plus") + "Agregar zona</button></div>";
      }).join("") + "</div></section>" +
      '<div class="cols2 cols2--eq"><section class="panel"><h3>Descuentos por combinar zonas</h3><p class="muted">En la misma sesión.</p><div class="drow">' +
      [2, 3, 4, 5].map(function (n) { return '<label class="field"><span>' + (n === 5 ? "5 o más" : n + " zonas") + '</span><div class="money-in money-in--sm money-in--pct"><input type="number" min="0" max="90" class="dpct" data-n="' + n + '" value="' + D.descuentos[n] + '"><b>%</b></div></label>'; }).join("") +
      '</div><label class="field"><span>Extra pagando en efectivo</span><div class="money-in money-in--sm money-in--pct"><input type="number" min="0" max="50" id="efectivo" value="' + D.efectivo + '"><b>%</b></div><small>Poné 0 para sacarlo de la página.</small></label></section>' +
      '<section class="panel"><h3>Tratamientos de piel</h3><p class="muted">Vacío = se muestra "Consultar".</p>' +
      D.tratamientos.map(function (t, i) { return '<label class="field"><span>' + esc(t.nombre) + '</span><div class="money-in money-in--sm"><b>$</b><input type="number" inputmode="numeric" min="0" step="500" class="tprice" data-i="' + i + '" value="' + (t.precio || "") + '" placeholder="Consultar"></div></label>'; }).join("") +
      "</section></div>" +
      '<div class="savebar"><span class="muted">Los cambios se ven en tu página apenas guardás.</span><button class="btn btn--primary" type="submit">Guardar precios</button></div></form>';
    var f = $("prForm");
    f.addEventListener("click", function (e) {
      var a = e.target.closest("[data-addz]"), d = e.target.closest("[data-delz]");
      if (a) { leer(); D.zonas[+a.getAttribute("data-addz")].zonas.push({ n: "Zona nueva", p: 15000 }); R.precios(); var ins = content.querySelectorAll('.zname[data-g="' + a.getAttribute("data-addz") + '"]'); ins[ins.length - 1].select(); }
      if (d) { var k = d.getAttribute("data-delz").split("-"); leer(); D.zonas[+k[0]].zonas.splice(+k[1], 1); R.precios(); toast("Zona quitada. Tocá Guardar precios para confirmar."); }
    });
    f.addEventListener("submit", function (e) { e.preventDefault(); leer(); save("Precios guardados. Ya se ven en tu página."); });
    function leer() {
      f.querySelectorAll(".zname").forEach(function (i) { D.zonas[+i.dataset.g].zonas[+i.dataset.z].n = i.value.trim() || "Zona"; });
      f.querySelectorAll(".zprice").forEach(function (i) { D.zonas[+i.dataset.g].zonas[+i.dataset.z].p = Math.max(0, Math.round(+i.value || 0)); });
      f.querySelectorAll(".dpct").forEach(function (i) { D.descuentos[i.dataset.n] = Math.max(0, Math.min(90, Math.round(+i.value || 0))); });
      D.efectivo = Math.max(0, Math.min(50, Math.round(+$("efectivo").value || 0)));
      f.querySelectorAll(".tprice").forEach(function (i) { D.tratamientos[+i.dataset.i].precio = i.value ? Math.round(+i.value) : null; });
    }
  };

  /* ---------- Tienda Siluma ---------- */
  var pf = { q: "", cat: "todas", lin: "siluma" };
  var linea = function (p) { return p.linea === "otros" ? "otros" : "siluma"; };
  var catsDe = function (l) { return (l === "otros" ? D.catsOtros || [] : D.cats).filter(function (c) { return c.key !== "todos"; }); };
  var LIN = D.lineas || [{ key: "siluma", nombre: "Siluma" }, { key: "otros", nombre: "Otros productos" }];
  var catName = function (k) { var c = D.cats.concat(D.catsOtros || []).filter(function (c) { return c.key === k; })[0]; return c ? c.nombre : k; };
  function byId(id) { return D.productos.filter(function (p) { return p.id === id; })[0]; }
  R.tienda = function () {
    $("topActions").innerHTML = '<button class="btn btn--primary" id="newP">' + I("plus") + "Nuevo producto</button>";
    $("newP").addEventListener("click", function () { openForm(); });
    content.innerHTML = '<div class="seg" id="plin" role="group" aria-label="Línea de productos">' + LIN.map(function (l) {
        var n = D.productos.filter(function (p) { return linea(p) === l.key; }).length;
        return '<button type="button" data-lin="' + l.key + '" aria-pressed="' + (pf.lin === l.key) + '"' + (pf.lin === l.key ? ' class="is-on"' : "") + ">" + esc(l.nombre) + " <small>" + n + "</small></button>";
      }).join("") + "</div>" +
      '<div class="filters"><label class="search"><span class="sr">Buscar</span><input type="search" id="pq" placeholder="Buscar producto" value="' + esc(pf.q) + '"></label>' +
      '<label class="select"><span class="sr">Categoría</span><select id="pcat"><option value="todas">Todas las categorías</option>' +
      catsDe(pf.lin).map(function (c) { return '<option value="' + c.key + '"' + (pf.cat === c.key ? " selected" : "") + ">" + esc(c.nombre) + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="plist" id="plist"></div>';
    $("pq").addEventListener("input", function () { pf.q = this.value; list(); });
    $("pcat").addEventListener("change", function () { pf.cat = this.value; list(); });
    $("plin").addEventListener("click", function (e) { var b = e.target.closest("[data-lin]"); if (!b) return; pf.lin = b.getAttribute("data-lin"); pf.cat = "todas"; R.tienda(); });
    list();
    function list() {
      var q = pf.q.trim().toLowerCase();
      var arr = D.productos.filter(function (p) { return linea(p) === pf.lin && (pf.cat === "todas" || (p.cats || []).indexOf(pf.cat) > -1) && (!q || p.nombre.toLowerCase().indexOf(q) > -1); });
      $("plist").innerHTML = arr.length ? arr.map(function (p) {
        return '<article class="prow' + (p.visible === false ? " is-hidden" : "") + '"><img src="' + esc(p.img) + '" alt="" width="64" height="64" loading="lazy">' +
          '<div class="prow__txt"><b>' + esc(p.nombre) + "</b><small>" + (p.cats || []).map(catName).join(", ") + (p.visible === false ? " · Oculto" : "") + "</small></div>" +
          '<span class="prow__price">' + (p.precio ? money(p.precio) : "Consultar") + "</span>" +
          '<label class="tgl tgl--sm" title="Stock"><input type="checkbox" data-stock="' + p.id + '"' + (p.stock !== false ? " checked" : "") + "><span></span><em>" + (p.stock !== false ? "Con stock" : "Sin stock") + "</em></label>" +
          '<button class="icon-btn" data-edit="' + p.id + '" aria-label="Editar ' + esc(p.nombre) + '">' + I("edit") + "</button></article>";
      }).join("") : '<div class="empty-sm">' + I("box") + "<p>No hay productos con ese filtro.</p></div>";
    }
    $("plist").addEventListener("click", function (e) { var b = e.target.closest("[data-edit]"); if (b) openForm(b.getAttribute("data-edit")); });
    $("plist").addEventListener("change", function (e) {
      var id = e.target.getAttribute("data-stock"); if (!id) return;
      var p = byId(id); p.stock = e.target.checked; e.target.parentNode.querySelector("em").textContent = p.stock ? "Con stock" : "Sin stock";
      save(p.stock ? "Marcado con stock" : "Marcado sin stock: en la página aparece \"Avisame\"");
    });
  };
  var pm = $("pModal"), editing = null, imgData = null, subiendo = 0;
  $("pClose").innerHTML = I("x"); $("dropIco").innerHTML = I("image");
  function openForm(id) {
    editing = id ? byId(id) : null; imgData = editing ? editing.img : null; subiendo = 0;
    $("pTitle").textContent = editing ? "Editar producto" : "Nuevo producto";
    $("pName").value = editing ? editing.nombre : ""; $("pTipo").value = editing ? editing.tipo || "" : "";
    $("pPrice").value = editing && editing.precio ? editing.precio : ""; $("pDesc").value = editing ? editing.txt || "" : "";
    var sel = editing ? editing.cats || [] : (pf.cat !== "todas" ? [pf.cat] : []);
    $("pLinea").innerHTML = LIN.map(function (l) { return '<option value="' + l.key + '">' + esc(l.nombre) + "</option>"; }).join("");
    $("pLinea").value = editing ? linea(editing) : pf.lin;
    pintarCats(sel);
    $("pStock").checked = editing ? editing.stock !== false : true; $("pVis").checked = editing ? editing.visible !== false : true;
    $("pDelete").hidden = !editing; showImg(imgData); pm.showModal(); setTimeout(function () { $("pName").focus(); }, 50);
  }
  function pintarCats(sel) {
    $("pCats").innerHTML = catsDe($("pLinea").value).map(function (c) {
      return '<label class="chk"><input type="checkbox" value="' + c.key + '"' + (sel.indexOf(c.key) > -1 ? " checked" : "") + "><span>" + esc(c.nombre) + "</span></label>";
    }).join("");
  }
  $("pLinea").addEventListener("change", function () { pintarCats([]); });
  function showImg(src) { $("pPreview").hidden = !src; $("dropEmpty").hidden = !!src; if (src) $("pPreview").src = src; }
  ["pClose", "pCancel"].forEach(function (b) { $(b).addEventListener("click", function () { pm.close(); }); });
  $("pPick").addEventListener("click", function () { $("pFile").click(); });
  $("drop").addEventListener("click", function () { $("pFile").click(); });
  $("drop").addEventListener("dragover", function (e) { e.preventDefault(); this.classList.add("is-over"); });
  $("drop").addEventListener("dragleave", function () { this.classList.remove("is-over"); });
  $("drop").addEventListener("drop", function (e) { e.preventDefault(); this.classList.remove("is-over"); if (e.dataTransfer.files[0]) readImg(e.dataTransfer.files[0]); });
  $("pFile").addEventListener("change", function () { if (this.files[0]) readImg(this.files[0]); this.value = ""; });
  function readImg(file) {
    if (!/^image\//.test(file.type)) { toast("Elegí un archivo de imagen"); return; }
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        // Fondo blanco: sin esto, las fotos PNG sin fondo quedaban negras.
        var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        if (!VA.SERVER) { imgData = c.toDataURL("image/jpeg", 0.8); showImg(imgData); return; }
        // Con servidor la foto se sube y queda guardada con su dirección (api/img/...).
        var turno = subiendo = Date.now(); showImg(c.toDataURL("image/jpeg", 0.8)); toast("Subiendo la foto…");
        c.toBlob(function (blob) {
          fetch("api/upload", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "image/jpeg", "X-VA": "1" }, body: blob })
            .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "No se pudo subir la foto."); return j; }); })
            .then(function (j) { if (subiendo !== turno) return; subiendo = 0; imgData = j.url; toast("Foto lista. Tocá Guardar."); }, function (x) { if (subiendo !== turno) return; subiendo = 0; showImg(imgData); toast(x.message || "No se pudo subir la foto."); });
        }, "image/jpeg", 0.82);
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  $("pForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("pName").value.trim(), price = Math.round(+$("pPrice").value);
    var cats = Array.prototype.map.call($("pCats").querySelectorAll("input:checked"), function (i) { return i.value; });
    if (!name) { $("pName").focus(); toast("Poné el nombre del producto"); return; }
    if (subiendo) { toast("Esperá un segundo: se está subiendo la foto"); return; }
    if (!imgData) { toast("Subí una foto del producto"); return; }
    if (!cats.length) { $("pCats").scrollIntoView({ block: "center" }); toast("Elegí al menos una categoría"); return; }
    var p = (editing && byId(editing.id)) || editing || { id: "p" + Date.now() };
    Object.assign(p, { nombre: name, tipo: $("pTipo").value.trim(), precio: price > 0 ? price : null, txt: $("pDesc").value.trim(), img: imgData, cats: cats, stock: $("pStock").checked, visible: $("pVis").checked, linea: $("pLinea").value === "otros" ? "otros" : "siluma" });
    if (!editing) D.productos.unshift(p);
    pm.close(); save(editing ? "Producto actualizado. Ya se ve en la tienda." : "Producto cargado. Ya se ve en la tienda.");
    if (view === "tienda") R.tienda(); else go("tienda");
  });
  $("pDelete").addEventListener("click", function () {
    if (!editing || !confirm("¿Eliminar \"" + editing.nombre + "\"? No se puede deshacer.")) return;
    D.productos = D.productos.filter(function (p) { return p.id !== editing.id; }); pm.close(); save("Producto eliminado"); R.tienda();
  });

  /* ---------- Pedidos ---------- */
  var ESTADOS = ["Nuevo", "Preparando", "Listo para retirar", "Entregado"];
  R.pedidos = function () {
    if (VA.SERVER && !R.pedidos.fresh) {
      // Trae los pedidos nuevos que llegaron mientras el panel estaba abierto.
      R.pedidos.fresh = true;
      VA.api("pedidos").then(function (j) { D.pedidos = j.pedidos || []; if (view === "pedidos") go("pedidos"); else drawNav(); }, function () {});
      setTimeout(function () { R.pedidos.fresh = false; }, 30000);
    }
    if (!D.pedidos.length) {
      content.innerHTML = '<div class="panel empty-big">' + I("cart") + '<h3>Todavía no hay pedidos</h3><p>Cuando una clienta arma su pedido en la tienda y toca <b>Enviar pedido por WhatsApp</b>, te llega el mensaje y además queda anotado acá.</p><a class="btn btn--primary" href="index.html#tienda" target="_blank" rel="noopener">Probar un pedido</a></div>';
      return;
    }
    content.innerHTML = '<div class="note">' + I("cart") + "<p>Cada pedido de la tienda te llega por WhatsApp y además queda acá. Cambiá el estado a medida que lo preparás.</p></div>" +
      '<div class="orders">' + D.pedidos.map(function (p, i) {
        var tel = telWa(p.tel), aviso = "¡Hola " + p.cliente.split(" ")[0] + "! Tu pedido ya está listo para retirar en " + D.local.direccion + ". ¡Te espero!";
        return '<article class="order panel"><div class="order__head"><div><b>' + esc(p.cliente) + "</b><small>Pedido " + esc(p.id) + " · " + cuando(p.fecha) + "</small></div>" +
          '<label class="select"><span class="sr">Estado</span><select data-est="' + i + '">' + ESTADOS.map(function (e) { return "<option" + (e === p.estado ? " selected" : "") + ">" + e + "</option>"; }).join("") + "</select></label></div>" +
          '<ul class="order__items">' + p.items.map(function (it) { return "<li><span>" + it.qty + " × " + esc(it.nombre) + "</span><span>" + (it.precio ? money(it.precio * it.qty) : "Consultar") + "</span></li>"; }).join("") + "</ul>" +
          '<div class="order__foot"><span class="pill">' + I("store") + "Retira en el gabinete</span>" +
          (tel ? '<a class="btn btn--sm btn--soft" target="_blank" rel="noopener" href="https://wa.me/' + tel + "?text=" + encodeURIComponent(aviso) + '">' + WAI + "Avisar que está listo</a>" : "") +
          "<b>" + money(totalPedido(p)) + "</b></div></article>";
      }).join("") + "</div>";
    content.querySelector(".orders").addEventListener("change", function (e) {
      var i = e.target.getAttribute("data-est"); if (i == null) return;
      var p = D.pedidos[+i]; p.estado = e.target.value; drawNav();
      if (!VA.SERVER) { save("Estado actualizado"); return; }
      VA.api("pedidos", "PUT", { id: p.id, estado: p.estado }).then(function () { toast("Estado actualizado"); }, function (x) { toast(x.message); });
    });
  };

  /* ---------- Turnos (Agendame) ---------- */
  function modoTurnos() { var m = D.local.turnosModo; return m === "reservo" || m === "agendame" ? m : "whatsapp"; }
  R.turnos = function () {
    var m = modoTurnos(), L = D.local;
    var waTurno = "https://wa.me/" + L.wa + "?text=" + encodeURIComponent("Hola Virginia, quería pedir un turno.");
    var linkTurno = m === "whatsapp" ? waTurno : m === "reservo" ? L.reservo : AGENDA;
    var op = function (v, t, d) {
      return '<label class="modo' + (m === v ? " is-on" : "") + '"><input type="radio" name="modo" value="' + v + '"' + (m === v ? " checked" : "") + "><span><b>" + t + "</b><small>" + d + "</small></span></label>";
    };
    content.innerHTML =
      '<form class="panel form-grid" id="modoForm"><h3>¿Cómo reservan tus clientas?</h3><p class="muted">Es lo que pasa cuando alguien toca "Reservar" o "Pedir turno" en tu página. Lo podés cambiar cuando quieras: la página se acomoda sola.</p>' +
      '<div class="modos">' +
      op("whatsapp", "Por WhatsApp", "Se abre tu WhatsApp con el tratamiento (y las zonas de la calculadora) ya escritos. Vos coordinás el día.") +
      op("reservo", "Con Reservo", "Los botones abren tu página de reservas de Reservo.") +
      op("agendame", "Con Agendame", "Eligen día y horario solas y les llegan los recordatorios. Tu agenda ya está armada y esperándote.") + "</div>" +
      '<label class="field" id="reservoF"' + (m === "reservo" ? "" : " hidden") + '><span>Tu link de Reservo</span><input id="reservoUrl" type="url" value="' + esc(L.reservo) + '"></label>' +
      '<div><button class="btn btn--primary" type="submit">Guardar</button></div></form>' +
      '<div class="cols2 cols2--eq">' +
      (m === "agendame"
        ? '<section class="panel panel--cta"><span class="panel__ico">' + I("cal") + "</span><h3>Tu agenda está en Agendame</h3><p>Ahí ves los turnos del día, tus clientas con su historial, los recordatorios para mandar por WhatsApp y quién vino o faltó. Cada botón \"Reservar\" de tu página abre tu Agendame con el tratamiento ya elegido.</p>"
        : '<section class="panel panel--cta"><span class="panel__ico">' + I("cal") + "</span><h3>Agendame, en pausa</h3><p>Tus tratamientos, horarios y fichas siguen guardados. Si querés, andá anotando ahí los turnos que te piden, para practicar: tus clientas no lo ven. Cuando te sientas segura, elegí \"Con Agendame\" arriba.</p>") +
      '<a class="btn btn--light" href="' + AGENDA + '/login" target="_blank" rel="noopener">Abrir mi agenda</a></section>' +
      '<section class="panel"><h3>Links para compartir</h3><p class="muted">Ponelos en tu Instagram, en el estado de WhatsApp o en tu Perfil de Google.</p>' +
      linkRow("Tu página", location.href.replace(/admin(\.html)?.*$/, "")) + linkRow(m === "whatsapp" ? "Pedir turno por WhatsApp" : "Sacar turno online", linkTurno) +
      '<p class="muted small">Horarios y tratamientos de la agenda se cambian dentro de Agendame (Ajustes).</p></section></div>';
    $("modoForm").addEventListener("change", function (e) {
      if (e.target.name !== "modo") return;
      this.querySelectorAll(".modo").forEach(function (l) { l.classList.toggle("is-on", l.querySelector("input").checked); });
      $("reservoF").hidden = e.target.value !== "reservo";
    });
    $("modoForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = this.querySelector("input[name=modo]:checked").value, url = $("reservoUrl").value.trim();
      if (v === "reservo" && !/^https:\/\/\S+$/.test(url)) { $("reservoUrl").focus(); toast("Pegá tu link de Reservo completo, empezando con https://"); return; }
      if (url) D.local.reservo = url;
      D.local.turnosModo = v;
      save(v === "whatsapp" ? "Listo: los turnos de tu página van a tu WhatsApp." : v === "reservo" ? "Listo: los turnos de tu página van a tu Reservo." : "Listo: los turnos de tu página van a tu Agendame.");
      go("turnos");
    });
  };
  content.addEventListener("click", function (e) { var b = e.target.closest("[data-copy]"); if (b) copiar(b.getAttribute("data-copy")); });
  function linkRow(label, url) { return '<div class="linkrow"><div><b>' + label + "</b><small>" + esc(String(url || "").replace(/^https?:\/\//, "")) + '</small></div><button class="btn btn--sm btn--ghost" type="button" data-copy="' + esc(url) + '">' + I("copy") + "Copiar</button></div>"; }
  function copiar(t) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Link copiado"); }, function () { prompt("Copiá el link:", t); }); }


  /* ---------- Reseñas de Google que se ven en la página ---------- */
  function starSel(n, i) { return '<label class="select select--sm"><span class="sr">Estrellas</span><select class="rst" data-i="' + i + '">' + [5, 4, 3, 2, 1].map(function (s) { return '<option value="' + s + '"' + (s == n ? " selected" : "") + ">" + "★★★★★".slice(0, s) + "</option>"; }).join("") + "</select></label>"; }
  function resHtml() {
    var L = D.local;
    return '<form id="resForm" class="res-form"><section class="panel"><div class="panel__head"><h3>Tus reseñas de Google en la página</h3><small class="muted">Copiá acá las reseñas de tu Perfil de Google. Las que no tienen texto no se muestran.</small></div>' +
      '<div class="gsum-edit"><label class="field"><span>Puntaje en Google</span><input id="gNota" value="' + esc(L.googleNota) + '" placeholder="5,0"></label>' +
      '<label class="field"><span>Cantidad de opiniones</span><input id="gTotal" type="number" min="0" value="' + esc(L.googleTotal) + '"></label>' +
      '<label class="field grow"><span>Link a tu ficha de Google</span><input id="gUrl" type="url" value="' + esc(L.googleUrl) + '"></label></div>' +
      '<div id="rlist">' + D.resenas.map(function (r, i) {
        return '<div class="rrow"><div class="rrow__top"><input class="rau" data-i="' + i + '" value="' + esc(r.autor) + '" placeholder="Nombre (ej.: Laura G.)" aria-label="Nombre">' + starSel(r.estrellas, i) +
          '<input class="rfe" data-i="' + i + '" value="' + esc(r.fecha) + '" placeholder="Fecha (ej.: Marzo 2026)" aria-label="Fecha">' +
          '<label class="tgl tgl--sm"><input type="checkbox" class="rvi" data-i="' + i + '"' + (r.visible !== false ? " checked" : "") + "><span></span><em>" + (r.visible !== false ? "En la página" : "Oculta") + "</em></label>" +
          '<button type="button" class="icon-btn icon-btn--sm" data-delr="' + i + '" aria-label="Quitar reseña de ' + esc(r.autor) + '">' + I("trash") + "</button></div>" +
          '<textarea class="rtx" data-i="' + i + '" rows="2" placeholder="Lo que escribió (si dejó solo estrellas, queda vacío)" aria-label="Texto de la reseña">' + esc(r.texto) + "</textarea></div>";
      }).join("") + "</div>" +
      '<div class="res-actions"><button type="button" class="add-row" id="addR">' + I("plus") + 'Agregar reseña</button><a class="link-arrow" href="' + esc(L.googleUrl) + '" target="_blank" rel="noopener">Ver mis reseñas en Google</a></div>' +
      '<div class="savebar savebar--in"><span class="muted">Se ven en "Reseñas de Google" de tu página.</span><button class="btn btn--primary" type="submit">Guardar reseñas</button></div></section></form>' +
      '<h2 class="subhead">Pedir reseñas nuevas</h2>';
  }
  function wireRes() {
    var f = $("resForm");
    function leer() {
      D.local.googleNota = $("gNota").value.trim(); D.local.googleTotal = Math.max(0, Math.round(+$("gTotal").value || 0)); D.local.googleUrl = $("gUrl").value.trim();
      f.querySelectorAll(".rau").forEach(function (x) { D.resenas[+x.dataset.i].autor = x.value.trim(); });
      f.querySelectorAll(".rst").forEach(function (x) { D.resenas[+x.dataset.i].estrellas = +x.value; });
      f.querySelectorAll(".rfe").forEach(function (x) { D.resenas[+x.dataset.i].fecha = x.value.trim(); });
      f.querySelectorAll(".rvi").forEach(function (x) { D.resenas[+x.dataset.i].visible = x.checked; });
      f.querySelectorAll(".rtx").forEach(function (x) { D.resenas[+x.dataset.i].texto = x.value.trim(); });
    }
    f.addEventListener("click", function (e) {
      if (e.target.closest("#addR")) { leer(); D.resenas.unshift({ id: "r" + Date.now(), autor: "", estrellas: 5, fecha: "", visible: true, texto: "" }); R.resenas(); $("content").querySelector(".rau").focus(); }
      var d = e.target.closest("[data-delr]");
      if (d && confirm("¿Quitar esta reseña de tu página?")) { leer(); D.resenas.splice(+d.getAttribute("data-delr"), 1); save("Reseña quitada"); R.resenas(); }
    });
    f.addEventListener("change", function (e) { if (e.target.classList.contains("rvi")) e.target.parentNode.querySelector("em").textContent = e.target.checked ? "En la página" : "Oculta"; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); leer();
      D.resenas = D.resenas.filter(function (r) { return r.autor || r.texto; });
      save("Reseñas guardadas. Ya se ven en tu página."); R.resenas();
    });
  }

  /* ---------- Preguntas frecuentes ---------- */
  R.preguntas = function () {
    content.innerHTML = '<div class="note">' + I("msg") + '<p>Estas preguntas se ven en "Preguntas frecuentes" de tu página. La de los descuentos se arma sola con tus precios, así que no hace falta cargarla.</p></div>' +
      '<form id="fForm"><section class="panel"><div id="flist">' + D.preguntas.map(function (q, i) {
        return '<div class="frow"><div class="frow__num">' + (i + 1) + '</div><div class="frow__fields"><input class="fp" data-i="' + i + '" value="' + esc(q.p) + '" placeholder="Pregunta" aria-label="Pregunta ' + (i + 1) + '">' +
          '<textarea class="fr" data-i="' + i + '" rows="2" placeholder="Respuesta" aria-label="Respuesta ' + (i + 1) + '">' + esc(q.r) + "</textarea></div>" +
          '<div class="frow__btns"><button type="button" class="icon-btn icon-btn--sm" data-up="' + i + '" aria-label="Subir"' + (i ? "" : " disabled") + ">↑</button>" +
          '<button type="button" class="icon-btn icon-btn--sm" data-down="' + i + '" aria-label="Bajar"' + (i < D.preguntas.length - 1 ? "" : " disabled") + ">↓</button>" +
          '<button type="button" class="icon-btn icon-btn--sm" data-delf="' + i + '" aria-label="Quitar pregunta">' + I("trash") + "</button></div></div>";
      }).join("") + "</div>" +
      '<button type="button" class="add-row" id="addF">' + I("plus") + "Agregar pregunta</button></section>" +
      '<div class="savebar"><span class="muted">Los cambios se ven en tu página apenas guardás.</span><button class="btn btn--primary" type="submit">Guardar preguntas</button></div></form>';
    var f = $("fForm");
    function leer() {
      f.querySelectorAll(".fp").forEach(function (x) { D.preguntas[+x.dataset.i].p = x.value.trim(); });
      f.querySelectorAll(".fr").forEach(function (x) { D.preguntas[+x.dataset.i].r = x.value.trim(); });
    }
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.type === "submit") return;
      leer();
      if (b.id === "addF") { D.preguntas.push({ p: "", r: "" }); R.preguntas(); var ps = content.querySelectorAll(".fp"); ps[ps.length - 1].focus(); return; }
      var i;
      if (b.dataset.up) { i = +b.dataset.up; D.preguntas.splice(i - 1, 0, D.preguntas.splice(i, 1)[0]); }
      else if (b.dataset.down) { i = +b.dataset.down; D.preguntas.splice(i + 1, 0, D.preguntas.splice(i, 1)[0]); }
      else if (b.dataset.delf) { if (!confirm("¿Quitar esta pregunta?")) return; D.preguntas.splice(+b.dataset.delf, 1); }
      else return;
      R.preguntas(); toast("Tocá Guardar preguntas para confirmar.");
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); leer();
      D.preguntas = D.preguntas.filter(function (q) { return q.p || q.r; });
      save("Preguntas guardadas. Ya se ven en tu página."); R.preguntas();
    });
  };

  /* ---------- Pedir reseñas ---------- */
  var PLANTILLA = "¡Hola {nombre}! Gracias por venir al centro 💕\n¿Me ayudás con una reseña en Google? Son 30 segundos y me ayuda muchísimo a que otras chicas me encuentren:\n{link}";
  R.resenas = function () {
    var link = D.local.linkResena;
    content.innerHTML = resHtml() + '<div class="cols2 cols2--ask">' +
      '<section class="panel"><h3>Mandar por WhatsApp</h3><p class="muted">Escribí el nombre y el celular de tu clienta. Se abre WhatsApp con el mensaje listo para enviar.</p>' +
      '<form id="askForm"><div class="row2"><label class="field"><span>Nombre</span><input id="aName" placeholder="Ej.: Laura" required></label>' +
      '<label class="field"><span>Celular</span><input id="aPhone" type="tel" inputmode="tel" placeholder="Ej.: 2920 112233" required></label></div>' +
      '<label class="field"><span>Mensaje</span><textarea id="aMsg" rows="5"></textarea><small>Podés cambiarlo. {nombre} y {link} se completan solos.</small></label>' +
      '<div class="wa-box"><small>Así lo va a ver tu clienta</small><div class="bubble" id="aPrev"></div></div>' +
      '<button class="btn btn--primary btn--block" type="submit">' + WAI + "Enviar por WhatsApp</button></form></section>" +
      '<section class="panel qr-card"><h3>QR para el gabinete</h3><p class="muted">Imprimilo y ponelo en la recepción: tu clienta lo escanea y deja su reseña.</p>' +
      '<div class="qr-print" id="qrPrint"><img src="img/mark-va.png" alt="" width="64" height="50"><p class="hand">¿Te gustó tu sesión?</p><div id="qr"></div><small>Escaneá y dejame tu reseña en Google</small></div>' +
      '<div class="qr-actions"><button class="btn btn--ghost btn--sm" type="button" id="copyLink">' + I("copy") + 'Copiar link</button><button class="btn btn--ghost btn--sm" type="button" id="printQr">Imprimir</button></div></section></div>' +
      '<section class="panel"><div class="panel__head"><h3>A quién le pediste reseña</h3><small class="muted">' + D.solicitudes.length + " en total</small></div><div id=\"hist\"></div></section>";
    $("aMsg").value = PLANTILLA; wireRes();
    function msg() { return $("aMsg").value.replace(/\{nombre\}/g, $("aName").value.trim() || "Laura").replace(/\{link\}/g, link); }
    function prev() { $("aPrev").textContent = msg(); }
    ["aName", "aMsg"].forEach(function (id) { $(id).addEventListener("input", prev); }); prev();
    $("askForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var tel = $("aPhone").value.replace(/\D/g, "");
      if (tel.length < 10) { $("aPhone").focus(); toast("Revisá el celular: con característica, sin 0 ni 15"); return; }
      window.open("https://wa.me/" + telWa(tel) + "?text=" + encodeURIComponent(msg()), "_blank", "noopener");
      D.solicitudes.unshift({ nombre: $("aName").value.trim(), tel: $("aPhone").value.trim(), fecha: new Date().toISOString() });
      save("Listo. Se abrió WhatsApp con el mensaje"); $("aName").value = ""; $("aPhone").value = ""; prev(); hist();
    });
    try { new QRCode($("qr"), { text: link, width: 168, height: 168, colorDark: "#5E3540", colorLight: "#FFFFFF", correctLevel: QRCode.CorrectLevel.M }); }
    catch (e) { $("qr").innerHTML = '<p class="muted">No se pudo generar el QR sin internet.</p>'; }
    $("copyLink").addEventListener("click", function () { copiar(link); });
    $("printQr").addEventListener("click", function () { document.body.classList.add("printing-qr"); window.print(); setTimeout(function () { document.body.classList.remove("printing-qr"); }, 500); });
    function hist() {
      $("hist").innerHTML = D.solicitudes.length ? '<ul class="mini">' + D.solicitudes.slice(0, 8).map(function (s) {
        return "<li><div><b>" + esc(s.nombre) + "</b><small>" + esc(s.tel) + "</small></div><small>" + cuando(s.fecha) + '</small><span class="pill pill--ok">' + I("check") + "Enviado</span></li>";
      }).join("") + "</ul>" : '<div class="empty-sm">' + I("send") + "<p>Acá vas a ver a quién le pediste reseña.</p></div>";
    }
    hist();
  };

  /* ---------- Datos y horarios ---------- */
  R.datos = function () {
    var L = D.local;
    var f = function (k, label, help, type) { return '<label class="field"><span>' + label + '</span><input data-k="' + k + '" type="' + (type || "text") + '" value="' + esc(L[k]) + '">' + (help ? "<small>" + help + "</small>" : "") + "</label>"; };
    content.innerHTML = '<form id="dForm"><section class="panel form-grid"><h3>Datos que se ven en tu página</h3>' +
      '<div class="row2">' + f("waVisible", "WhatsApp (como se muestra)", "") + f("wa", "WhatsApp (para los botones)", "Con 549 adelante, sin espacios. Ej.: 5492920523672") + "</div>" +
      '<div class="row2">' + f("direccion", "Dirección", "") + f("instagram", "Instagram", "Sin la @") + "</div>" +
      f("linkResena", "Link para dejar reseña en Google", "Lo sacás de tu Perfil de Google → Pedir reseñas → Compartir.", "url") + "</section>" +
      '<section class="panel form-grid"><h3>Horarios de atención</h3><p class="muted">Se ven en la sección de turnos y en contacto.</p>' +
      '<div id="hrows">' + D.horarios.map(function (h, i) {
        return '<div class="hrow"><input class="hd" data-i="' + i + '" value="' + esc(h.dias) + '" aria-label="Días"><input class="hh" data-i="' + i + '" value="' + esc(h.horas) + '" aria-label="Horario"></div>';
      }).join("") + "</div>" +
      '<label class="field"><span>Nota debajo de los horarios</span><input id="nota" value="' + esc(D.notaHorario) + '"></label></section>' +
      '<section class="panel form-grid"><h3>Tus reels en la página</h3><p class="muted">Se ven en "Novedades", hasta 4. En Instagram abrí el reel, tocá Compartir → Copiar enlace y pegalo acá, uno por renglón.</p>' +
      '<label class="field"><span>Links de los reels</span><textarea id="reels" rows="4" placeholder="https://www.instagram.com/reel/...">' + esc((D.reels || []).join("\n")) + "</textarea></label></section>" +
      '<div class="savebar"><span class="muted">Los cambios se ven en tu página apenas guardás.</span><button class="btn btn--primary" type="submit">Guardar cambios</button></div></form>' +
      (VA.SERVER
        ? '<section class="panel"><h3>¿Te equivocaste?</h3><p class="muted">Vuelve tu página a como estaba antes del último cambio que guardaste. Si tocás de nuevo, lo rehace.</p><button class="btn btn--ghost" type="button" id="undo"' + (canUndo ? "" : " disabled") + ">Deshacer el último cambio</button></section>"
        : '<section class="panel danger"><h3>Volver a la demo original</h3><p class="muted">Borra los productos, precios, promos y pedidos que cambiaste en este navegador.</p><button class="btn btn--ghost" type="button" id="resetAll">Restablecer demo</button></section>');
    $("dForm").addEventListener("submit", function (e) {
      e.preventDefault();
      this.querySelectorAll("[data-k]").forEach(function (i) { L[i.getAttribute("data-k")] = i.value.trim(); });
      L.wa = L.wa.replace(/\D/g, ""); L.instagram = L.instagram.replace(/^@/, "");
      this.querySelectorAll(".hd").forEach(function (i) { D.horarios[+i.dataset.i].dias = i.value.trim(); });
      this.querySelectorAll(".hh").forEach(function (i) { D.horarios[+i.dataset.i].horas = i.value.trim(); });
      D.notaHorario = $("nota").value.trim();
      var links = $("reels").value.split(/\s+/).map(function (u) { return u.trim(); }).filter(Boolean);
      var mal = links.filter(function (u) { return !/^https:\/\/(www\.)?instagram\.com\/(reel|p)\/[\w-]+/.test(u); });
      if (mal.length) { $("reels").focus(); toast("Ese link no es de un reel: copialo desde Instagram con Compartir → Copiar enlace"); return; }
      D.reels = links.slice(0, 4);
      save("Datos guardados. Ya se ven en tu página.");
    });
    if ($("resetAll")) $("resetAll").addEventListener("click", function () { if (confirm("¿Restablecer la demo? Se pierden los cambios hechos en este navegador.")) { VA.reset(); D = VA.load(); toast("Demo restablecida"); go("inicio"); } });
    if ($("undo")) $("undo").addEventListener("click", function () {
      if (!confirm("¿Volver tu página a como estaba antes del último cambio?")) return;
      VA.api("undo", "POST", {}).then(cargar).then(function () { toast("Listo, volvió a como estaba."); go("datos"); }, function (x) { toast(x.message); });
    });
  };

  /* ---------- Mi contraseña ---------- */
  R.cuenta = function () {
    content.innerHTML =
      '<form class="panel form-grid" id="passForm" autocomplete="on"><h3>Cambiar mi contraseña</h3>' +
      '<p class="muted">Usá una que no uses en otro lado, de al menos 8 caracteres. Al cambiarla se cierra tu panel en los otros celulares o compus donde lo tengas abierto.</p>' +
      '<input type="text" name="username" value="virginia" autocomplete="username" hidden>' +
      '<label class="field"><span>Contraseña actual</span><input id="pwAct" type="password" autocomplete="current-password" required></label>' +
      '<label class="field"><span>Contraseña nueva</span><input id="pwNew" type="password" autocomplete="new-password" minlength="8" maxlength="100" required></label>' +
      '<label class="field"><span>Repetí la nueva</span><input id="pwRep" type="password" autocomplete="new-password" minlength="8" maxlength="100" required></label>' +
      '<label class="check"><input type="checkbox" id="pwVer"> Mostrar las contraseñas</label>' +
      '<p class="login__err" id="pwErr" role="alert" hidden></p>' +
      '<div><button class="btn btn--primary" type="submit">Guardar contraseña nueva</button></div></form>' +
      '<section class="panel"><h3>¿Te la olvidaste?</h3><p class="muted">Escribile a Mirko y te la restablece.</p></section>';
    function err(m) { $("pwErr").textContent = m; $("pwErr").hidden = !m; }
    $("pwVer").addEventListener("change", function () {
      var t = this.checked ? "text" : "password";
      ["pwAct", "pwNew", "pwRep"].forEach(function (id) { $(id).type = t; });
    });
    $("passForm").addEventListener("submit", function (e) {
      e.preventDefault(); err("");
      var a = $("pwAct").value, n = $("pwNew").value, r = $("pwRep").value;
      if (n.length < 8) { err("La nueva tiene que tener al menos 8 caracteres."); $("pwNew").focus(); return; }
      if (n !== r) { err("Las dos contraseñas nuevas no coinciden."); $("pwRep").focus(); return; }
      if (n === a) { err("La nueva tiene que ser distinta de la actual."); $("pwNew").focus(); return; }
      if (!VA.SERVER) { toast("En la demo la contraseña no se cambia."); return; }
      var b = this.querySelector("button[type=submit]"); b.disabled = true;
      VA.api("password", "POST", { actual: a, nueva: n }).then(function () {
        $("passForm").reset(); ["pwAct", "pwNew", "pwRep"].forEach(function (id) { $(id).type = "password"; });
        toast("Listo, tu contraseña nueva ya quedó guardada.");
      }, function (x) {
        if (x.status === 401) { salir(x.message); return; }
        err(x.message);
      }).then(function () { b.disabled = false; });
    });
  };

  if (VA.SERVER) {
    VA.api("me").then(function (j) { if (j.logged) return cargar().then(enter); }).then(null, function () {});
  } else {
    var logged = false;
    try { logged = !!sessionStorage.getItem("va_in"); } catch (x) {}
    if (logged) enter();
  }
})();
