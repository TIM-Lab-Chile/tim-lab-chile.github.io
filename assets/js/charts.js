/* ======================================================================
   TIM Lab Chile — gráficos interactivos
   1. Curva de Lorenz y coeficiente de Gini (forma de Chotikapanich, 1993)
   2. Tasa marginal y tasa media del impuesto global complementario
   3. Matriz de movilidad entre quintiles (modelo ilustrativo)
   4. Pequeños íconos de cada línea de investigación
   Todo se dibuja con SVG/HTML propio; no usa librerías externas.
   ====================================================================== */
(function () {
  "use strict";
  var T = (window.TIM = window.TIM || {});
  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function bi(es, en) { return T.bi(es, en); }

  /* ==================================================================
     1. Curva de Lorenz
     L(p) = (e^{kp} − 1) / (e^{k} − 1)           (Chotikapanich, 1993)
     G(k) = 1 − 2 (e^{k} − 1 − k) / (k (e^{k} − 1))
     ================================================================== */
  var Lz = {
    L: function (p, k) {
      if (k === Infinity) return p >= 1 ? 1 : 0;
      if (k < 1e-6) return p;
      if (k > 50) return (Math.exp(k * (p - 1)) - Math.exp(-k)) / (1 - Math.exp(-k));
      return (Math.exp(k * p) - 1) / (Math.exp(k) - 1);
    },
    G: function (k) {
      if (k === Infinity) return 1;
      if (k < 1e-6) return 0;
      if (k > 50) return 1 - (2 / k) * (1 - (k * Math.exp(-k)) / (1 - Math.exp(-k)));
      return 1 - (2 * (Math.exp(k) - 1 - k)) / (k * (Math.exp(k) - 1));
    },
    kFromG: function (g) {
      if (g <= 0.0005) return 0;
      if (g >= 0.9995) return Infinity;
      var lo = 1e-6, hi = 5000;
      for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2; if (Lz.G(m) < g) lo = m; else hi = m; }
      return (lo + hi) / 2;
    },
    kFromPoint: function (p, v) {
      /* k tal que L(p; k) = v (L decrece en k para p fijo) */
      if (v >= p) return 0;
      if (v <= 0) return 5000;
      var lo = 1e-6, hi = 5000;
      for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2; if (Lz.L(p, m) > v) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
  };
  T.Lorenz = Lz;

  T.lorenzChart = function (mount, opts) {
    opts = opts || {};
    var full = !!opts.full;
    var GMAX = 1;
    var state = { g: opts.start != null ? opts.start : 0.43, hoverP: null, dragging: false };
    var refs = opts.refs || [];

    mount.innerHTML =
      '<div class="figure-body figure-body--side">' +
        '<div class="chart"></div>' +
        '<div class="readouts" data-n="' + (full ? 4 : 3) + '">' +
          '<div class="readout"><span class="v v--big num" data-r="gini"></span><span class="k">' + bi("Coeficiente de Gini", "Gini coefficient") + "</span></div>" +
          '<div class="readout"><span class="v num" data-r="b50"></span><span class="k">' + bi("del ingreso recibe el 50% de menores ingresos", "of income goes to the bottom 50%") + "</span></div>" +
          '<div class="readout"><span class="v num" data-r="t10"></span><span class="k">' + bi("del ingreso recibe el 10% de mayores ingresos", "of income goes to the top 10%") + "</span></div>" +
          (full ? '<div class="readout"><span class="v num" data-r="t1"></span><span class="k">' + bi("del ingreso recibe el 1% de mayores ingresos", "of income goes to the top 1%") + "</span></div>" : "") +
        "</div>" +
      "</div>" +
      '<div class="control">' +
        '<div class="control-row"><label for="' + opts.id + '-g">' + bi("Coeficiente de Gini (de 0 a 1)", "Gini coefficient (0 to 1)") + "</label>" +
          '<output for="' + opts.id + '-g" data-r="out"></output></div>' +
        '<div class="range-wrap"><input type="range" id="' + opts.id + '-g" min="0" max="1" step="0.01">' +
          '<div class="ticks"></div></div>' +
      "</div>";

    var chartEl = mount.querySelector(".chart");
    var input = mount.querySelector("input[type=range]");
    var ticksEl = mount.querySelector(".ticks");
    var R = {};
    mount.querySelectorAll("[data-r]").forEach(function (n) { R[n.getAttribute("data-r")] = n; });

    var W = 400, H = 400, m = { l: 58, r: 12, t: 10, b: 58 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b;
    function X(p) { return m.l + p * pw; }
    function Y(v) { return m.t + (1 - v) * ph; }

    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, chartEl);
    var title = el("title", {}, svg);
    var gGrid = el("g", {}, svg);
    var gAxis = el("g", {}, svg);
    var area = el("path", { style: "fill:var(--ineq);fill-opacity:.15;stroke:none" }, svg);
    var diag = el("line", { class: "equality" }, svg);
    var eqLabel = el("text", { "text-anchor": "middle" }, svg);
    var curve = el("path", { style: "fill:none;stroke:var(--ineq);stroke-width:2.75;stroke-linejoin:round;stroke-linecap:round" }, svg);
    var gx = el("line", { class: "guide" }, svg);
    var gy = el("line", { class: "guide" }, svg);
    var dot = el("circle", { r: 6, class: "marker", style: "fill:var(--ineq)" }, svg);
    var lab1 = el("text", { class: "label-strong halo" }, svg);
    var lab2 = el("text", { class: "halo" }, svg);
    /* el área sensible se extiende un poco más allá del gráfico para poder llegar al 0% y al 100% */
    var hit = el("rect", { class: "hit grab" }, svg);
    function place() {
      pw = W - m.l - m.r;
      diag.setAttribute("x1", X(0)); diag.setAttribute("y1", Y(0)); diag.setAttribute("x2", X(1)); diag.setAttribute("y2", Y(1));
      eqLabel.setAttribute("transform", "translate(" + X(0.7) + "," + (Y(0.7) - 8) + ") rotate(-45)");
      hit.setAttribute("x", m.l - 10); hit.setAttribute("y", m.t - 6); hit.setAttribute("width", pw + m.r + 10); hit.setAttribute("height", ph + 12);
    }
    place();

    function drawStatic() {
      gGrid.innerHTML = ""; gAxis.innerHTML = "";
      [0.25, 0.5, 0.75].forEach(function (t) {
        el("line", { class: "grid", x1: X(t), y1: Y(0), x2: X(t), y2: Y(1) }, gGrid);
        el("line", { class: "grid", x1: X(0), y1: Y(t), x2: X(1), y2: Y(t) }, gGrid);
      });
      el("line", { class: "axis", x1: X(0), y1: Y(0), x2: X(1), y2: Y(0) }, gAxis);
      el("line", { class: "axis", x1: X(0), y1: Y(0), x2: X(0), y2: Y(1) }, gAxis);
      [0, 0.25, 0.5, 0.75, 1].forEach(function (t) {
        var tx = el("text", { x: X(t), y: Y(0) + 18, "text-anchor": t === 0 ? "start" : t === 1 ? "end" : "middle" }, gAxis);
        tx.textContent = T.fmt(t * 100) + "%";
        var ty = el("text", { x: X(0) - 8, y: Y(t) + 4, "text-anchor": "end" }, gAxis);
        ty.textContent = T.fmt(t * 100) + "%";
      });
      var xt = el("text", { class: "axis-title", x: X(0.5), y: H - 10, "text-anchor": "middle" }, gAxis);
      xt.textContent = compact ? T.tt("Población, de menor a mayor ingreso", "Population, poorest to richest") : T.tt("Población acumulada, de menor a mayor ingreso", "Cumulative population, poorest to richest");
      var yt = el("text", { class: "axis-title", "text-anchor": "middle", transform: "translate(" + (compact ? Math.round(fs * 0.75) : 13) + "," + Y(0.5) + ") rotate(-90)" }, gAxis);
      yt.textContent = T.tt("Ingreso acumulado", "Cumulative income");
      eqLabel.textContent = T.tt("Igualdad perfecta", "Perfect equality");
      title.textContent = T.tt("Curva de Lorenz interactiva", "Interactive Lorenz curve");
    }

    function ticks() {
      var last = -100, rows = 1;
      ticksEl.innerHTML = refs.map(function (r) {
        var pos = (r.g / GMAX) * 100;
        var edge = pos < 8 ? ' data-edge="start"' : pos > 92 ? ' data-edge="end"' : "";
        var row = pos - last < 30 && last > 8 ? 2 : 1;
        if (row === 2) rows = 2;
        last = row === 1 ? pos : last;
        var txt = r.label ? bi(r.label.es, r.label.en) + " (" + T.fmt(r.g, 2) + ")" : T.fmt(r.g, 0);
        return '<button type="button" class="tick-btn"' + edge + ' data-row="' + row + '" style="left:' + pos + '%" data-g="' + r.g + '">' + txt + "</button>";
      }).join("");
      ticksEl.parentNode.setAttribute("data-rows", rows);
      ticksEl.querySelectorAll(".tick-btn").forEach(function (b) {
        b.addEventListener("click", function () { animateTo(parseFloat(b.getAttribute("data-g"))); });
      });
    }

    function render() {
      var k = Lz.kFromG(state.g);
      var N = 80, d = "", a = "M" + X(0) + " " + Y(0);
      for (var i = 0; i <= N; i++) {
        var p = i / N, v = Lz.L(p, k);
        d += (i ? "L" : "M") + X(p).toFixed(2) + " " + Y(v).toFixed(2);
        a += "L" + X(p).toFixed(2) + " " + Y(v).toFixed(2);
      }
      a += "L" + X(0) + " " + Y(0) + "Z";
      curve.setAttribute("d", d);
      area.setAttribute("d", a);
      var p0 = state.hoverP != null ? state.hoverP : 0.5;
      var v0 = Lz.L(p0, k);
      dot.setAttribute("cx", X(p0)); dot.setAttribute("cy", Y(v0));
      gx.setAttribute("x1", X(p0)); gx.setAttribute("x2", X(p0)); gx.setAttribute("y1", Y(v0)); gx.setAttribute("y2", Y(0));
      gy.setAttribute("x1", X(0)); gy.setAttribute("x2", X(p0)); gy.setAttribute("y1", Y(v0)); gy.setAttribute("y2", Y(v0));
      lab1.textContent = T.tt("El " + T.fmt(p0 * 100) + "% recibe " + T.pct(v0, 1), "Bottom " + T.fmt(p0 * 100) + "% gets " + T.pct(v0, 1));
      lab2.textContent = T.tt("del ingreso total", "of total income");
      /* el rótulo va a la derecha del punto; si no cabe, a la izquierda */
      var lh = compact ? Math.round(fs * 1.25) : 16;
      var lx = X(p0) + 12, ly = Math.min(Y(v0) + 22, Y(0) - lh - 6), anchor = "start";
      var tw = 0;
      try { tw = Math.max(lab1.getComputedTextLength(), lab2.getComputedTextLength()); } catch (x) {}
      if (!tw) tw = (compact ? fs * 0.6 : 7.5) * lab1.textContent.length;
      if (lx + tw > W - 2) { lx = X(p0) - 12; anchor = "end"; ly = Math.min(Y(v0) + 22, Y(0) - lh - 6); }
      lab1.setAttribute("x", lx); lab1.setAttribute("y", ly); lab1.setAttribute("text-anchor", anchor);
      lab2.setAttribute("x", lx); lab2.setAttribute("y", ly + lh); lab2.setAttribute("text-anchor", anchor);

      R.gini.textContent = T.fmt(state.g, 2);
      R.b50.textContent = T.pct(Lz.L(0.5, k), 1);
      R.t10.textContent = T.pct(1 - Lz.L(0.9, k), 1);
      if (R.t1) R.t1.textContent = T.pct(1 - Lz.L(0.99, k), 1);
      R.out.textContent = "Gini " + T.fmt(state.g, 2);
      if (document.activeElement !== input) input.value = state.g.toFixed(3);
      input.setAttribute("aria-valuetext", "Gini " + T.fmt(state.g, 2) + (R.t10 ? T.tt("; el 10% más rico recibe ", "; the richest 10% get ") + R.t10.textContent : ""));
      if (opts.onChange) opts.onChange(state.g, k);
    }

    var anim = null;
    function animateTo(g, ms) {
      g = clamp(g, 0, GMAX);
      if (anim) cancelAnimationFrame(anim);
      if (reduceMotion) { state.g = g; render(); return; }
      var g0 = state.g, t0 = performance.now(), dur = ms || 650;
      function step(t) {
        var u = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - u, 3);
        state.g = g0 + (g - g0) * e; render();
        if (u < 1) anim = requestAnimationFrame(step); else anim = null;
      }
      anim = requestAnimationFrame(step);
    }
    T._lorenzAnimate = animateTo;

    function toData(evt) {
      var r = svg.getBoundingClientRect();
      var sx = ((evt.clientX - r.left) / r.width) * W, sy = ((evt.clientY - r.top) / r.height) * H;
      return { p: clamp((sx - m.l) / pw, 0, 1), v: clamp(1 - (sy - m.t) / ph, 0, 1) };
    }
    function dragTo(evt) {
      var d = toData(evt);
      var p = clamp(Math.round(d.p * 100) / 100, 0.06, 0.94);
      var v = clamp(d.v, 0, p - 0.001);
      var k = Lz.kFromPoint(p, v);
      state.g = clamp(Lz.G(k), 0, 0.999);
      state.hoverP = p;
      render();
    }
    var pending = null;   /* toque que todavía no se decide entre arrastre y desplazamiento */
    function startDrag(e) {
      if (anim) { cancelAnimationFrame(anim); anim = null; }
      state.dragging = true; chartEl.classList.add("dragging");
      try { hit.setPointerCapture(e.pointerId); } catch (x) {}
      dragTo(e);
    }
    hit.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") { startDrag(e); e.preventDefault(); return; }
      pending = { x: e.clientX, y: e.clientY };
    });
    hit.addEventListener("pointermove", function (e) {
      if (state.dragging) { dragTo(e); return; }
      if (pending) {
        var dx = Math.abs(e.clientX - pending.x), dy = Math.abs(e.clientY - pending.y);
        if (dx > 6 && dx > dy) { pending = null; startDrag(e); }
        else if (dy > 10) pending = null;
        return;
      }
      if (e.pointerType === "mouse") { state.hoverP = clamp(Math.round(toData(e).p * 100) / 100, 0.01, 1); render(); }
    });
    function end(e) {
      if (pending && e && e.type === "pointerup") {
        /* un toque sin arrastre: muestra cuánto recibe ese porcentaje de la población */
        pending = null;
        state.hoverP = clamp(Math.round(toData(e).p * 100) / 100, 0.01, 1); render();
        return;
      }
      pending = null;
      state.dragging = false; chartEl.classList.remove("dragging");
      if (e && e.pointerType !== "mouse" && e.type === "pointercancel") { state.hoverP = null; render(); }
    }
    hit.addEventListener("pointerup", end);
    hit.addEventListener("pointercancel", end);
    hit.addEventListener("pointerleave", function () { if (!state.dragging) { state.hoverP = null; render(); } });
    input.addEventListener("input", function () {
      if (anim) { cancelAnimationFrame(anim); anim = null; }
      state.g = parseFloat(input.value); render();
    });

    /* En pantallas angostas el gráfico se dibuja más chico: se agranda el texto
       para que se siga leyendo a un tamaño real de unos 11 px. */
    var compact = false, fs = 0;
    function checkSize() {
      var k = (chartEl.clientWidth || W) / W, c = k < 0.9;
      /* tamaño del texto en unidades del gráfico para que se vea de ~11,2 px reales */
      var f = c ? Math.max(15, Math.round(112 / k) / 10) : 0;
      if (c !== compact || Math.abs(f - fs) > 0.3) {
        compact = c; fs = f; chartEl.classList.toggle("chart--compact", c);
        if (c) chartEl.style.setProperty("--lz-fs", f + "px"); else chartEl.style.removeProperty("--lz-fs");
        m.l = c ? Math.round(30 + f * 2.4) : 58; place();
        return true;
      }
      return false;
    }
    checkSize();
    if (window.ResizeObserver) new ResizeObserver(function () { if (checkSize()) { drawStatic(); render(); } }).observe(chartEl);
    T.onLang(function () { drawStatic(); ticks(); render(); });
    drawStatic(); ticks();
    if (opts.intro && !reduceMotion) {
      var target = state.g; state.g = 0; render(); input.value = target.toFixed(3);
      setTimeout(function () { animateTo(target, 1100); }, 250);
    } else render();
    return { set: animateTo };
  };

  /* ==================================================================
     2. Impuesto global complementario: tasa marginal y tasa media
     Escala del art. 52 de la Ley sobre Impuesto a la Renta, en UTA.
     ================================================================== */
  var BRACKETS = [
    [0, 13.5, 0], [13.5, 30, 0.04], [30, 50, 0.08], [50, 70, 0.135],
    [70, 90, 0.23], [90, 120, 0.304], [120, 310, 0.35], [310, Infinity, 0.40]
  ];
  function taxOf(y) {
    var t = 0;
    BRACKETS.forEach(function (b) { if (y > b[0]) t += (Math.min(y, b[1]) - b[0]) * b[2]; });
    return t;
  }
  function marginalOf(y) {
    /* tasa de la siguiente UTA: en un límite de tramo (p. ej. 30 UTA) ya rige el tramo superior */
    for (var i = BRACKETS.length - 1; i >= 0; i--) if (y >= BRACKETS[i][0]) return BRACKETS[i][2];
    return 0;
  }
  T.taxOf = taxOf;

  T.taxChart = function (mount, opts) {
    opts = opts || {};
    var XMAX = 400, YMAX = 0.45;
    var state = { y: opts.start || 150, hover: null };
    mount.innerHTML =
      '<div class="legend" aria-hidden="true"><span style="color:var(--tax)"><i></i>' + bi("Tasa marginal", "Marginal rate") + '</span>' +
        '<span style="color:var(--ink-2)"><i class="dash"></i>' + bi("Tasa media", "Average rate") + "</span></div>" +
      '<div class="figure-body figure-body--stack">' +
        '<div class="chart"></div>' +
        '<div class="readouts">' +
          '<div class="readout"><span class="v v--big num" data-r="mg"></span><span class="k">' + bi("tasa marginal: lo que se paga por la siguiente UTA", "marginal rate: tax on the next UTA earned") + "</span></div>" +
          '<div class="readout"><span class="v num" data-r="avg"></span><span class="k">' + bi("tasa media: impuesto como parte del ingreso", "average rate: tax as a share of income") + "</span></div>" +
          '<div class="readout"><span class="v num" data-r="tax"></span><span class="k">' + bi("impuesto anual", "annual tax") + "</span></div>" +
        "</div>" +
      "</div>" +
      '<div class="control">' +
        '<div class="control-row"><label for="' + opts.id + '-y">' + bi("Ingreso anual", "Annual income") + "</label>" +
          '<output for="' + opts.id + '-y" data-r="out"></output></div>' +
        '<div class="range-wrap" style="padding-bottom:4px"><input type="range" id="' + opts.id + '-y" min="0" max="' + XMAX + '" step="1" value="100"></div>' +
      "</div>";
    var chartEl = mount.querySelector(".chart");
    var input = mount.querySelector("input");
    var R = {};
    mount.querySelectorAll("[data-r]").forEach(function (n) { R[n.getAttribute("data-r")] = n; });

    /* La geometría se adapta al ancho real: en pantallas angostas el gráfico se
       dibuja a escala 1:1 para que el texto no quede diminuto. */
    var W, H, m, pw, ph, narrow;
    function X(v) { return m.l + (v / XMAX) * pw; }
    function Y(r) { return m.t + (1 - r / YMAX) * ph; }
    var svg = el("svg", { role: "img" }, chartEl);
    var title = el("title", {}, svg);
    var gStatic = el("g", {}, svg);
    var avgPath = el("path", { style: "fill:none;stroke:var(--ink-2);stroke-width:2;stroke-dasharray:6 5" }, svg);
    var mgPath = el("path", { style: "fill:none;stroke:var(--tax);stroke-width:2.75;stroke-linejoin:round" }, svg);
    var vline = el("line", { class: "guide" }, svg);
    var dMg = el("circle", { r: 6, class: "marker", style: "fill:var(--tax)" }, svg);
    var dAvg = el("circle", { r: 5.5, class: "marker", style: "fill:var(--ink-2)" }, svg);
    var lMg = el("text", { class: "label-strong halo" }, svg);
    var hit = el("rect", { class: "hit" }, svg);

    function geometry() {
      var cw = Math.round(chartEl.clientWidth) || 640;
      narrow = cw < 600;
      W = narrow ? Math.max(260, cw) : 640;
      H = narrow ? Math.round(W * 0.8) : 340;
      m = narrow ? { l: 40, r: 8, t: 28, b: 46 } : { l: 46, r: 104, t: 28, b: 48 };
      pw = W - m.l - m.r; ph = H - m.t - m.b;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      hit.setAttribute("x", m.l - 8); hit.setAttribute("y", 0);
      hit.setAttribute("width", pw + 16); hit.setAttribute("height", H - m.b + 8);
    }

    function paths() {
      var d = "M" + X(0) + " " + Y(0);
      BRACKETS.forEach(function (b) {
        var x0 = b[0], x1 = Math.min(b[1], XMAX);
        d += "L" + X(x0).toFixed(2) + " " + Y(b[2]).toFixed(2) + "L" + X(x1).toFixed(2) + " " + Y(b[2]).toFixed(2);
      });
      mgPath.setAttribute("d", d);
      var a = "";
      for (var v = 0; v <= XMAX; v += 1) {
        var r = v === 0 ? 0 : taxOf(v) / v;
        a += (v ? "L" : "M") + X(v).toFixed(2) + " " + Y(r).toFixed(2);
      }
      avgPath.setAttribute("d", a);
    }

    function drawStatic() {
      gStatic.innerHTML = "";
      [0.1, 0.2, 0.3, 0.4].forEach(function (r) { el("line", { class: "grid", x1: X(0), x2: X(XMAX), y1: Y(r), y2: Y(r) }, gStatic); });
      el("line", { class: "axis", x1: X(0), x2: X(XMAX), y1: Y(0), y2: Y(0) }, gStatic);
      [0, 0.1, 0.2, 0.3, 0.4].forEach(function (r) {
        var t = el("text", { x: X(0) - 8, y: Y(r) + 4, "text-anchor": "end" }, gStatic); t.textContent = T.fmt(r * 100) + "%";
      });
      [0, 100, 200, 300, 400].forEach(function (v) {
        var t = el("text", { x: X(v), y: Y(0) + 18, "text-anchor": v === 0 ? "start" : v === XMAX ? "end" : "middle" }, gStatic); t.textContent = T.fmt(v);
      });
      var xt = el("text", { class: "axis-title", x: X(XMAX / 2), y: H - 10, "text-anchor": "middle" }, gStatic);
      xt.textContent = narrow ? T.tt("Ingreso anual afecto (UTA)", "Annual taxable income (UTA)") : T.tt("Ingreso anual afecto al impuesto (UTA)", "Annual taxable income (UTA)");
      var avgEnd = taxOf(XMAX) / XMAX;
      /* rótulos al final de cada línea: a la derecha del gráfico, o dentro si es angosto */
      var e1 = el("text", narrow ? { x: X(XMAX), y: Y(0.40) - 9, "text-anchor": "end", class: "halo" } : { x: X(XMAX) + 8, y: Y(0.40) + 4 }, gStatic);
      e1.textContent = T.tt("Marginal 40%", "Marginal 40%");
      e1.setAttribute("style", "fill:var(--tax);font-weight:600");
      var vL = XMAX * (1 - 120 / pw);   /* ingreso donde empieza el rótulo (unos 120 px a la izquierda del final) */
      var e2 = el("text", narrow ? { x: X(XMAX), y: Y(taxOf(vL) / vL) + 20, "text-anchor": "end", class: "halo" } : { x: X(XMAX) + 8, y: Y(avgEnd) + 4 }, gStatic);
      e2.textContent = T.tt("Media ", "Average ") + T.pct(avgEnd, 1);
      e2.setAttribute("style", "fill:var(--ink-2);font-weight:600");
      title.textContent = T.tt("Tasas del impuesto global complementario según ingreso", "Personal income tax rates by income");
    }

    function render() {
      var y = state.hover != null ? state.hover : state.y;
      var mg = marginalOf(y), tx = taxOf(y), avg = y > 0 ? tx / y : 0;
      vline.setAttribute("x1", X(y)); vline.setAttribute("x2", X(y)); vline.setAttribute("y1", Y(0)); vline.setAttribute("y2", m.t - 6);
      dMg.setAttribute("cx", X(y)); dMg.setAttribute("cy", Y(mg));
      dAvg.setAttribute("cx", X(y)); dAvg.setAttribute("cy", Y(avg));
      /* el ingreso elegido se rotula arriba de la línea guía, sin cruzarse con las curvas */
      var lx = X(y), anchor = "middle";
      if (lx - m.l < 34) { lx = Math.max(X(y) - 4, m.l - 4); anchor = "start"; }
      else if (W - m.r - lx < 34) { lx = Math.min(X(y) + 4, W - m.r + 4); anchor = "end"; }
      lMg.setAttribute("x", lx); lMg.setAttribute("y", m.t - 12); lMg.setAttribute("text-anchor", anchor);
      lMg.textContent = T.fmt(y) + " UTA";
      R.mg.textContent = T.pct(mg, mg === 0.135 || mg === 0.304 ? 1 : 0);
      R.avg.textContent = T.pct(avg, 1);
      R.tax.textContent = T.fmt(tx, 1) + " UTA";
      R.out.textContent = T.fmt(y) + " UTA";
      R.out.classList.toggle("is-preview", state.hover != null);
      input.setAttribute("aria-valuetext", T.fmt(state.y) + " UTA" + T.tt(": tasa marginal ", ": marginal rate ") + R.mg.textContent + T.tt(", tasa media ", ", average rate ") + R.avg.textContent);
    }
    function toY(evt) {
      var r = svg.getBoundingClientRect();
      var sx = ((evt.clientX - r.left) / r.width) * W;
      return Math.round(clamp((sx - m.l) / pw, 0, 1) * XMAX);
    }
    var dragging = false, pending = null;
    function pick(e) { state.y = toY(e); state.hover = null; input.value = state.y; render(); }
    hit.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") {
        dragging = true; try { hit.setPointerCapture(e.pointerId); } catch (x) {}
        pick(e); e.preventDefault(); return;
      }
      pending = { x: e.clientX, y: e.clientY };
    });
    hit.addEventListener("pointermove", function (e) {
      if (dragging) { pick(e); return; }
      if (pending) {
        var dx = Math.abs(e.clientX - pending.x), dy = Math.abs(e.clientY - pending.y);
        if (dx > 6 && dx > dy) { pending = null; dragging = true; try { hit.setPointerCapture(e.pointerId); } catch (x) {} pick(e); }
        else if (dy > 10) pending = null;
        return;
      }
      if (e.pointerType === "mouse") { state.hover = toY(e); render(); }
    });
    hit.addEventListener("pointerup", function (e) { if (pending) pick(e); pending = null; dragging = false; });
    hit.addEventListener("pointercancel", function () { pending = null; dragging = false; });
    hit.addEventListener("pointerleave", function () { if (!dragging) { state.hover = null; render(); } });
    input.addEventListener("input", function () { state.y = parseInt(input.value, 10); state.hover = null; render(); });
    function layout() { geometry(); paths(); drawStatic(); render(); }
    T.onLang(function () { drawStatic(); render(); });
    layout();
    if (window.ResizeObserver) {
      var lastW = chartEl.clientWidth;
      new ResizeObserver(function () {
        var w = chartEl.clientWidth;
        if (Math.abs(w - lastW) > 1) { lastW = w; layout(); }
      }).observe(chartEl);
    }
  };

  /* ==================================================================
     3. Matriz de movilidad entre quintiles
     Modelo ilustrativo: los rangos de padres e hijos siguen una cópula
     normal con correlación de rangos (Spearman) r. Para cada quintil de
     los padres se integra numéricamente la probabilidad de que el hijo
     termine en cada quintil.
     ================================================================== */
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function Phi(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
  function phi(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
  var CUTS = [-Infinity, -0.8416212335729143, -0.2533471031357997, 0.2533471031357997, 0.8416212335729143, Infinity];
  function transition(rs) {
    if (rs >= 0.999) return [0, 1, 2, 3, 4].map(function (i) { return [0, 1, 2, 3, 4].map(function (j) { return i === j ? 1 : 0; }); });
    var rho = 2 * Math.sin((Math.PI * rs) / 6);
    var s = Math.sqrt(Math.max(1e-9, 1 - rho * rho));
    var M = [];
    for (var i = 0; i < 5; i++) {
      var a = Math.max(CUTS[i], -6), b = Math.min(CUTS[i + 1], 6);
      var n = 160, h = (b - a) / n, row = [0, 0, 0, 0, 0];
      for (var q = 0; q <= n; q++) {
        var z = a + q * h, w = (q === 0 || q === n) ? 1 : (q % 2 ? 4 : 2);
        var f = phi(z);
        for (var j = 0; j < 5; j++) {
          var hi = CUTS[j + 1] === Infinity ? 1 : Phi((CUTS[j + 1] - rho * z) / s);
          var lo = CUTS[j] === -Infinity ? 0 : Phi((CUTS[j] - rho * z) / s);
          row[j] += w * f * (hi - lo);
        }
      }
      var tot = 0;
      for (var j2 = 0; j2 < 5; j2++) { row[j2] *= h / 3; tot += row[j2]; }
      for (var j3 = 0; j3 < 5; j3++) row[j3] /= tot;
      M.push(row);
    }
    return M;
  }
  T.transition = transition;

  T.mobilityMatrix = function (mount, opts) {
    opts = opts || {};
    var state = { r: opts.start != null ? opts.start : 0.4 };
    mount.innerHTML =
      '<div class="figure-body">' +
        '<div class="readouts" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
          '<div class="readout"><span class="v v--big num" data-r="up"></span><span class="k">' + bi("de cada 100 hijos de padres del quintil más pobre llega al quintil más rico", "out of 100 children of the poorest fifth reach the richest fifth") + "</span></div>" +
          '<div class="readout"><span class="v v--big num" data-r="stuck"></span><span class="k">' + bi("de cada 100 se queda en el quintil más pobre", "out of 100 stay in the poorest fifth") + "</span></div>" +
          '<div class="readout"><span class="v v--big num" data-r="top"></span><span class="k">' + bi("de cada 100 hijos de padres del quintil más rico se mantiene arriba", "out of 100 children of the richest fifth stay at the top") + "</span></div>" +
        "</div>" +
        '<div class="matrix-wrap"><table class="matrix"></table><p class="matrix-axis">' + bi("Quintil de ingreso de los hijos", "Children’s income quintile") + "</p></div>" +
      "</div>" +
      '<div class="control">' +
        '<div class="control-row"><label for="' + opts.id + '-r">' + bi("Persistencia entre generaciones (correlación de rangos)", "Persistence across generations (rank correlation)") + "</label>" +
          '<output for="' + opts.id + '-r" data-r="out"></output></div>' +
        '<div class="range-wrap"><input type="range" id="' + opts.id + '-r" min="0" max="1" step="0.01">' +
          '<div class="ticks">' +
            '<button type="button" class="tick-btn" data-edge="start" style="left:0%" data-v="0">' + bi("0 · sin persistencia", "0 · no persistence") + "</button>" +
            '<button type="button" class="tick-btn" data-edge="end" style="left:100%" data-v="1">' + bi("1 · persistencia total", "1 · full persistence") + "</button>" +
          "</div></div>" +
      "</div>";
    var table = mount.querySelector("table");
    var input = mount.querySelector("input");
    var R = {};
    mount.querySelectorAll("[data-r]").forEach(function (n) { R[n.getAttribute("data-r")] = n; });
    mount.querySelectorAll(".tick-btn").forEach(function (b) {
      b.addEventListener("click", function () { state.r = parseFloat(b.getAttribute("data-v")); input.value = state.r; render(); });
    });

    function qName(i, who) {
      var n = i + 1;
      if (who === "row") {
        if (i === 0) return "Q1" + '<span class="long">' + T.tt(" · 20% más pobre", " · poorest 20%") + "</span>";
        if (i === 4) return "Q5" + '<span class="long">' + T.tt(" · 20% más rico", " · richest 20%") + "</span>";
        return "Q" + n;
      }
      return "Q" + n;
    }
    /* redondea una fila a enteros que suman exactamente 100 (método del resto mayor) */
    function round100(row) {
      var raw = row.map(function (v) { return v * 100; });
      var fl = raw.map(Math.floor);
      var left = 100 - fl.reduce(function (a, b) { return a + b; }, 0);
      raw.map(function (v, j) { return { j: j, r: v - fl[j] }; })
        .sort(function (a, b) { return b.r - a.r; })
        .slice(0, Math.max(0, left)).forEach(function (o) { fl[o.j] += 1; });
      return fl;
    }
    function render() {
      var M = transition(state.r);
      var P = M.map(round100);
      var head = '<caption>' + T.tt("Probabilidad de que un hijo termine en cada quintil, según el quintil de sus padres (filas). Cada fila suma 100%.",
        "Probability that a child ends up in each quintile, by parents’ quintile (rows). Each row adds up to 100%.") + "</caption>" +
        '<thead><tr><th scope="col"><span class="sr-only">' + T.tt("Quintil de los padres", "Parents’ quintile") + "</span>" +
        '<span aria-hidden="true">' + T.tt("Padres ↓", "Parents ↓") + "</span></th>" +
        [0, 1, 2, 3, 4].map(function (j) { return '<th scope="col">' + qName(j, "col") + "</th>"; }).join("") + "</tr></thead>";
      var body = "<tbody>" + M.map(function (row, i) {
        return '<tr><th scope="row">' + qName(i, "row") + "</th>" + row.map(function (v, j) {
          var p = Math.min(1, v), shown = T.fmt(P[i][j]) + "%";
          var label = T.tt("Padres en Q" + (i + 1) + ", hijos en Q" + (j + 1) + ": " + shown, "Parents in Q" + (i + 1) + ", children in Q" + (j + 1) + ": " + shown);
          return '<td style="--p:' + p.toFixed(3) + '" title="' + label + '">' + shown + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody>";
      table.innerHTML = head + body;
      R.up.textContent = T.fmt(P[0][4]);
      R.stuck.textContent = T.fmt(P[0][0]);
      R.top.textContent = T.fmt(P[4][4]);
      R.out.textContent = T.fmt(state.r, 2);
      input.setAttribute("aria-valuetext", T.fmt(state.r, 2) + T.tt(": " + R.up.textContent + " de cada 100 hijos del quintil más pobre llega al más rico",
        ": " + R.up.textContent + " out of 100 children from the poorest fifth reach the richest fifth"));
      if (document.activeElement !== input) input.value = state.r;
    }
    input.addEventListener("input", function () { state.r = parseFloat(input.value); render(); });
    T.onLang(render);
    render();
  };

  /* ==================================================================
     5. Mapa de movilidad intergeneracional por región
     Datos: data/movilidad-regional.js  ·  Contornos: assets/js/mapa-chile.js
     ================================================================== */
  var MAP_IND = {
    p15: {
      chip: { es: "Del 20% más pobre al 20% más rico", en: "Bottom 20% to top 20%" },
      desc: { es: "Probabilidad de que un hijo de padres del 20% de menores ingresos llegue al 20% de mayores ingresos. Más alto, más movilidad ascendente.",
              en: "Probability that a child of parents in the bottom 20% reaches the top 20%. Higher means more upward mobility." },
      pct: true
    },
    p11: {
      chip: { es: "Se queda en el 20% más pobre", en: "Stays in the bottom 20%" },
      desc: { es: "Probabilidad de que un hijo de padres del 20% de menores ingresos se quede en ese 20%. Más alto, más persistencia de la pobreza.",
              en: "Probability that a child of parents in the bottom 20% stays there. Higher means more persistent poverty." },
      pct: true
    },
    p55: {
      chip: { es: "Se mantiene en el 20% más rico", en: "Stays in the top 20%" },
      desc: { es: "Probabilidad de que un hijo de padres del 20% de mayores ingresos se mantenga en ese 20%. Más alto, más persistencia del privilegio.",
              en: "Probability that a child of parents in the top 20% stays there. Higher means more persistent privilege." },
      pct: true
    },
    beta: {
      chip: { es: "Peso del origen", en: "Weight of origin" },
      desc: { es: "Correlación entre la posición de ingresos de padres e hijos (0 a 1). Más alto, más depende el resultado del hijo del de sus padres.",
              en: "Correlation between parents’ and children’s income ranks (0 to 1). Higher means children’s outcomes depend more on their parents’." },
      pct: false
    }
  };

  T.regionMap = function (mount, opts) {
    opts = opts || {};
    var data = T.movilidadRegional || [];
    var geo = T.mapaChile;
    if (!geo || !data.length) { mount.textContent = ""; return; }
    var byId = {};
    data.forEach(function (r) { byId[r.id] = r; });
    var state = { ind: opts.start || "p15", on: null };
    var keys = ["p15", "p11", "p55", "beta"];

    mount.innerHTML =
      '<div class="chips" role="group" data-aria-es="Indicador" data-aria-en="Indicator" aria-label="' + T.tt("Indicador", "Indicator") + '"></div>' +
      '<p class="map-desc" aria-live="polite"></p>' +
      '<div class="map-body">' +
        '<div class="chart" style="position:relative"><svg class="map-svg" viewBox="0 0 ' + geo.w.toFixed(1) + " " + geo.h.toFixed(1) + '" role="img"></svg><div class="map-tip" hidden></div></div>' +
        '<div><div class="reg-list" role="list"></div><div class="reg-axis" aria-hidden="true"></div></div>' +
      "</div>" +
      '<div class="map-legend"><span data-r="min"></span><span class="ramp" aria-hidden="true"></span><span data-r="max"></span>' +
        '<span class="nd"><i aria-hidden="true"></i>' + bi("Sin datos", "No data") + "</span></div>";

    var chipsEl = mount.querySelector(".chips");
    var descEl = mount.querySelector(".map-desc");
    var svg = mount.querySelector("svg");
    var tip = mount.querySelector(".map-tip");
    var list = mount.querySelector(".reg-list");
    var lmin = mount.querySelector('[data-r="min"]'), lmax = mount.querySelector('[data-r="max"]');
    var axisEl = mount.querySelector(".reg-axis");

    var paths = {};
    var hlPath = null;
    /* En pantallas táctiles no hay "hover": un toque selecciona la región (y otro toque la suelta). */
    var touch = false;
    mount.addEventListener("pointerdown", function (e) { touch = e.pointerType !== "mouse"; }, true);
    document.addEventListener("pointerdown", function (e) {
      if (touch && state.on && !mount.contains(e.target)) setOn(null);
    });
    function tap(id, e) {
      if (state.on === id && touch) { setOn(null); return; }
      setOn(id, e || centerOf(id), true);
    }
    geo.regiones.forEach(function (g) {
      var p = el("path", { d: g.d, "data-id": g.id }, svg);
      if (!byId[g.id]) { p.setAttribute("class", "nodata"); el("title", {}, p).textContent = T.tt("Sin datos", "No data"); }
      else {
        paths[g.id] = p;
        p.addEventListener("mouseenter", function (e) { if (!touch) setOn(g.id, e); });
        p.addEventListener("mousemove", function (e) { if (!touch) moveTip(e); });
        p.addEventListener("mouseleave", function () { if (!touch) setOn(null); });
        p.addEventListener("click", function (e) { tap(g.id, e); });
      }
    });
    hlPath = el("path", { class: "hl", "pointer-events": "none" }, svg);
    svg.addEventListener("mouseleave", function () { if (!touch) setOn(null); });
    /* posición en pantalla del centro de una región, para ubicar la ficha */
    function centerOf(id) {
      try {
        var b = paths[id].getBBox(), pt = svg.createSVGPoint();
        pt.x = b.x + b.width / 2; pt.y = b.y + b.height / 2;
        var q = pt.matrixTransform(svg.getScreenCTM());
        return { clientX: q.x, clientY: q.y };
      } catch (x) { return null; }
    }

    function fmt(v) { return MAP_IND[state.ind].pct ? T.pct(v, 1) : T.fmt(v, 2); }
    function range() {
      var vs = data.map(function (r) { return r[state.ind]; });
      return { min: Math.min.apply(null, vs), max: Math.max.apply(null, vs) };
    }
    /* lugar de mayor a menor; regiones con el mismo valor comparten lugar */
    function rankOf(id) {
      var v = byId[id][state.ind];
      return 1 + data.filter(function (r) { return r[state.ind] > v + 1e-12; }).length;
    }
    function chips() {
      chipsEl.innerHTML = keys.map(function (k) {
        return '<button type="button" class="chip" data-k="' + k + '" aria-pressed="' + (state.ind === k) + '">' + bi(MAP_IND[k].chip.es, MAP_IND[k].chip.en) + "</button>";
      }).join("");
      chipsEl.querySelectorAll(".chip").forEach(function (b) {
        b.addEventListener("click", function () {
          state.ind = b.getAttribute("data-k");
          chipsEl.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          render();
        });
      });
    }
    function render() {
      var rg = range();
      var top = Math.ceil(rg.max * 20 - 1e-9) / 20;
      descEl.textContent = T.t(MAP_IND[state.ind].desc);
      data.forEach(function (r) {
        var t = r[state.ind] / top;
        var pct = (t * 100).toFixed(1);
        if (paths[r.id]) paths[r.id].style.fill = "color-mix(in srgb, var(--seq) " + pct + "%, var(--seq-base))";
      });
      var scaleMax = 1;
      list.innerHTML = data.map(function (r) {
        var v = r[state.ind];
        var cls = "reg-row" + (v === rg.max ? " is-max" : "") + (v === rg.min ? " is-min" : "") + (state.on === r.id ? " is-on" : "");
        return '<div role="listitem"><button type="button" class="' + cls + '" data-id="' + r.id + '" aria-label="' + T.esc(r.region) + ": " + fmt(v) + '">' +
          '<span class="reg-name">' + T.esc(r.region) + "</span>" +
          '<span class="reg-val">' + fmt(v) + "</span>" +
          '<span class="reg-bar" aria-hidden="true"><i style="width:' + ((v / scaleMax) * 100).toFixed(1) + '%"></i></span></button></div>';
      }).join("");
      list.querySelectorAll(".reg-row").forEach(function (b) {
        var id = b.getAttribute("data-id");
        b.addEventListener("mouseenter", function () { if (!touch) setOn(id); });
        b.addEventListener("mouseleave", function () { if (!touch) setOn(null); });
        b.addEventListener("focus", function () { if (!touch) setOn(id, centerOf(id)); });
        b.addEventListener("blur", function () { if (!touch) setOn(null); });
        b.addEventListener("click", function () { tap(id, null); });
      });
      lmin.textContent = MAP_IND[state.ind].pct ? "0%" : "0";
      lmax.textContent = MAP_IND[state.ind].pct ? T.pct(top, 0) : T.fmt(top, 2);
      axisEl.innerHTML = MAP_IND[state.ind].pct ? "<span>0%</span><span>50%</span><span>100%</span>" : "<span>0</span><span>0,5</span><span>1</span>".replace("0,5", T.fmt(0.5, 1));
      svg.setAttribute("aria-label", T.tt("Mapa de Chile por región: ", "Map of Chile by region: ") + T.t(MAP_IND[state.ind].chip));
      highlight();
    }
    function highlight() {
      if (state.on && paths[state.on]) { hlPath.setAttribute("d", paths[state.on].getAttribute("d")); hlPath.style.display = ""; }
      else hlPath.style.display = "none";
      list.querySelectorAll(".reg-row").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-id") === state.on); });
    }
    function moveTip(e) {
      if (!e || tip.hidden) return;
      var box = svg.parentNode.getBoundingClientRect();
      var tw = tip.offsetWidth, vw = document.documentElement.clientWidth;
      var x = Math.min(Math.max(e.clientX, tw / 2 + 8), vw - tw / 2 - 8);
      tip.style.left = (x - box.left) + "px";
      tip.style.top = (e.clientY - box.top) + "px";
    }
    function setOn(id, e, sticky) {
      state.on = id;
      highlight();
      if (id && e) {
        var r = byId[id];
        tip.innerHTML = "<strong>" + T.esc(r.region) + "</strong>" + fmt(r[state.ind]) + " · " + T.tt("n.º " + rankOf(id) + " de 16, de mayor a menor", "#" + rankOf(id) + " of 16, highest first");
        tip.hidden = false;
        moveTip(e);
      } else if (!sticky || !id) tip.hidden = true;
    }
    T.onLang(function () { chips(); render(); });
    chips();
    render();
  };


})();
