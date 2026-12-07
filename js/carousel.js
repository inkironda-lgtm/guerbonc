/* Carrusel 3D de trabajos. Los datos se editan en content/works.js (no hace falta tocar este archivo).
   Se mueve arrastrando, con las flechas, con el teclado o tocando una tarjeta de los costados. */
(function () {
  "use strict";
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mk(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) { e.textContent = x; if (/^\[AGREGAR/.test(x)) e.setAttribute("data-ph", ""); }
    return e;
  }

  window.initCarousel = function (W, cta) {
    var n = W.length, pos = 0, target = 0, raf = 0, drag = null, moved = false, shown = -1;
    var root = mk("div", "wk"), stage = mk("div", "wk-stage"), cards = [], cw = 300, sp = 220;
    root.setAttribute("aria-roledescription", "carrusel");
    root.setAttribute("aria-label", "Trabajos");
    stage.tabIndex = 0;

    W.forEach(function (w, i) {
      var c = mk("article", "wk-card"), im = mk("div", "wk-img"), cap = mk("div", "wk-cap");
      if (w.image) {
        var img = mk("img"); img.src = w.image; img.alt = w.alt || ""; img.decoding = "async"; img.draggable = false;
        if (i > 2) img.loading = "lazy";
        im.append(img);
      } else im.append(mk("div", "ph-box", "[AGREGAR IMAGEN DEL TRABAJO]"));
      cap.append(mk("i", "wk-dot"), mk("span", "", w.title));
      im.append(cap); c.append(im);
      c.setAttribute("aria-roledescription", "slide");
      c.setAttribute("aria-label", (i + 1) + " de " + n);
      c.addEventListener("click", function () {
        if (moved) return;
        var k = rel(i, Math.round(pos));
        if (k !== 0) go(Math.round(pos) + k);
      });
      stage.append(c); cards.push(c);
    });

    var info = mk("div", "wk-info"), title = mk("h3", "wk-t"), text = mk("p", "wk-x");
    info.setAttribute("aria-live", "polite");
    info.append(title, text);
    function btn(txt, label, fn) {
      var b = mk("button", "wk-btn", txt);
      b.type = "button"; b.setAttribute("aria-label", label); b.addEventListener("click", fn);
      return b;
    }
    var count = mk("span", "wk-n"), ctl = mk("div", "wk-ctl");
    ctl.append(btn("\u2039", "Trabajo anterior", function () { go(Math.round(target) - 1); }), count,
               btn("\u203A", "Trabajo siguiente", function () { go(Math.round(target) + 1); }));
    root.append(stage, info, ctl);
    if (cta && cta[0]) { var a = mk("a", "btn fill", cta[0]); a.href = cta[1] || "#"; root.append(a); }

    /* distancia más corta (con vuelta) entre la tarjeta i y la posición p */
    function rel(i, p) { var d = (((i - p) % n) + n) % n; return d > n / 2 ? d - n : d; }

    function render() {
      cards.forEach(function (c, i) {
        var d = rel(i, pos), a = Math.abs(d), s = d < 0 ? -1 : 1;
        var x = s * (Math.min(a, 1) * sp + Math.max(Math.min(a, 2) - 1, 0) * sp * 0.5 + Math.max(a - 2, 0) * sp * 0.2);
        var z = -Math.min(a, 2.5) * cw * 0.4;
        var rot = -Math.max(-1, Math.min(1, d)) * 42;
        var sc = 1 - Math.min(a, 2) * 0.07;
        var op = a > 2.2 ? 0 : a > 1.5 ? (2.2 - a) / 0.7 : 1;
        c.style.transform = "translate3d(" + x.toFixed(1) + "px,0," + z.toFixed(1) + "px) rotateY(" + rot.toFixed(1) + "deg) scale(" + sc.toFixed(3) + ")";
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = Math.round(100 - a * 10);
        c.style.pointerEvents = op < 0.05 ? "none" : "";
        c.style.setProperty("--dim", (Math.min(a, 1.6) * 0.22).toFixed(3));
      });
      var idx = ((Math.round(pos) % n) + n) % n;
      if (idx !== shown) {
        shown = idx;
        title.textContent = W[idx].title; text.textContent = W[idx].text;
        title.toggleAttribute("data-ph", /^\[AGREGAR/.test(W[idx].title)); text.toggleAttribute("data-ph", /^\[AGREGAR/.test(W[idx].text));
        count.textContent = (idx + 1) + "/" + n;
        cards.forEach(function (c, i) { if (i === idx) c.removeAttribute("aria-hidden"); else c.setAttribute("aria-hidden", "true"); });
      }
    }
    function tick() {
      var diff = target - pos;
      if (Math.abs(diff) < 0.002) { pos = target; render(); raf = 0; return; }
      pos += diff * 0.14; render(); raf = requestAnimationFrame(tick);
    }
    function go(t) {
      target = t;
      if (rm) { pos = t; render(); return; }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function measure() { cw = cards[0].offsetWidth; sp = cw * 0.74; render(); }

    /* Arrastrar con mouse o dedo */
    stage.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      drag = { x: e.clientX, p0: pos, lx: e.clientX, lt: performance.now(), v: 0 };
      moved = false; cancelAnimationFrame(raf); raf = 0; target = pos;
    });
    addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) moved = true;
      var t = performance.now(); drag.v = (e.clientX - drag.lx) / Math.max(1, t - drag.lt); drag.lx = e.clientX; drag.lt = t;
      if (moved) { pos = drag.p0 - dx / sp; render(); }
    });
    function end() {
      if (!drag) return;
      var d = drag; drag = null;
      if (moved) { var t = Math.round(pos - d.v * 220 / sp); t = Math.max(d.p0 - 2, Math.min(d.p0 + 2, t)); go(Math.round(t)); }
      setTimeout(function () { moved = false; }, 0);
    }
    addEventListener("pointerup", end); addEventListener("pointercancel", end);
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(Math.round(target) - 1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { go(Math.round(target) + 1); e.preventDefault(); }
    });
    addEventListener("resize", measure);
    requestAnimationFrame(measure);
    render();
    return root;
  };
})();
