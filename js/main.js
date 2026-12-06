/* Arma la página con lo que hay en /content. Para cambiar textos NO hace falta tocar este archivo. */
(function () {
  "use strict";
  var S = window.SITE, C = window.CONTACT, ICONS = window.ICONS || {};
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  function setText(e, t) {
    e.textContent = t;
    if (/^\[AGREGAR/.test(t)) e.setAttribute("data-ph", ""); else e.removeAttribute("data-ph");
  }
  function el(tag, cls, text, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) setText(e, text);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    return e;
  }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.append(arguments[i]); return p; }
  function link(cls, label, href) { var a = el("a", cls, label); a.href = href; return a; }
  function icon(name) { var s = el("span"); s.innerHTML = ICONS[name] || ""; return s.firstChild; }
  function waUrl(n) { return "https://wa.me/" + n + (C.whatsappMessage ? "?text=" + encodeURIComponent(C.whatsappMessage) : ""); }
  function ext(a) { a.target = "_blank"; a.rel = "noopener"; return a; }
  function title(sec, d) { var h = el("h2", "h2 rv", d.title); h.id = sec.id + "-t"; sec.setAttribute("aria-labelledby", h.id); return h; }
  function fill(id, node) { $("#" + id).append(node); }
  function img(src, alt) { return el("img", "", null, { src: src, alt: alt || "", loading: "lazy", decoding: "async" }); }

  /* Menú */
  var hd = $(".hd"), nav = $("#nav"), burger = $(".burger"), ul = el("ul");
  S.nav.forEach(function (n) { add(ul, add(el("li"), link("nl", n[0], n[1]))); });
  nav.append(ul);
  function menu(open) {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("lock", open);
  }
  burger.addEventListener("click", function () { menu(burger.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  /* A. Inicio */
  window.initSlider($("#inicio"), window.SLIDES);

  /* B. Quiénes somos: fila de retratos + ficha de la persona elegida */
  function team(T) {
    var box = el("div", "team rv"), row = el("div", "t-row"), info = el("div", "t-info");
    var nm = el("h3", "t-nm"), role = el("p", "t-role"), bio = el("p", "t-bio"), btns = [];
    function show(i) {
      var m = T[i];
      btns.forEach(function (b, k) { b.setAttribute("aria-pressed", k === i); });
      setText(nm, m.name); setText(role, m.role); setText(bio, m.bio);
    }
    T.forEach(function (m, i) {
      var b = el("button", "t-btn", null, { type: "button", "aria-pressed": "false", "aria-label": m.name });
      b.append(m.photo ? el("img", "t-img", null, { src: m.photo, alt: "", loading: "lazy", decoding: "async" }) : el("span", "t-img ph-box", "[AGREGAR FOTOGRAFÍA]"));
      ["click", "mouseenter", "focus"].forEach(function (ev) { b.addEventListener(ev, function () { show(i); }); });
      btns.push(b); row.append(b);
    });
    add(info, add(el("div"), nm, role), bio); add(box, row, info); show(0);
    return box;
  }
  fill("quienes-somos", add(el("div", "wrap"), title($("#quienes-somos"), S.about), el("p", "lede rv", S.about.intro), team(window.TEAM)));

  /* C. Qué hacemos */
  var sv = el("div", "sv");
  window.SERVICES.forEach(function (x) {
    var r = add(el("article", "sv-row rv"), el("h3", "sv-t", x.title), el("p", "sv-x", x.text));
    if (x.image) r.append(el("img", "sv-img", null, { src: x.image, alt: "", loading: "lazy", decoding: "async" }));
    sv.append(r);
  });
  fill("que-hacemos", add(el("div", "wrap"), title($("#que-hacemos"), S.services), el("p", "lede rv", S.services.intro), sv));

  /* D. Trabajos: pieza sobre contenedor, con texto debajo */
  var wk = el("div", "works");
  window.WORKS.forEach(function (x) {
    var f = x.href ? link("w rv", null, x.href) : el("div", "w rv");
    var box = el("div", "w-box");
    box.append(x.image ? img(x.image, x.alt) : el("div", "ph-box", "[AGREGAR IMAGEN DEL TRABAJO]"));
    add(f, box, el("h3", "w-t", x.title), el("p", "w-x", x.text));
    wk.append(f);
  });
  fill("trabajos", add(el("div", "wrap"), title($("#trabajos"), S.works), el("p", "lede rv", S.works.intro), wk));

  /* E. Para qué sirve contratar una agencia */
  var wy = $("#para-que-sirve"), list = el("div", "why-list");
  window.WHY.forEach(function (x) { list.append(add(el("div", "why-i rv"), el("h3", "", x.title), el("p", "", x.text))); });
  var head = add(el("div", "why-head"), title(wy, S.why), el("p", "lede rv", S.why.intro), link("btn fill", S.why.cta[0], S.why.cta[1]));
  fill("para-que-sirve", add(el("div", "wrap why-grid"), head, list));

  /* F. Hablemos de ideas */
  fill("hablemos", add(el("div", "wrap"), title($("#hablemos"), S.talk), el("p", "talk-x rv", S.talk.text),
    add(el("div", "acts rv"), link("btn fill", S.talk.contactLabel, "#contacto"), ext(link("btn", S.talk.whatsappLabel, waUrl(C.whatsapp[0].number))))));

  /* G. Contacto */
  function row(ic, text, small, href, external) {
    var r = href ? link("c-row", null, href) : el("span", "c-row off", null, { "aria-disabled": "true" });
    if (external && href) ext(r);
    return add(el("li"), add(r, icon(ic), el("span", "", text), el("small", "", small)));
  }
  var cl = el("ul", "c-list rv");
  C.whatsapp.forEach(function (w) { cl.append(row("whatsapp", w.display, w.label, waUrl(w.number), true)); });
  cl.append(row("instagram", C.instagram.handle || "[AGREGAR USUARIO DE INSTAGRAM]", "Instagram", C.instagram.url, true));
  cl.append(row("mail", C.email.address || "[AGREGAR EMAIL]", "Email", C.email.address ? "mailto:" + C.email.address : "", false));
  fill("contacto", add(el("div", "wrap"), title($("#contacto"), S.contact), cl));

  /* Pie y botón flotante */
  var logo = el("img", "", null, { src: "assets/brand/guerbon-rojo.png", alt: S.name, width: "120", height: "35", loading: "lazy" });
  $(".ft").append(add(el("div", "wrap"), logo, el("p", "", "\u00A9 " + new Date().getFullYear() + " " + S.name + ". " + S.footer)));
  var fab = $("#wa"); fab.href = waUrl(C.whatsapp[0].number); fab.append(icon("whatsapp"));

  /* Enlace activo del menú y botón flotante según la sección visible */
  var secs = $$("main > section").concat($$("footer")), io;
  function watch() {
    if (io) io.disconnect();
    /* Zona de lectura: la franja del header + 16px. Se recalcula al cambiar el tamaño de la ventana. */
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        $$("#nav .nl").forEach(function (a) {
          if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
        fab.classList.toggle("hide", id === "hablemos" || id === "contacto" || e.target.tagName === "FOOTER");
      });
    }, { rootMargin: "0px 0px -" + Math.max(0, innerHeight - 88) + "px 0px" });
    secs.forEach(function (s) { io.observe(s); });
  }
  if ("IntersectionObserver" in window) {
    watch();
    var rz; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(watch, 200); });
  }

  /* Aparición suave de títulos y bloques */
  var rv = $$(".rv");
  if (rm || !("IntersectionObserver" in window)) rv.forEach(function (e) { e.classList.add("in"); });
  else {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e) { ro.observe(e); });
  }

  /* Barra de progreso y desplazamiento de las curvas de nivel */
  var bar = $(".prog"), cvs = $$(".cv"), tick = false;
  function onScroll() {
    tick = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    if (!rm) cvs.forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) c.style.setProperty("--py", (-r.top * 0.08).toFixed(1) + "px");
    });
  }
  addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
