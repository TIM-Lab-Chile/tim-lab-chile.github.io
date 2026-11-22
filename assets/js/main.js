/* ======================================================================
   TIM Lab Chile — lógica común del sitio
   Idioma, cabecera, pie de página y las listas que se arman desde los
   archivos de la carpeta data/. No hace falta editar este archivo para
   actualizar contenido: para eso están los archivos de data/.
   ====================================================================== */
(function () {
  "use strict";
  var T = (window.TIM = window.TIM || {});

  /* ------------------------------------------------------------------
     Idioma
     ------------------------------------------------------------------ */
  var LANG_KEY = "tim-lang";
  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "es" || q === "en") {
        try { localStorage.setItem(LANG_KEY, q); } catch (e) {}
        return q;
      }
    } catch (e) {}
    try {
      var s = localStorage.getItem(LANG_KEY);
      if (s === "es" || s === "en") return s;
    } catch (e) {}
    return "es";
  }
  T.lang = readLang();
  var root = document.documentElement;
  root.setAttribute("data-lang", T.lang);
  root.setAttribute("lang", T.lang);

  var langListeners = [];
  T.onLang = function (fn) { langListeners.push(fn); };
  T.setLang = function (l) {
    if (l !== "es" && l !== "en") return;
    T.lang = l;
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    try {
      var url = new URL(location.href);
      if (url.searchParams.has("lang")) { url.searchParams.set("lang", l); history.replaceState(null, "", url); }
    } catch (e) {}
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
    });
    if (T._page && T._page.title) document.title = T.t(T._page.title);
    /* etiquetas accesibles bilingües: data-aria-es / data-aria-en */
    document.querySelectorAll("[data-aria-es]").forEach(function (n) {
      n.setAttribute("aria-label", n.getAttribute("data-aria-" + l) || n.getAttribute("data-aria-es"));
    });
    langListeners.forEach(function (fn) { try { fn(l); } catch (e) { console.error(e); } });
  };
  /* t({es, en}) devuelve el texto del idioma activo */
  T.t = function (o) {
    if (o == null) return "";
    if (typeof o === "string") return o;
    return o[T.lang] != null && o[T.lang] !== "" ? o[T.lang] : (o.es || o.en || "");
  };
  T.tt = function (es, en) { return T.lang === "en" ? en : es; };
  T.locale = function () { return T.lang === "en" ? "en-US" : "es-CL"; };
  T.fmt = function (n, d) {
    return new Intl.NumberFormat(T.locale(), { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).format(n);
  };
  T.pct = function (x, d) { return T.fmt(x * 100, d == null ? 0 : d) + "%"; };
  T.date = function (iso) {
    var p = iso.split("-").map(Number);
    /* "AAAA-MM" (sin día) se muestra como mes y año */
    if (p.length === 2) return new Intl.DateTimeFormat(T.locale(), { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(p[0], p[1] - 1, 15, 12)));
    var dt = new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1, 12));
    return new Intl.DateTimeFormat(T.locale(), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(dt);
  };
  T.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };

  /* ------------------------------------------------------------------
     Catálogos
     ------------------------------------------------------------------ */
  T.lineas = {
    impuestos:   { es: "Impuestos",        en: "Taxes",           url: "impuestos.html",        c: "c-tax" },
    desigualdad: { es: "Desigualdad",      en: "Inequality",      url: "desigualdad.html",      c: "c-ineq" },
    movilidad:   { es: "Movilidad social", en: "Social mobility", url: "movilidad-social.html", c: "c-mob" },
    otros:       { es: "Otros temas",      en: "Other topics",    url: "",                      c: "c-other" }
  };
  T.tipos = {
    articulo:  { es: "Artículo en revista",  en: "Journal article", plural: { es: "Artículos en revistas", en: "Journal articles" } },
    documento: { es: "Documento de trabajo", en: "Working paper",   plural: { es: "Documentos de trabajo", en: "Working papers" } },
    tesis:     { es: "Tesis",                en: "Thesis",          plural: { es: "Tesis",                 en: "Theses" } }
  };
  /* ==================================================================
     Íconos de las líneas (portada, tarjetas de noticias) (dibujados, toman el color del texto)
     ================================================================== */
  T.glyph = function (name) {
    var s = '<svg viewBox="0 0 240 140" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">';
    var f1 = function (v) { return (+v).toFixed(1); };
    /* persona: cabeza y hombros, apoyada en la línea "base" */
    function person(cx, base, op) {
      return '<g fill="currentColor" stroke="none" opacity="' + op + '">' +
        '<circle cx="' + cx + '" cy="' + (base - 27) + '" r="7"/>' +
        '<path d="M' + (cx - 12) + " " + base + "C" + (cx - 12) + " " + (base - 11) + " " + (cx - 7) + " " + (base - 16) + " " + cx + " " + (base - 16) +
        "C" + (cx + 7) + " " + (base - 16) + " " + (cx + 12) + " " + (base - 11) + " " + (cx + 12) + " " + base + 'Z"/></g>';
    }
    /* rectángulo con solo las esquinas de arriba redondeadas */
    function topRound(x, y, w, h, r) {
      r = Math.min(r, h, w / 2);
      return "M" + f1(x) + " " + f1(y + h) + "V" + f1(y + r) + "Q" + f1(x) + " " + f1(y) + " " + f1(x + r) + " " + f1(y) +
        "H" + f1(x + w - r) + "Q" + f1(x + w) + " " + f1(y) + " " + f1(x + w) + " " + f1(y + r) + "V" + f1(y + h) + "Z";
    }
    if (name === "impuestos") {
      /* progresividad: a mayor ingreso (columna más alta), mayor parte va a impuestos (tramo sólido) */
      var hs = [36, 54, 74, 96, 120], tx = [0.04, 0.09, 0.16, 0.25, 0.36];
      for (var i = 0; i < 5; i++) {
        var x = 22 + i * 42, w = 28, h = hs[i], y = 128 - h, t = Math.round(h * tx[i]);
        s += '<path d="' + topRound(x, y, w, h, 5) + '" fill="currentColor" fill-opacity=".22" stroke="none"/>';
        s += '<path d="' + topRound(x, y, w, t, 5) + '" fill="currentColor" stroke="none"/>';
      }
      s += '<path d="M12 129H228" stroke-width="2" opacity=".4"/>';
    } else if (name === "desigualdad") {
      /* de las personas al ingreso: cada quinto de la población (arriba, partes iguales)
         y la parte del ingreso que recibe (abajo); el quinto más rico se queda con más de la mitad */
      var sh = [5, 9, 13, 20, 53];
      var x0 = 16, w = 208, gap = 3, slot = w / 5, yt = 44, yb = 116, xb = x0, wb = w - gap * 4;
      for (var j = 0; j < 5; j++) {
        var cx = x0 + slot * (j + 0.5), ta = cx - 13, tb = cx + 13;
        var ba = xb, bb = xb + wb * sh[j] / 100; xb = bb + gap;
        var top = j === 4, ym = (yt + yb) / 2;
        s += '<path d="M' + f1(ta) + " " + yt + "C" + f1(ta) + " " + ym + " " + f1(ba) + " " + ym + " " + f1(ba) + " " + yb +
          "L" + f1(bb) + " " + yb + "C" + f1(bb) + " " + ym + " " + f1(tb) + " " + ym + " " + f1(tb) + " " + yt +
          'Z" fill="currentColor" fill-opacity="' + (top ? 0.8 : 0.12 + 0.05 * j) + '" stroke="none"/>';
        s += '<rect x="' + f1(ba) + '" y="' + yb + '" width="' + f1(bb - ba) + '" height="12" rx="3" fill="currentColor" stroke="none" opacity="' + (top ? 1 : 0.45) + '"/>';
        s += person(cx, 40, top ? 1 : 0.45);
      }
    } else if (name === "movilidad") {
      /* la escalera social: los padres en un peldaño bajo, sus hijos más arriba */
      var L = 56, R = 90;
      s += '<path d="M' + L + ' 12V132M' + R + ' 12V132" stroke-width="4"/>';
      [30, 54, 78, 102, 126].forEach(function (y) {
        s += '<path d="M' + L + " " + y + "H" + R + '" stroke-width="3" opacity=".5"/>';
      });
      /* peldaños extendidos donde están las personas */
      s += '<path d="M' + R + ' 126H166" stroke-width="3" opacity=".5"/>' +
        '<path d="M' + R + ' 54H166" stroke-width="3"/>';
      s += person(130, 123, 0.45) + person(130, 51, 1);
      /* flecha: de una generación a la siguiente */
      s += '<path d="M152 108C182 102 184 50 154 38" stroke-width="3"/>' +
        '<path d="M159 45.5L154 38L162.8 35.9" stroke-width="3"/>';
    }
    return s + "</svg>";
  };
  T.fillGlyphs = function () {
    document.querySelectorAll("[data-glyph]").forEach(function (n) { n.innerHTML = T.glyph(n.getAttribute("data-glyph")); });
  };

  T.tiposNoticia = {
    seminario:   { es: "Seminario",   en: "Seminar" },
    conferencia: { es: "Conferencia", en: "Conference" },
    prensa:      { es: "Prensa",      en: "Press" },
    publicacion: { es: "Publicación", en: "Publication" },
    columna:     { es: "Columna",     en: "Op-ed" },
    otro:        { es: "Actividad",   en: "Activity" }
  };

  var NAV = [
    { id: "nosotros",     href: "nosotros.html",         label: { es: "Nosotros", en: "About us" } },
    { id: "impuestos",    href: "impuestos.html",        label: T.lineas.impuestos,   c: "c-tax" },
    { id: "desigualdad",  href: "desigualdad.html",      label: T.lineas.desigualdad, c: "c-ineq" },
    { id: "movilidad",    href: "movilidad-social.html", label: T.lineas.movilidad,   c: "c-mob" },
    { id: "publicaciones", href: "publicaciones.html",   label: { es: "Publicaciones", en: "Publications" } },
    { id: "noticias",     href: "noticias.html",         label: { es: "Noticias", en: "News" } },
    { id: "explora",      href: "explora.html",          label: { es: "Explora", en: "Explore" } }
  ];

  /* Logo: trazado vectorial del logo del TIM; toma el color del texto */
  var LOGO_PATH = "M280.0 614.3C253.2 610.8 235.4 595.5 230.4 571.8C227.6 558.6 228.8 546.1 238.4 492.5C258.7 378.7 261.0 365.8 260.4 364.9C260.1 364.4 235.1 364.0 201.4 364.0L142.8 364.0L139.9 361.1C137.3 358.4 137.0 357.6 137.0 351.3C137.1 342.9 138.6 330.4 140.0 327.0C140.6 325.6 142.3 323.6 143.8 322.5C146.5 320.5 148.5 320.5 281.0 320.0C407.6 319.5 415.9 319.4 423.0 317.6C437.6 314.0 450.4 305.4 457.9 294.1C461.9 288.0 464.5 286.8 468.6 289.4C470.2 290.5 471.0 292.0 471.0 293.8C471.0 299.2 465.9 315.7 461.3 325.0C457.4 332.9 455.2 335.9 448.1 343.0C441.2 349.9 437.8 352.4 431.0 355.7C415.4 363.3 415.9 363.3 364.8 363.9C336.5 364.3 318.7 364.9 318.1 365.5C317.6 366.1 313.9 384.7 310.0 407.0C306.1 429.3 299.5 466.6 295.5 490.0C287.5 535.5 286.6 545.0 289.5 554.8C292.8 565.7 300.9 570.7 314.4 569.8C331.3 568.7 345.3 556.5 350.0 539.0C352.2 530.7 357.6 527.6 362.1 532.1C364.1 534.1 364.2 535.0 363.7 542.1C362.8 553.3 360.6 561.0 354.8 573.0C350.3 582.3 348.7 584.5 340.1 593.0C329.4 603.7 321.5 608.5 309.0 611.9C301.6 614.0 286.7 615.2 280.0 614.3ZM138.7 293.2C137.2 291.6 137.0 288.8 137.0 273.8C137.0 258.0 137.2 256.0 138.9 253.9L140.8 251.5L261.7 251.0C375.1 250.5 383.0 250.4 390.0 248.6C404.6 245.0 417.4 236.4 424.9 225.1C428.9 219.0 431.5 217.8 435.6 220.4C437.2 221.5 438.0 223.0 438.0 224.8C438.0 230.2 432.9 246.7 428.3 256.0C419.7 273.5 403.6 286.7 383.5 292.7C377.9 294.3 369.2 294.5 258.9 294.7C144.6 295.0 140.3 295.0 138.7 293.2ZM17.3 240.0C11.5 238.8 9.1 237.4 8.4 234.6C7.2 229.7 2.8 234.4 120.9 115.5C176.6 59.5 193.6 42.9 197.5 41.0C201.6 39.0 204.0 38.5 210.5 38.5C223.6 38.5 223.7 38.5 264.0 78.7C283.6 98.1 300.0 114.0 300.5 114.0C301.0 114.0 317.4 98.1 337.0 78.6C360.4 55.3 374.0 42.4 377.0 40.9C380.5 39.1 383.2 38.6 389.0 38.5C403.7 38.5 395.9 31.6 498.2 133.8C548.6 184.1 590.7 226.8 591.6 228.6C593.0 231.2 593.2 232.6 592.4 234.7C590.8 239.2 587.0 240.4 572.0 240.8C555.2 241.3 546.7 239.7 535.0 233.8C526.6 229.6 525.7 228.8 458.7 162.1L391.0 94.6L351.7 133.7C314.3 171.0 312.3 172.9 307.0 174.4C300.7 176.3 296.2 175.8 290.5 172.5C288.3 171.2 269.6 153.2 249.0 132.6C228.4 111.9 211.1 95.0 210.5 95.0C210.0 94.9 179.1 125.5 142.0 162.8C77.1 228.1 74.2 230.9 67.0 234.4C62.9 236.4 56.4 238.7 52.5 239.5C44.9 241.1 24.3 241.3 17.3 240.0ZM483.5 51.1C468.7 44.3 465.5 25.4 477.1 14.3C491.4 0.8 515.0 10.9 515.0 30.5C515.0 46.5 497.8 57.7 483.5 51.1Z";
  T.logo = '<svg viewBox="0 0 600 622" aria-hidden="true" focusable="false"><use href="#tim-logo"></use></svg>';
  function ensureLogoSprite() {
    if (document.getElementById("tim-logo")) return;
    var div = document.createElement("div");
    div.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
      '<symbol id="tim-logo" viewBox="0 0 600 622"><path fill="currentColor" fill-rule="evenodd" d="' + LOGO_PATH + '"/></symbol></svg>';
    document.body.insertBefore(div.firstChild, document.body.firstChild);
  }
  T.ensureLogoSprite = ensureLogoSprite;

  /* Texto bilingüe en línea para HTML generado */
  function bi(es, en) { return '<span data-l="es">' + es + '</span><span data-l="en">' + en + "</span>"; }
  T.bi = bi;

  /* ------------------------------------------------------------------
     Página: título, cabecera y pie
     ------------------------------------------------------------------ */
  T.page = function (opts) {
    T._page = opts || {};
    if (T._page.title) document.title = T.t(T._page.title);
    ensureLogoSprite();
    renderHeader(T._page.id);
    renderPreviewBar();
  };
  /* Se llama al final de cada página: pie, contadores, íconos y botones */
  T.finish = function () {
    renderFooter();
    T.fillCounts();
    if (T.fillGlyphs) T.fillGlyphs();
    T.initCopy();
    T.onLang(function () { T.fillCounts(); });
  };

  function navLink(item, active, mobile) {
    var cur = item.id === active ? ' aria-current="page"' : "";
    var dot = item.c ? '<span class="dot ' + item.c + '" style="background:var(--c)"></span>' : "";
    return '<a href="' + item.href + '"' + cur + ">" + dot + bi(item.label.es, item.label.en) + "</a>";
  }

  function renderHeader(active) {
    var el = document.getElementById("site-header");
    if (!el) return;
    var links = NAV.map(function (n) { return navLink(n, active); }).join("");
    el.className = "site-header";
    el.innerHTML =
      '<div class="wrap"><div class="header-row">' +
        '<a class="brand" href="index.html" data-aria-es="TIM Lab Chile, inicio" data-aria-en="TIM Lab Chile, home" aria-label="' + T.tt("TIM Lab Chile, inicio", "TIM Lab Chile, home") + '">' + T.logo +
          '<span class="brand-name">TIM Lab <span>Chile</span></span></a>' +
        '<nav class="nav" data-aria-es="Principal" data-aria-en="Main" aria-label="' + T.tt("Principal", "Main") + '">' + links + "</nav>" +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav">' + bi("Menú", "Menu") + "</button>" +
        '<div class="lang" role="group" aria-label="Idioma / Language">' +
          '<button type="button" data-set-lang="es" aria-pressed="' + (T.lang === "es") + '" lang="es">ES</button>' +
          '<button type="button" data-set-lang="en" aria-pressed="' + (T.lang === "en") + '" lang="en">EN</button>' +
        "</div>" +
      "</div>" +
      '<nav class="mobile-nav" id="mobile-nav" data-open="false" data-aria-es="Menú principal" data-aria-en="Main menu" aria-label="' + T.tt("Menú principal", "Main menu") + '">' +
        '<a href="index.html"' + (active === "inicio" ? ' aria-current="page"' : "") + ">" + bi("Inicio", "Home") + "</a>" + links +
      "</nav></div>";

    el.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.addEventListener("click", function () { T.setLang(b.getAttribute("data-set-lang")); });
    });
    var btn = el.querySelector(".menu-btn");
    var mob = el.querySelector(".mobile-nav");
    function setMenu(open) {
      mob.setAttribute("data-open", String(open));
      btn.setAttribute("aria-expanded", String(open));
      btn.innerHTML = open ? bi("Cerrar", "Close") : bi("Menú", "Menu");
    }
    btn.addEventListener("click", function () { setMenu(mob.getAttribute("data-open") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mob.getAttribute("data-open") === "true") { setMenu(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      /* composedPath se calcula al tocar: sigue siendo válido aunque el texto del botón se haya reemplazado */
      var path = e.composedPath ? e.composedPath() : [];
      var inside = path.length ? path.indexOf(el) >= 0 : el.contains(e.target);
      if (mob.getAttribute("data-open") === "true" && !inside) setMenu(false);
    });
  }

  /* Franja de "versión preliminar" (se activa en data/sitio.js) */
  function renderPreviewBar() {
    var s = T.sitio || {};
    if (!s.preliminar) return;
    if (!document.querySelector('meta[name="robots"]')) {
      var m = document.createElement("meta");
      m.name = "robots"; m.content = "noindex";
      document.head.appendChild(m);
    }
    var head = document.getElementById("site-header");
    if (!head || document.querySelector(".preview-bar")) return;
    var link = s.comentarios
      ? '<a href="' + T.esc(s.comentarios) + '" target="_blank" rel="noopener">' + bi("Deja tus ideas", "Share your ideas") + "</a>"
      : "";
    head.insertAdjacentHTML("beforebegin",
      '<div class="preview-bar" role="note"><div class="wrap">' +
        "<p><strong>" + bi("Versión preliminar.", "Preview version.") + "</strong> " +
        bi("Este sitio está en revisión y puede cambiar.", "This site is under review and may change.") + "</p>" +
        link +
      "</div></div>");
  }

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    var s = T.sitio || {};
    var social = [];
    if (s.instagram) social.push('<li><a href="' + T.esc(s.instagram) + '" rel="noopener" target="_blank">Instagram</a></li>');
    if (s.linkedin) social.push('<li><a href="' + T.esc(s.linkedin) + '" rel="noopener" target="_blank">LinkedIn</a></li>');
    if (s.x) social.push('<li><a href="' + T.esc(s.x) + '" rel="noopener" target="_blank">X</a></li>');
    var nav = NAV.map(function (n) { return '<li><a href="' + n.href + '">' + bi(n.label.es, n.label.en) + "</a></li>"; }).join("");
    el.className = "site-footer";
    el.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
        "<div>" +
          '<a class="footer-brand" href="index.html">' + T.logo + "<strong>TIM Lab Chile</strong></a>" +
          "<p>" + bi(
            "Taxes, Inequality and Mobility Lab. Centro de investigación de la Facultad de Economía y Negocios de la Universidad de Chile.",
            "Taxes, Inequality and Mobility Lab. A research center at the School of Economics and Business, Universidad de Chile.") + "</p>" +
        "</div>" +
        "<div>" +
          "<h2>" + bi("Contacto", "Contact") + "</h2>" +
          "<ul>" +
            (s.correo ? '<li><a href="mailto:' + T.esc(s.correo) + '">' + T.esc(s.correo) + "</a></li>" : "") +
            (s.direccion ? '<li class="muted">' + bi(T.esc(s.direccion.es), T.esc(s.direccion.en)) + "</li>" : "") +
            social.join("") +
          "</ul>" +
        "</div>" +
        "<div>" +
          "<h2>" + bi("Secciones", "Sections") + "</h2>" +
          "<ul>" + nav + "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " TIM Lab Chile</span>" +
        '<a href="#top" class="to-top">' + bi("Volver arriba ↑", "Back to top ↑") + "</a></div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Equipo
     ------------------------------------------------------------------ */
  function firmaIndex() {
    var idx = {};
    (T.equipo || []).forEach(function (m) { (m.firmas || []).forEach(function (f) { idx[f] = m; }); });
    return idx;
  }
  T.memberLines = function (m) {
    var counts = {};
    var firmas = m.firmas || [];
    (T.publicaciones || []).forEach(function (p) {
      if (p.autores.some(function (a) { return firmas.indexOf(a) >= 0; })) {
        p.lineas.forEach(function (l) { if (l !== "otros") counts[l] = (counts[l] || 0) + 1; });
      }
    });
    /* si la persona eligió sus líneas en data/equipo.js (campo "lineas"), se respetan */
    if (m.lineas && m.lineas.length) return m.lineas.slice();
    return ["impuestos", "desigualdad", "movilidad"].filter(function (l) { return counts[l]; });
  };
  T.membersInLine = function (linea) {
    var idx = firmaIndex();
    var seen = {};
    var out = [];
    (T.publicaciones || []).forEach(function (p) {
      if (p.lineas.indexOf(linea) < 0) return;
      p.autores.forEach(function (a) {
        var m = idx[a];
        if (m && !seen[m.id] && (!m.lineas || m.lineas.indexOf(linea) >= 0)) { seen[m.id] = 1; out.push(m); }
      });
    });
    var order = (T.equipo || []).map(function (m) { return m.id; });
    return out.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
  };

  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("");
  }
  function photo(m, cls) {
    if (m.foto) return '<img class="' + cls + '" src="' + T.esc(m.foto) + '" alt="" loading="lazy" width="560" height="700">';
    return '<div class="' + cls + ' ph" aria-hidden="true">' + T.esc(initials(m.nombre)) + "</div>";
  }
  function lineTag(l, link) {
    var L = T.lineas[l];
    if (!L) return "";
    if (link && L.url) return '<a class="tag ' + L.c + '" href="' + L.url + '">' + bi(L.es, L.en) + "</a>";
    return '<span class="tag ' + L.c + '">' + bi(L.es, L.en) + "</span>";
  }
  T.lineTag = lineTag;

  function memberCard(m) {
    var lines = T.memberLines(m);
    return '<article class="member" id="' + T.esc(m.id) + '">' +
      photo(m, "photo") +
      "<h3>" + T.esc(m.nombre) + "</h3>" +
      '<p class="role">' + bi(T.esc(m.cargo.es), T.esc(m.cargo.en)) + "</p>" +
      (m.afiliacion && m.afiliacion.es ? '<p class="aff">' + bi(T.esc(m.afiliacion.es), T.esc(m.afiliacion.en)) + "</p>" : "") +
      (m.formacion && m.formacion.es ? '<p class="aff">' + bi(T.esc(m.formacion.es), T.esc(m.formacion.en)) + "</p>" : "") +
      (lines.length ? '<p class="tags">' + lines.map(function (l) { return lineTag(l, true); }).join("") + "</p>" : "") +
      (m.web ? '<a class="web" href="' + T.esc(m.web) + '" target="_blank" rel="noopener">' + bi("Sitio personal", "Personal website") + "</a>" : "") +
      "</article>";
  }

  T.renderTeam = function (sel) {
    var el = document.querySelector(sel);
    if (!el) return;
    var groups = [
      { id: "direccion",  t: { es: "Dirección", en: "Director" } },
      { id: "academicos", t: { es: "Académicos", en: "Faculty researchers" } },
      { id: "asociados",  t: { es: "Investigadores asociados", en: "Associate researchers" } }
    ];
    var html = groups.map(function (g) {
      var ms = (T.equipo || []).filter(function (m) { return m.grupo === g.id; });
      if (!ms.length) return "";
      if (g.id === "direccion") {
        return '<section class="team-group"><h2>' + bi(g.t.es, g.t.en) + "</h2>" +
          ms.map(function (m) {
            var lines = T.memberLines(m);
            return '<article class="member lead-member" id="' + T.esc(m.id) + '">' + photo(m, "photo") +
              "<div>" +
                '<p class="role">' + bi(T.esc(m.cargo.es), T.esc(m.cargo.en)) + "</p>" +
                "<h3>" + T.esc(m.nombre) + "</h3>" +
                '<p class="aff">' + bi(T.esc(m.afiliacion.es), T.esc(m.afiliacion.en)) + "</p>" +
                (m.formacion && m.formacion.es ? '<p class="aff">' + bi(T.esc(m.formacion.es), T.esc(m.formacion.en)) + "</p>" : "") +
                (m.bio ? '<p class="bio">' + bi(T.esc(m.bio.es), T.esc(m.bio.en)) + "</p>" : "") +
                (lines.length ? '<p class="tags">' + lines.map(function (l) { return lineTag(l, true); }).join("") + "</p>" : "") +
                (m.web ? '<a class="web" href="' + T.esc(m.web) + '" target="_blank" rel="noopener">' + bi("Sitio personal", "Personal website") + "</a>" : "") +
              "</div></article>";
          }).join("") + "</section>";
      }
      return '<section class="team-group"><h2>' + bi(g.t.es, g.t.en) + '</h2><div class="team-grid">' +
        ms.map(memberCard).join("") + "</div></section>";
    }).join("");
    el.innerHTML = html;
  };

  /* miniatura cuadrada de 144 px (assets/img/equipo/mini/) para las fotos chicas */
  function miniFoto(src) { return String(src).replace("/equipo/", "/equipo/mini/"); }
  /* si falta la miniatura (persona nueva), se usa la foto original */
  function miniAttrs(src) {
    return ' src="' + T.esc(miniFoto(src)) + '" onerror="this.onerror=null;this.src=\'' + T.esc(src) + '\'"';
  }
  T.renderTeamStrip = function (sel) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = (T.equipo || []).filter(function (m) { return m.foto; }).map(function (m) {
      return '<a href="nosotros.html#' + T.esc(m.id) + '" title="' + T.esc(m.nombre) + '"><img' + miniAttrs(m.foto) + ' alt="' + T.esc(m.nombre) + '" loading="lazy" width="56" height="56"></a>';
    }).join("");
  };

  T.renderPeopleMini = function (sel, list) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = list.map(function (m) {
      var img = m.foto ? '<img' + miniAttrs(m.foto) + ' alt="" loading="lazy" width="44" height="44">' : '<span class="ph"></span>';
      return '<a class="person-mini" href="nosotros.html#' + T.esc(m.id) + '">' + img +
        "<span><strong>" + T.esc(m.nombre) + "</strong><small>" + bi(T.esc(m.cargo.es), T.esc(m.cargo.en)) + "</small></span></a>";
    }).join("");
  };

  /* ------------------------------------------------------------------
     Publicaciones
     ------------------------------------------------------------------ */
  T.sortedPubs = function (list) {
    return (list || T.publicaciones || []).slice().sort(function (a, b) {
      return b.anio - a.anio || a.titulo.localeCompare(b.titulo);
    });
  };

  function joinAuthors(arr, lang) {
    var parts = arr.slice();
    var etal = parts[parts.length - 1] === "et al.";
    if (etal) parts.pop();
    var out;
    if (etal) out = parts.join(", ") + (lang === "en" ? " et al." : " et al.");
    else if (parts.length <= 1) out = parts.join("");
    else out = parts.slice(0, -1).join(", ") + (lang === "en" ? " and " : " y ") + parts[parts.length - 1];
    return out;
  }
  function authorsHTML(p) {
    var idx = firmaIndex();
    var marked = p.autores.map(function (a) {
      var m = idx[a];
      return m ? '<a href="nosotros.html#' + T.esc(m.id) + '"><b>' + T.esc(a) + "</b></a>" : T.esc(a);
    });
    return bi(joinAuthors(marked, "es"), joinAuthors(marked, "en"));
  }

  T.pubHTML = function (p, opts) {
    opts = opts || {};
    var tipo = T.tipos[p.tipo] || { es: "", en: "" };
    var lang = p.idioma === "es" ? "es" : "en";
    var other = lang === "es" ? "en" : "es";
    var abs = p.resumen || {};
    var noteEs = lang === "en" ? "Traducción del resumen original en inglés." : "";
    var noteEn = lang === "es" ? "Translated from the original Spanish abstract." : "";
    var absHTML = "";
    if (abs.es || abs.en) {
      absHTML =
        '<details class="abstract"><summary>' + bi("Resumen", "Abstract") + "</summary>" +
        '<div class="abstract-body">' +
          '<div data-l="es" lang="es"><p>' + (abs.es || abs.en) + "</p>" + (noteEs ? '<p class="note">' + noteEs + "</p>" : "") + "</div>" +
          '<div data-l="en" lang="en"><p>' + (abs.en || abs.es) + "</p>" + (noteEn ? '<p class="note">' + noteEn + "</p>" : "") + "</div>" +
        "</div></details>";
    }
    void other;
    return '<article class="pub" id="pub-' + T.esc(p.id) + '">' +
      '<div class="pub-meta">' + (opts.showYear ? '<span class="pub-year">' + p.anio + "</span>" : "") +
        '<span class="tags">' + p.lineas.map(function (l) { return lineTag(l, false); }).join("") + "</span>" +
        "<span>" + bi(tipo.es, tipo.en) + "</span></div>" +
      '<h3 class="pub-title" lang="' + lang + '">' + (p.enlace ? '<a href="' + T.esc(p.enlace) + '" target="_blank" rel="noopener">' + T.esc(p.titulo) + "</a>" : T.esc(p.titulo)) + "</h3>" +
      '<p class="pub-authors">' + authorsHTML(p) + "</p>" +
      '<p class="pub-venue"><i>' + biText(p.revista) + "</i>" + (p.detalle ? ", " + biText(p.detalle) : "") + "</p>" +
      '<div class="pub-actions">' +
        (p.enlace ? '<a href="' + T.esc(p.enlace) + '" target="_blank" rel="noopener">' + bi("Ver publicación", "View publication") + "</a>" : "") +
        '<button type="button" class="linklike" data-cite="' + T.esc(p.id) + '">' + bi("Copiar cita", "Copy citation") + "</button>" +
        absHTML +
      "</div></article>";
  };

  /* Cambia el texto de un botón por unos segundos y lo restaura (aunque se pulse varias veces) */
  function flashLabel(b, es, en, okEs, okEn) {
    if (!b._orig) b._orig = [es && es.textContent, en && en.textContent];
    if (es) es.textContent = okEs;
    if (en) en.textContent = okEn;
    clearTimeout(b._flashT);
    b._flashT = setTimeout(function () { if (es) es.textContent = b._orig[0]; if (en) en.textContent = b._orig[1]; }, 1800);
  }

  /* Cita en formato APA a partir de los datos de la publicación */
  /* Campos que pueden ser texto simple o { es, en } (p. ej. "Documento de trabajo" / "Working paper") */
  function biText(v) {
    if (v && typeof v === "object") return v.es === v.en ? T.esc(v.es) : bi(T.esc(v.es), T.esc(v.en));
    return T.esc(v || "");
  }
  function biPlain(v) { return v && typeof v === "object" ? v.es + " " + v.en : (v || ""); }
  function apaName(a) {
    if (a === "et al.") return a;
    var parts = a.split(" ");
    var ini = [], i = 0;
    while (i < parts.length - 1 && /\.$/.test(parts[i])) { ini.push(parts[i]); i++; }
    var sur = parts.slice(i).join(" ");
    return ini.length ? sur + ", " + ini.join(" ") : a;
  }
  T.citeText = function (p) {
    var names = p.autores.map(apaName);
    var etal = names[names.length - 1] === "et al.";
    if (etal) names.pop();
    var amp = T.lang === "en" ? "&" : "y";
    var who;
    if (etal) who = names.join(", ") + ", et al.";
    else if (names.length === 1) who = names[0];
    else who = names.slice(0, -1).join(", ") + (T.lang === "en" || names.length > 2 ? ", " : " ") + amp + " " + names[names.length - 1];
    if (T.lang !== "en" && names.length > 2) who = names.slice(0, -1).join(", ") + " y " + names[names.length - 1];
    var title = p.titulo.replace(/[.\s]+$/, "");
    var venue = T.t(p.revista) + (p.detalle ? ", " + T.t(p.detalle) : "");
    return who + " (" + p.anio + "). " + title + ". " + venue + "." + (p.enlace ? " " + p.enlace : "");
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cite]");
    if (!b) return;
    var p = (T.publicaciones || []).filter(function (x) { return x.id === b.getAttribute("data-cite"); })[0];
    if (!p) return;
    var text = T.citeText(p);
    var es = b.querySelector('[data-l="es"]'), en = b.querySelector('[data-l="en"]');
    function flash(okEs, okEn) { flashLabel(b, es, en, okEs, okEn); }
    function fallback() { flash("No se pudo copiar", "Could not copy"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { flash("Cita copiada", "Citation copied"); }, fallback);
    } else fallback();
  });

  T.renderPubsByYear = function (el, list) {
    var byYear = {};
    var years = [];
    T.sortedPubs(list).forEach(function (p) {
      if (!byYear[p.anio]) { byYear[p.anio] = []; years.push(p.anio); }
      byYear[p.anio].push(p);
    });
    el.innerHTML = years.map(function (y) {
      return '<section class="year-group" aria-label="' + y + '"><div class="year-label">' + y + '</div><div class="year-items">' +
        byYear[y].map(function (p) { return T.pubHTML(p, { showYear: false }); }).join("") + "</div></section>";
    }).join("");
  };

  T.renderRecentPubs = function (sel, n) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.innerHTML = T.sortedPubs().slice(0, n || 4).map(function (p) { return T.pubHTML(p, { showYear: true }); }).join("");
  };

  T.countLine = function (linea) {
    return (T.publicaciones || []).filter(function (p) { return p.lineas.indexOf(linea) >= 0; }).length;
  };
  T.fillCounts = function () {
    var pubs = T.publicaciones || [];
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var k = el.getAttribute("data-count");
      var n;
      if (k === "all") n = pubs.length;
      else if (k === "articulos") n = pubs.filter(function (p) { return p.tipo === "articulo"; }).length;
      else if (k === "equipo") n = (T.equipo || []).length;
      else if (k === "desde") { el.textContent = String(Math.min.apply(null, pubs.map(function (p) { return p.anio; }))); return; }
      else n = T.countLine(k);
      el.textContent = T.fmt(n);
    });
  };

  /* Página de publicaciones con filtros */
  T.initPubsPage = function () {
    var listEl = document.getElementById("pub-results");
    var countEl = document.getElementById("pub-count");
    var chipsEl = document.getElementById("line-chips");
    var typeEl = document.getElementById("f-type");
    var qEl = document.getElementById("f-q");
    if (!listEl) return;
    var state = { linea: "todas", tipo: "todos", q: "" };
    var h = (location.hash || "").replace("#", "");
    if (T.lineas[h]) state.linea = h;

    var lineIds = ["todas", "impuestos", "desigualdad", "movilidad", "otros"];
    function chips() {
      chipsEl.innerHTML = lineIds.map(function (id) {
        var L = id === "todas" ? { es: "Todas", en: "All", c: "" } : T.lineas[id];
        var n = id === "todas" ? (T.publicaciones || []).length : T.countLine(id);
        return '<button type="button" class="chip ' + (L.c || "") + '" data-line="' + id + '" aria-pressed="' + (state.linea === id) + '">' +
          (id === "todas" ? "" : '<span class="sw" aria-hidden="true"></span>') + bi(L.es, L.en) + ' <span class="n">' + n + "</span></button>";
      }).join("");
      chipsEl.querySelectorAll(".chip").forEach(function (b) {
        b.addEventListener("click", function () {
          state.linea = b.getAttribute("data-line");
          chipsEl.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          try { history.replaceState(null, "", state.linea === "todas" ? location.pathname + location.search : "#" + state.linea); } catch (e) {}
          render();
        });
      });
    }
    function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
    function render() {
      var q = norm(state.q.trim());
      var list = (T.publicaciones || []).filter(function (p) {
        if (state.linea !== "todas" && p.lineas.indexOf(state.linea) < 0) return false;
        if (state.tipo !== "todos" && p.tipo !== state.tipo) return false;
        if (q) {
          var hay = norm([p.titulo, p.autores.join(" "), biPlain(p.revista), p.anio, (p.resumen && p.resumen.es) || "", (p.resumen && p.resumen.en) || ""].join(" "));
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
      var n = list.length;
      countEl.innerHTML = bi(
        n === 1 ? "1 publicación" : T.fmt(n) + " publicaciones",
        n === 1 ? "1 publication" : T.fmt(n) + " publications");
      if (!n) {
        listEl.innerHTML = '<div class="empty"><p>' + bi(
          "Ninguna publicación coincide con estos filtros. Prueba con otra palabra o quita un filtro.",
          "No publications match these filters. Try another word or remove a filter.") +
          '</p><button type="button" class="btn" id="f-reset">' + bi("Quitar filtros", "Clear filters") + "</button></div>";
        document.getElementById("f-reset").addEventListener("click", function () {
          state = { linea: "todas", tipo: "todos", q: "" };
          typeEl.value = "todos"; qEl.value = "";
          try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
          chips(); render();
        });
        return;
      }
      T.renderPubsByYear(listEl, list);
    }
    typeEl.addEventListener("change", function () { state.tipo = typeEl.value; render(); });
    qEl.addEventListener("input", function () { state.q = qEl.value; render(); });
    function syncPlaceholders() {
      qEl.placeholder = T.tt("Título, autor, revista…", "Title, author, journal…");
      typeEl.querySelectorAll("option").forEach(function (o) { o.textContent = T.t({ es: o.getAttribute("data-es"), en: o.getAttribute("data-en") }); });
    }
    T.onLang(function () { syncPlaceholders(); render(); });
    /* enlace directo a una publicación (#pub-id): se destaca y se abre su resumen */
    function focusPub() {
      var hh = (location.hash || "").replace("#", "");
      if (hh.indexOf("pub-") !== 0) return;
      var el = document.getElementById(hh);
      if (!el) return;
      var d = el.querySelector("details");
      if (d) d.open = true;
      el.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", function () {
      var hh = (location.hash || "").replace("#", "");
      if (hh.indexOf("pub-") === 0) { focusPub(); return; }
      state.linea = T.lineas[hh] ? hh : "todas";
      chips(); render();
    });
    syncPlaceholders();
    chips();
    render();
    focusPub();
  };

  /* Página de una línea de investigación */
  T.initLinePage = function (linea) {
    var pubs = (T.publicaciones || []).filter(function (p) { return p.lineas.indexOf(linea) >= 0; });
    var el = document.getElementById("line-pubs");
    if (el) T.renderPubsByYear(el, pubs);
    T.renderPeopleMini("#line-people", T.membersInLine(linea));
    T.fillCounts();
    var j = document.getElementById("line-journals");
    if (j) j.textContent = T.fmt(pubs.filter(function (p) { return p.tipo === "articulo"; }).length);
  };

  /* ------------------------------------------------------------------
     Noticias
     ------------------------------------------------------------------ */
  T.sortedNews = function () {
    return (T.noticias || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
  };
  function dateBi(iso) {
    var saved = T.lang;
    T.lang = "es"; var es = T.date(iso);
    T.lang = "en"; var en = T.date(iso);
    T.lang = saved;
    return bi(es, en);
  }
  T.dateBi = dateBi;

  /* Portada de una noticia sin foto: fondo azul, año y tipo, y el ícono de su
     línea de investigación (o de las tres, si abarca varias) en el color claro de cada una. */
  var LINE_KEY = { impuestos: "tax", desigualdad: "ineq", movilidad: "mob" };
  function newsCover(it, tipo) {
    var ls = (it.lineas || []).filter(function (l) { return LINE_KEY[l]; });
    var art = "";
    if (ls.length === 1) art = '<span class="cover-art cover-art--one" style="color:var(--' + LINE_KEY[ls[0]] + '-l)">' + T.glyph(ls[0]) + "</span>";
    else if (ls.length > 1) art = '<span class="cover-art cover-art--many">' + ls.map(function (l) {
      return '<span style="color:var(--' + LINE_KEY[l] + '-l)">' + T.glyph(l) + "</span>";
    }).join("") + "</span>";
    /* bajo el año va la línea de investigación (el tipo ya aparece en la fecha de la tarjeta) */
    var sub = ls.length ? bi(ls.map(function (l) { return T.lineas[l].es; }).join(" · "), ls.map(function (l) { return T.lineas[l].en; }).join(" · ")) : bi(tipo.es, tipo.en);
    return '<div class="media media--none" aria-hidden="true">' + art +
      '<span class="cover-text"><strong>' + it.fecha.slice(0, 4) + "</strong><span>" + sub + "</span></span></div>";
  }

  /* Tarjetas compactas; el texto completo se abre en una ventana */
  function newsCard(it) {
    var tipo = T.tiposNoticia[it.tipo] || T.tiposNoticia.otro;
    var media = it.imagen
      ? '<img class="media" src="' + T.esc(it.imagen) + '" alt="" loading="lazy">'
      : newsCover(it, tipo);
    /* tarjeta = artículo; el título es un botón que cubre toda la tarjeta (patrón accesible) */
    return '<article class="news-card">' + media +
      '<div class="body">' +
        '<div class="news-meta"><span>' + dateBi(it.fecha) + "</span><span>" + bi(tipo.es, tipo.en) + "</span></div>" +
        '<h3><button type="button" class="news-open" data-news="' + T.esc(it.id) + '" aria-haspopup="dialog">' + bi(T.esc(it.titulo.es), T.esc(it.titulo.en)) + "</button></h3>" +
        "<p>" + bi(T.esc(it.resumen.es), T.esc(it.resumen.en)) + "</p>" +
        '<span class="read" aria-hidden="true">' + bi("Leer más", "Read more") + "</span>" +
      "</div></article>";
  }
  function bindCards(el) {
    el.querySelectorAll("[data-news]").forEach(function (b) {
      b.addEventListener("click", function () { T.openNews(b.getAttribute("data-news"), b); });
    });
  }
  T.renderNewsTeasers = function (sel, n) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.className = "news-grid";
    el.innerHTML = T.sortedNews().slice(0, n || 3).map(newsCard).join("");
    bindCards(el);
  };
  T.renderNews = function (sel) {
    var el = document.querySelector(sel);
    if (!el) return;
    var items = T.sortedNews();
    if (!items.length) {
      el.innerHTML = '<p class="empty">' + bi("Aún no hay noticias publicadas.", "No news yet.") + "</p>";
      return;
    }
    el.className = "news-grid";
    /* filtro por tipo de noticia */
    var GROUPS = [
      { id: "todas", es: "Todas", en: "All", tipos: null },
      { id: "publicaciones", es: "Publicaciones", en: "Publications", tipos: ["publicacion"] },
      { id: "eventos", es: "Seminarios y conferencias", en: "Seminars and conferences", tipos: ["seminario", "conferencia"] },
      { id: "prensa", es: "Prensa y columnas", en: "Press and op-eds", tipos: ["prensa", "columna"] },
      { id: "equipo", es: "Equipo", en: "Team", tipos: ["otro"] }
    ];
    var current = "todas";
    var filterEl = document.getElementById("news-filter"), countEl = document.getElementById("news-count");
    function inGroup(it, g) { return !g.tipos || g.tipos.indexOf(it.tipo) >= 0; }
    function draw() {
      var g = GROUPS.filter(function (x) { return x.id === current; })[0];
      var list = items.filter(function (it) { return inGroup(it, g); });
      el.innerHTML = list.map(newsCard).join("");
      bindCards(el);
      if (countEl) countEl.innerHTML = bi(list.length === 1 ? "1 noticia" : list.length + " noticias", list.length === 1 ? "1 item" : list.length + " items");
    }
    if (filterEl) {
      filterEl.innerHTML = GROUPS.filter(function (g) { return items.some(function (it) { return inGroup(it, g); }); }).map(function (g) {
        var n = items.filter(function (it) { return inGroup(it, g); }).length;
        return '<button type="button" class="chip" data-g="' + g.id + '" aria-pressed="' + (g.id === current) + '">' + bi(g.es, g.en) + ' <span class="n">' + n + "</span></button>";
      }).join("");
      filterEl.querySelectorAll(".chip").forEach(function (b) {
        b.addEventListener("click", function () {
          current = b.getAttribute("data-g");
          filterEl.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          draw();
        });
      });
    }
    draw();
    function fromHash() {
      var h = (location.hash || "").replace("#", "");
      if (h && items.some(function (it) { return it.id === h; }) && !(dlg && dlg.open)) T.openNews(h);
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  };

  var dlg = null, lastFocus = null;
  T.openNews = function (id, opener) {
    var it = (T.noticias || []).filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "news-dialog";
      document.body.appendChild(dlg);
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      /* al bajar por el texto, la franja del botón cerrar toma fondo blanco para no tapar letras */
      dlg.addEventListener("scroll", function () {
        var bar = dlg.querySelector(".dlg-bar");
        if (bar) bar.classList.toggle("is-stuck", dlg.scrollTop > 24);
      });
      dlg.addEventListener("close", function () {
        try { if (location.hash) history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      });
    }
    lastFocus = opener || null;
    var tipo = T.tiposNoticia[it.tipo] || T.tiposNoticia.otro;
    var paras = function (arr) { return (arr || []).map(function (p) { return "<p>" + T.esc(p) + "</p>"; }).join(""); };
    var links = (it.enlaces || []).map(function (l) {
      var ext = /^https?:/.test(l.url);   /* los enlaces internos se abren en la misma pestaña */
      return '<a href="' + T.esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + bi(T.esc(l.texto.es), T.esc(l.texto.en)) + "</a>";
    }).join("");
    dlg.setAttribute("aria-labelledby", "dlg-title");
    dlg.innerHTML =
      '<div class="dlg-bar"><button type="button" class="dlg-close" aria-label="' + T.tt("Cerrar", "Close") + '">×</button></div>' +
      (it.imagen ? '<figure class="dlg-media" style="margin:0"><img src="' + T.esc(it.imagen) + '" alt="">' +
        (it.pie && (it.pie.es || it.pie.en) ? "<figcaption>" + bi(T.esc(it.pie.es), T.esc(it.pie.en)) + "</figcaption>" : "") + "</figure>" : "") +
      '<div class="dlg-body">' +
        '<div class="news-meta"><time datetime="' + it.fecha + '">' + dateBi(it.fecha) + "</time><span>" + bi(tipo.es, tipo.en) + "</span>" +
          ((it.lineas || []).length ? '<span class="tags">' + it.lineas.map(function (l) { return lineTag(l, true); }).join("") + "</span>" : "") + "</div>" +
        '<h2 id="dlg-title">' + bi(T.esc(it.titulo.es), T.esc(it.titulo.en)) + "</h2>" +
        '<p class="summary">' + bi(T.esc(it.resumen.es), T.esc(it.resumen.en)) + "</p>" +
        '<div class="text"><div data-l="es">' + paras(it.cuerpo && it.cuerpo.es) + '</div><div data-l="en">' + paras(it.cuerpo && it.cuerpo.en) + "</div></div>" +
        (links ? '<div class="news-links">' + links + "</div>" : "") +
      "</div>";
    dlg.querySelector(".dlg-close").addEventListener("click", function () { dlg.close(); });
    /* el enlace directo (#id) solo tiene sentido en la página de noticias */
    if (T._page && T._page.id === "noticias") { try { history.replaceState(null, "", "#" + id); } catch (e) {} }
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    dlg.scrollTop = 0;
  };

  /* ------------------------------------------------------------------
     Copiar correo
     ------------------------------------------------------------------ */
  T.initCopy = function () {
    document.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var text = b.getAttribute("data-copy");
        var done = function () {
          flashLabel(b, b.querySelector('[data-l="es"]'), b.querySelector('[data-l="en"]'), "Copiado", "Copied");
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { selectEmail(); });
        } else selectEmail();
        function selectEmail() {
          var t = document.querySelector(".email");
          if (!t) return;
          var r = document.createRange(); r.selectNodeContents(t);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        }
      });
    });
  };
})();
