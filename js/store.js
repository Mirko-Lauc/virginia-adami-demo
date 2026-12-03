/* Datos compartidos entre la página y el panel.
   Demo: los cambios del panel se guardan en el navegador (localStorage).
   En la versión final se guardan en un servidor y se ven para todas. */
(function () {
  "use strict";
  var KEY = "va_data_v2"; // v2: página final (textos y preguntas nuevas)
  var LISTAS = ["horarios", "zonas", "tratamientos", "promos", "cats", "productos", "pedidos", "solicitudes", "resenas", "preguntas"];
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  function load() {
    var d = clone(window.VA_DEFAULT);
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s) {
        Object.assign(d.local, s.local || {});
        if (s.descuentos) d.descuentos = s.descuentos;
        if (typeof s.efectivo === "number") d.efectivo = s.efectivo;
        if (typeof s.notaHorario === "string") d.notaHorario = s.notaHorario;
        LISTAS.forEach(function (k) { if (Array.isArray(s[k])) d[k] = s[k]; });
      }
    } catch (e) {}
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  function pesos(n) { return "$" + Math.round(n || 0).toLocaleString("es-AR"); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hoyISO() { var t = new Date(); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); }
  // Una promo se ve si está activa y no venció
  function promoVigente(p) { return p.activa && (!p.hasta || p.hasta >= hoyISO()); }
  function fechaCorta(iso) { try { return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", { day: "numeric", month: "long" }); } catch (e) { return iso; } }

  window.VA = { load: load, save: save, reset: reset, pesos: pesos, esc: esc, promoVigente: promoVigente, fechaCorta: fechaCorta, KEY: KEY };
})();
