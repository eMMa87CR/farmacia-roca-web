(function () {
  "use strict";

  document.documentElement.classList.add("js");

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "]", e); }
  }

  var brand = window.__BRAND__ || {};
  var WA = brand.whatsapp || "542974326435";
  var HORARIOS = brand.horarios || {};
  var OFFSET = typeof brand.utcOffset === "number" ? brand.utcOffset : -3;
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  // ---------- Hora local de la farmacia ----------
  // Se calcula en hora argentina aunque el visitante tenga otro huso.
  function ahora() {
    var d = new Date(Date.now() + OFFSET * 3600000);
    return {
      dia: d.getUTCDay(),
      min: d.getUTCHours() * 60 + d.getUTCMinutes(),
      fecha: d
    };
  }
  function aMin(hhmm) {
    var p = hhmm.split(":");
    return +p[0] * 60 + +p[1];
  }
  function hora(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + (m ? ":" + (m < 10 ? "0" : "") + m : "");
  }
  function tramos(dia) {
    return (HORARIOS[dia] || []).map(function (t) { return [aMin(t[0]), aMin(t[1])]; });
  }

  function proximaApertura(n) {
    var hoy = tramos(n.dia);
    for (var i = 0; i < hoy.length; i++) {
      if (hoy[i][0] > n.min) return { dias: 0, dia: n.dia, min: hoy[i][0] };
    }
    for (var k = 1; k <= 7; k++) {
      var dia = (n.dia + k) % 7, t = tramos(dia);
      if (t.length) return { dias: k, dia: dia, min: t[0][0] };
    }
    return null;
  }

  function cuando(p) {
    if (!p) return "";
    if (p.dias === 0) return "a las " + hora(p.min);
    if (p.dias === 1) return "mañana a las " + hora(p.min);
    return "el " + DIAS[p.dia] + " a las " + hora(p.min);
  }

  function calcularEstado() {
    var n = ahora(), hoy = tramos(n.dia);
    for (var i = 0; i < hoy.length; i++) {
      if (n.min >= hoy[i][0] && n.min < hoy[i][1]) {
        var resta = hoy[i][1] - n.min;
        return {
          abierto: true,
          pronto: resta <= 30,
          detalle: resta <= 30 ? "Cierra en " + resta + " min, a las " + hora(hoy[i][1])
                               : "Hasta las " + hora(hoy[i][1]),
          dia: n.dia
        };
      }
    }
    var p = proximaApertura(n);
    return { abierto: false, pronto: false, detalle: "Abre " + cuando(p), proxima: p, dia: n.dia };
  }

  function initEstado() {
    var box = document.querySelector("[data-estado]");
    if (!box) return;
    var palabra = box.querySelector("[data-estado-palabra]");
    var detalle = box.querySelector("[data-estado-detalle]");
    var nota = document.querySelector("[data-respuesta]");
    var mini = document.querySelector("[data-estado-mini]");
    var hoyBox = document.querySelector("[data-hoy]");
    var filas = document.querySelectorAll("[data-horario] [data-dias]");

    function pintar() {
      var e = calcularEstado();
      box.hidden = false;
      box.classList.toggle("is-abierto", e.abierto && !e.pronto);
      box.classList.toggle("is-pronto", e.pronto);
      box.classList.toggle("is-cerrado", !e.abierto);
      palabra.textContent = e.abierto ? "Abierto" : "Cerrado";
      detalle.textContent = e.detalle;
      filas.forEach(function (f) {
        var dias = f.getAttribute("data-dias").split(" ");
        f.classList.toggle("is-hoy", dias.indexOf(String(e.dia)) !== -1);
      });
      if (mini) {
        mini.hidden = false;
        mini.className = "estado-mini " + (e.abierto ? (e.pronto ? "is-pronto" : "is-abierto") : "is-cerrado");
        var hoyT = tramos(e.dia).map(function (t) { return hora(t[0]) + " a " + hora(t[1]); });
        mini.innerHTML = "";
        var b = document.createElement("b");
        b.textContent = (e.abierto ? "Abierto" : "Cerrado") + " · " + e.detalle;
        var s1 = document.createElement("span");
        s1.textContent = "Hoy: " + (hoyT.length ? hoyT.join(" y ") + " hs" : "cerrado");
        var s2 = document.createElement("span");
        var a = document.createElement("a");
        a.href = brand.mapa || "#como-llegar"; a.target = "_blank"; a.rel = "noopener";
        a.textContent = "Avda. Polonia 324";
        s2.appendChild(a);
        mini.appendChild(b); mini.appendChild(s1); mini.appendChild(s2);
      }
      if (hoyBox) {
        var ht = tramos(e.dia).map(function (t) { return hora(t[0]) + " a " + hora(t[1]); });
        hoyBox.textContent = "Hoy: " + (ht.length ? ht.join(" y ") + " hs" : "cerrado");
      }
      if (nota) {
        nota.textContent = e.abierto
          ? "Estamos atendiendo: te contestamos en un rato."
          : "Ahora estamos cerrados: te contestamos cuando abrimos, " + cuando(e.proxima) + ".";
      }
    }
    pintar();
    setInterval(pintar, 60000);
  }

  // ---------- WhatsApp ----------
  function openWhatsApp(text) {
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
    // Sin "noopener" en window.open: con esa opción devuelve null siempre
    // y no se podría detectar un bloqueo. Se corta el vínculo a mano.
    var win = window.open(url, "_blank");
    if (win) { try { win.opener = null; } catch (e) {} }
    else window.location.href = url;
    return url;
  }

  function fail(form, field, msg) {
    var box = form.querySelector(".form-error");
    if (box) box.textContent = msg;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      if (box && box.id) field.setAttribute("aria-describedby", box.id);
      field.focus();
    }
  }
  function clearState(form) {
    var box = form.querySelector(".form-error");
    if (box) box.textContent = "";
    var ok = form.querySelector("[data-form-ok]");
    if (ok) ok.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
  }
  function confirmar(form, url) {
    var ok = form.querySelector("[data-form-ok]");
    if (!ok) return;
    ok.textContent = "Abrimos WhatsApp con tu mensaje. ¿No se abrió? ";
    var a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Tocá acá";
    ok.appendChild(a);
    ok.hidden = false;
  }

  function initPuerta() {
    var form = document.querySelector('[data-wa-form="puerta"]');
    if (!form) return;
    var campo = form.elements.text;
    form.addEventListener("input", function () { clearState(form); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearState(form);
      var t = campo.value.trim();
      if (t.length < 3) {
        fail(form, campo, "Escribí qué necesitás: un producto, una receta o tu obra social.");
        return;
      }
      confirmar(form, openWhatsApp("Hola Farmacia Roca, " + t));
    });
  }

  function initCabecera() {
    var h = document.querySelector("[data-cabecera]");
    if (!h) return;
    var up = function () { h.classList.toggle("is-scrolled", window.scrollY > 8); };
    up();
    window.addEventListener("scroll", up, { passive: true });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  function boot() {
    safe(initYear, "initYear");
    safe(initCabecera, "initCabecera");
    safe(initEstado, "initEstado");
    safe(initPuerta, "initPuerta");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
