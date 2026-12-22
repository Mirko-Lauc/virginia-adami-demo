/* Datos compartidos entre la página y el panel.
   Con servidor (Cloudflare, ver functions/): lo guardado viene en window.VA_SAVED (api/datos) y el panel guarda en api/content.
   Sin servidor (la demo en GitHub Pages): los cambios del panel se guardan en este navegador (localStorage). */
(function () {
  "use strict";
  var KEY = "va_data_v2"; // v2: página final (textos y preguntas nuevas)
  var SERVER = typeof window.VA_SAVED !== "undefined";
  var LISTAS = ["horarios", "zonas", "tratamientos", "promos", "cats", "catsOtros", "productos", "pedidos", "solicitudes", "resenas", "preguntas", "reels"];
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  function merge(d, s) {
    if (!s) return d;
    Object.assign(d.local, s.local || {});
    if (s.descuentos) d.descuentos = s.descuentos;
    if (typeof s.efectivo === "number") d.efectivo = s.efectivo;
    if (typeof s.notaHorario === "string") d.notaHorario = s.notaHorario;
    LISTAS.forEach(function (k) { if (Array.isArray(s[k])) d[k] = s[k]; });
    return d;
  }
  function load() {
    var d = clone(window.VA_DEFAULT);
    if (SERVER) { d.pedidos = []; d.solicitudes = []; return merge(d, window.VA_SAVED); }
    try { merge(d, JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) {}
    return d;
  }

  // Pedidos al servidor. Devuelve una promesa con el JSON (o un error con el mensaje para mostrar).
  function api(path, method, body) {
    return fetch("api/" + path, {
      method: method || "GET",
      credentials: "same-origin",
      headers: body === undefined ? { "X-VA": "1" } : { "Content-Type": "application/json", "X-VA": "1" },
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || "No se pudo guardar. Revisá tu conexión."); e.status = r.status; e.data = j; throw e; }
        return j;
      });
    }, function () { throw new Error("Sin conexión. Revisá internet y probá de nuevo."); });
  }

  // Guardar: con servidor devuelve una promesa; en la demo, true o false.
  function save(d, vistas) {
    if (SERVER) {
      var c = clone(d); delete c.pedidos; if (vistas) c._vistas = vistas.slice(-40);
      return api("content", "PUT", c);
    }
    try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  // Junta lo que cambió este panel (mio, a partir de base) con lo que guardó otro aparato (otro).
  function juntar(base, mio, otro) {
    var igual = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
    var conId = function (l) { return Array.isArray(l) && l.every(function (x) { return x && x.id; }); };
    var porId = function (l) { var m = {}; (l || []).forEach(function (x) { m[x.id] = x; }); return m; };
    var out = clone(mio);
    Object.keys(otro).forEach(function (k) {
      var b = base[k], m = mio[k], o = otro[k];
      if (igual(m, b)) { out[k] = k === "local" ? Object.assign({}, m, o) : clone(o); return; }
      if (k === "local") {
        Object.keys(o).forEach(function (c) { if (igual(m[c], (b || {})[c])) out.local[c] = o[c]; });
        return;
      }
      if (!conId(m) || !conId(o) || !conId(b || [])) return; // sin id (precios, horarios): vale lo de este panel
      var B = porId(b), M = porId(m), O = porId(o);
      out[k] = clone(m.filter(function (x) { return !O[x.id] && (!B[x.id] || !igual(x, B[x.id])); }).concat(
        o.filter(function (x) { return M[x.id] || !B[x.id]; }).map(function (x) { return M[x.id] && !igual(M[x.id], B[x.id]) ? M[x.id] : x; })));
    });
    return out;
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  function pesos(n) { return "$" + Math.round(n || 0).toLocaleString("es-AR"); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hoyISO() { var t = new Date(); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); }
  // Una promo se ve si está activa y no venció
  function promoVigente(p) { return p.activa && (!p.hasta || p.hasta >= hoyISO()); }
  function fechaCorta(iso) { try { return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", { day: "numeric", month: "long" }); } catch (e) { return iso; } }

  window.VA = { load: load, merge: merge, juntar: juntar, save: save, reset: reset, api: api, SERVER: SERVER, pesos: pesos, esc: esc, promoVigente: promoVigente, fechaCorta: fechaCorta, KEY: KEY };
})();
