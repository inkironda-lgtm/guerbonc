/* Slider principal. Los slides se editan en content/slides.js (no hace falta tocar este archivo). */
(function () {
  "use strict";
  var MS = 7000; /* milisegundos que dura cada slide */
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mk(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) { e.textContent = x; if (/^\[AGREGAR/.test(x)) e.setAttribute("data-ph", ""); }
    return e;
  }
  /* Indicador de la referencia: cada slide es una marca. La que pasó es un círculo hueco, la siguiente un rombo,
     las demás puntos; la actual es el aro con punto, que se desliza de una marca a la otra al cambiar de slide. */
  var SLOT = '<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle class="s-done" cx="14" cy="14" r="7.5" fill="none" stroke="currentColor" stroke-width="1"/><path class="s-next" d="M14 11.2 16.8 14 14 16.8 11.2 14Z" fill="none" stroke="currentColor" stroke-width=".8"/><circle class="s-later" cx="14" cy="14" r="2.7" fill="currentColor"/></svg>';
  var RING = '<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" stroke-width="3.6"/><circle cx="14" cy="14" r="3" fill="currentColor"/></svg>';

  function pics(cls, list) {
    var ul = mk("ul", cls);
    list.forEach(function (src) {
      var li = mk("li"), im = mk("img");
      im.src = src; im.alt = ""; im.loading = "lazy"; im.decoding = "async";
      li.append(im); ul.append(li);
    });
    return ul;
  }

  window.initSlider = function (root, slides) {
    var n = slides.length, cur = 0, timer = 0, hold = false, auto = !rm, x0 = null;
    var stage = mk("div", "sl-stage"), ctl = mk("div", "sl-ctl"), ind = mk("div", "sl-ind");
    var count = mk("span", "sl-n"), ring = mk("span", "sl-ring"), sq = mk("span", "sl-sq"), els = [], ds = [];
    root.style.setProperty("--ms", MS + "ms");

    slides.forEach(function (s, i) {
      var f = mk("article", "sl"), bg = mk("div", "sl-bg"), row = mk("div", "sl-row"), b = mk("div", "sl-body");
      f.setAttribute("aria-roledescription", "slide");
      f.setAttribute("aria-label", (i + 1) + " de " + n);
      if (s.video) {
        var v = mk("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
        if (s.image) v.poster = s.image;
        v.src = s.video; bg.append(v);
      } else if (s.image) {
        var im = mk("img"); im.src = s.image; im.alt = ""; im.decoding = "async";
        if (s.focus) im.style.objectPosition = s.focus; /* qué parte de la foto queda a la vista */
        if (i) im.loading = "lazy";
        bg.append(im);
      }
      f.append(bg);
      if (s.layout === "grid") {
        /* Mosaico de trabajos: s.images es la lista de imágenes cuadradas */
        var g = pics("sl-mosaic", s.images || []);
        row.append(mk("h2", "sr", s.alt || "Trabajos"), g);
      } else {
        b.append(mk("h2", "sl-t", s.title), mk("p", "sl-x", s.text));
        if (s.button && s.button.label) { var a = mk("a", "btn fill", s.button.label); a.href = s.button.href || "#"; b.append(a); }
        row.append(b);
        if (s.layout === "team") row.append(pics("sl-team", s.images || []));
      }
      f.append(row);
      if (s.ticker && s.ticker.length) {
        var tk = mk("ul", "sl-ticker");
        s.ticker.forEach(function (t) { tk.append(mk("li", "", t)); });
        f.append(tk);
      }
      stage.append(f); els.push(f);

      var d = mk("button", "sl-dot");
      d.type = "button"; d.setAttribute("aria-label", "Ir a la slide " + (i + 1));
      d.innerHTML = SLOT;
      d.addEventListener("click", function () { go(i); });
      ind.append(d); ds.push(d);
    });

    ring.innerHTML = RING; ind.append(ring);
    sq.innerHTML = "<i></i><i></i><i></i>"; sq.setAttribute("aria-hidden", "true"); /* los 3 cuadrados rojos marcan el tiempo del slide */

    function btn(txt, label, fn) {
      var b = mk("button", "sl-btn", txt);
      b.type = "button"; b.setAttribute("aria-label", label); b.addEventListener("click", fn);
      return b;
    }
    var pause = mk("button", "sl-pause"); pause.type = "button";
    function label() {
      pause.textContent = auto ? "Pausar" : "Reproducir";
      pause.setAttribute("aria-label", auto ? "Pausar el avance automático" : "Reanudar el avance automático");
      root.classList.toggle("is-static", !auto);
    }
    pause.addEventListener("click", function () { auto = !auto; label(); run(); });

    function run() {
      clearTimeout(timer);
      sq.classList.remove("run"); void sq.offsetWidth; sq.classList.add("run");
      if (auto && !hold) timer = setTimeout(function () { if (document.hidden) run(); else go(cur + 1); }, MS);
    }
    function go(i) {
      cur = (i + n) % n;
      els.forEach(function (e, k) {
        var on = k === cur, v = e.querySelector("video");
        e.classList.toggle("on", on); e.inert = !on;
        if (v) { if (on && !rm) v.play().catch(function () {}); else v.pause(); }
      });
      ds.forEach(function (d, k) {
        d.className = "sl-dot " + (k < cur ? "is-done" : k === cur ? "is-on" : k === cur + 1 ? "is-next" : "is-later");
        if (k === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      ring.style.setProperty("--i", cur);
      if (!rm && ring.firstChild.animate) ring.firstChild.animate([{ transform: "scale(.6)" }, { transform: "scale(1.2)", offset: .6 }, { transform: "scale(1)" }], { duration: 650, delay: 380, easing: "ease-out" });
      count.textContent = (cur + 1) + "/" + n;
      run();
    }

    /* Se detiene mientras el mouse o el foco están sobre el slider */
    function hold_(v) { hold = v; root.classList.toggle("paused", v); if (v) clearTimeout(timer); else run(); }
    root.addEventListener("mouseenter", function () { hold_(true); });
    root.addEventListener("mouseleave", function () { hold_(false); });
    root.addEventListener("focusin", function () { hold_(true); });
    root.addEventListener("focusout", function () { hold_(false); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(cur - 1); else if (e.key === "ArrowRight") go(cur + 1);
    });
    /* Deslizar con el dedo en celulares */
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    stage.addEventListener("pointerup", function (e) {
      if (x0 != null && Math.abs(e.clientX - x0) > 50) go(cur + (e.clientX < x0 ? 1 : -1));
      x0 = null;
    });

    ctl.append(count, ind, sq,
      btn("\u2039", "Slide anterior", function () { go(cur - 1); }),
      btn("\u203A", "Slide siguiente", function () { go(cur + 1); }),
      pause);
    root.append(stage, ctl);
    label(); go(0);
  };
})();
