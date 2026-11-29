(function () {
  "use strict";

  const T = window.TIM;
  const data = window.TIMInequalityData;
  const model = window.TIMInequalityModel;
  const el = (key) => document.getElementById("ie-" + key);
  const t = (labels) => T.tt(...labels);
  const groupInfo = {
    top1: ["Top 1%", "#842a51"],
    top10: ["Top 10%", "#244a82"],
    middle40: ["Middle 40%", "#1f735e"],
    bottom50: ["Bottom 50%", "#986118"]
  };
  const components = {
    housing: [["Bienes raíces", "Real estate"], "#509478"],
    pensions: [["Pensiones obligatorias", "Mandatory pensions"], "#517cb8"],
    financial: [["Activos financieros", "Financial assets"], "#bb6480"],
    durables: [["Bienes durables", "Durables"], "#7b899e"],
    debt: [["Deudas", "Liabilities"], "#c0783d"],
    labor: [["Ingresos del trabajo", "Labor income"], "#517cb8"],
    transfers: [["Pensiones y transferencias", "Pensions and transfers"], "#509478"],
    capital: [["Rentas de capital percibidas", "Received capital income"], "#bb6480"],
    profits: [["Utilidades retenidas", "Retained profits"], "#a77537"]
  };
  const configurations = {
    wealth: {
      order: ["housing", "pensions", "financial", "durables", "debt"],
      alternative: "pensions",
      presets: [
        [["Riqueza neta", "Net wealth"], ["housing", "pensions", "financial", "durables", "debt"]],
        [["Neta sin pensiones", "Net wealth excl. pensions"], ["housing", "financial", "durables", "debt"]],
        [["Riqueza bruta", "Gross wealth"], ["housing", "pensions", "financial", "durables"]]
      ],
      title: ["Composición de la riqueza", "Composition of wealth"],
      net: ["Total neto", "Net total"],
      coverage: ["Hogares · 2007–2021", "Households · 2007–2021"]
    },
    income: {
      order: ["labor", "transfers", "capital", "profits"],
      alternative: "profits",
      presets: [
        [["Ingreso fiscal", "Fiscal income"], ["labor", "transfers", "capital"]],
        [["Fiscal con utilidades", "Fiscal incl. retained profits"], ["labor", "transfers", "capital", "profits"]],
        [["Ingreso del trabajo", "Labor income"], ["labor"]]
      ],
      title: ["Composición del ingreso", "Composition of income"],
      net: ["Total seleccionado", "Selected total"],
      coverage: ["Adultos · 1964–2017", "Adults · 1964–2017"]
    }
  };
  const groupKeys = Object.keys(groupInfo);
  const fixed = (n, digits = 1) => new Intl.NumberFormat(T.locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits })
    .format(Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n);
  const percent = (n) => n == null ? "—" : fixed(n) + "%";
  const dataByYear = Object.fromEntries(Object.entries(data).map(([key, rows]) => [key, new Map(rows.map((row) => [row.year, row]))]));
  const cache = { wealth: new Map(), income: new Map() };
  const presentYears = (key) => [...dataByYear[key].keys()];

  function initialState(key) {
    const years = presentYears(key);
    const config = configurations[key];
    return {
      keys: [...config.presets[0][1]], order: [...config.order], groups: [...groupKeys],
      from: years[0], to: years.at(-1), year: years.at(-1), scope: "all",
      unit: "nationalIncome", compare: false
    };
  }

  let mode = "wealth";
  const states = { wealth: initialState("wealth"), income: initialState("income") };
  let context;
  let plots = [];

  function resultFor(year, keys) {
    const key = year + "|" + [...keys].sort().join(",");
    if (!cache[mode].has(key)) {
      const row = dataByYear[mode].get(year);
      cache[mode].set(key, row ? model.calculate(row, keys) : null);
    }
    return cache[mode].get(key);
  }

  function options(key, entries, active) {
    const select = el(key);
    select.replaceChildren(...entries.map(([value, label]) => new Option(label, value)));
    select.value = active;
  }

  function makeContext() {
    const state = states[mode];
    const config = configurations[mode];
    const alternative = config.alternative;
    const alternativeKeys = state.keys.includes(alternative)
      ? state.keys.filter((key) => key !== alternative) : [...state.keys, alternative];
    const rows = Array.from({ length: state.to - state.from + 1 }, (_, i) => {
      const year = state.from + i;
      return { year, result: resultFor(year, state.keys),
        comparison: state.compare ? resultFor(year, alternativeKeys) : null };
    });
    const available = rows.filter((row) => row.result || row.comparison);
    const selectable = available.length ? available : rows.filter((row) => dataByYear[mode].has(row.year));
    if (!selectable.some((row) => row.year === state.year)) {
      state.year = selectable.reduce((best, row) =>
        Math.abs(row.year - state.year) < Math.abs(best.year - state.year) ? row : best
      ).year;
    }
    const order = state.order.filter((key) => state.keys.includes(key));
    const stack = model.stack(rows, order, state.scope, state.unit);
    return { state, config, rows, selectable, order, stack,
      netLabel: mode === "wealth" && !state.keys.includes("debt")
        ? T.tt("Total seleccionado", "Selected total") : t(config.net) };
  }

  function setMode(key) {
    mode = key;
    el("mode").querySelectorAll("button").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
    render();
  }

  function compareLabel() {
    const on = context.state.keys.includes(context.config.alternative);
    if (mode === "wealth") return on ? T.tt("Top 1% sin pensiones", "Top 1% excl. pensions")
      : T.tt("Top 1% con pensiones", "Top 1% incl. pensions");
    return on ? T.tt("Top 1% sin utilidades retenidas", "Top 1% excl. retained profits")
      : T.tt("Top 1% con utilidades retenidas", "Top 1% incl. retained profits");
  }

  function renderControls() {
    const { state, config } = context;
    const active = config.presets.findIndex(([, keys]) => keys.length === state.keys.length && keys.every((key) => state.keys.includes(key)));
    const presets = config.presets.map(([labels], index) => [index, t(labels)]);
    if (active === -1) presets.push([-1, T.tt("Personalizada", "Custom")]);
    options("definition", presets, active);
    if (active === -1) el("definition").lastElementChild.disabled = true;
    const componentOptions = config.order.map((key) => {
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = state.keys.includes(key);
      input.setAttribute("aria-disabled", String(input.checked && state.keys.length === 1));
      const label = document.createElement("label");
      label.className = "ie-option";
      label.append(input, t(components[key][0]));
      return label;
    });
    el("components").replaceChildren(...componentOptions);
    el("component-help").textContent = T.tt("Se recalculan los grupos según los componentes activos.", "Groups are recalculated from the active components.");
    const years = presentYears(mode);
    options("from", years.map((year) => [year, year]), state.from);
    options("to", years.map((year) => [year, year]), state.to);
    el("coverage").textContent = t(config.coverage);
    el("share-sub").textContent = mode === "wealth" ? T.tt("% de la riqueza seleccionada", "% of selected wealth")
      : T.tt("% del ingreso seleccionado", "% of selected income");
    el("compare-label").textContent = T.tt("Comparar · ", "Compare · ") + compareLabel();
    el("compare").checked = state.compare;
    el("stack-title").textContent = t(config.title);
    options("scope", [["all", T.tt("Total país", "Whole country")], ...groupKeys.map((key) => [key, groupInfo[key][0]])], state.scope);
    options("unit", [
      ["nationalIncome", T.tt("% del ingreso nacional", "% of national income")],
      ["gdp", T.tt("% del PIB", "% of GDP")],
      ["levels", T.tt("Niveles (billones de CLP)", "Levels (CLP trillions)")]
    ], state.unit);
    const incomeNotes = state.keys.includes("profits")
      ? T.tt("Las utilidades retenidas se simulan desde 1990.", "Retained profits are simulated from 1990.")
      : T.tt("La serie fiscal presenta un salto entre 1981 y 1990.", "The fiscal series has a gap between 1981 and 1990.");
    el("share-help").textContent = T.tt("Selecciona los grupos para mostrar sus series. El Top 1% forma parte del Top 10%.",
      "Select groups to show their series. The Top 1% is part of the Top 10%.") + (mode === "income" ? " " + incomeNotes : "");
    el("stack-help").textContent = state.unit === "levels"
      ? T.tt("Niveles en billones de pesos chilenos, a precios simulados de 2021.", "Levels in trillions of Chilean pesos, at simulated 2021 prices.")
      : T.tt("Cada componente se divide por el agregado nacional del mismo año, incluso al seleccionar un grupo.",
        "Each component is divided by the national aggregate for that year, even when a group is selected.");
  }

  function svgNode(parent, tag, attrs, label) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    if (label) element.textContent = label;
    parent.append(element);
    return element;
  }

  function segments(points) {
    const sections = [[]];
    for (const point of points) {
      if (point.value != null) sections.at(-1).push(point);
      else if (sections.at(-1).length) sections.push([]);
    }
    return sections.filter((section) => section.length);
  }

  function niceStep(span) {
    const raw = span / 5;
    const base = 10 ** Math.floor(Math.log10(raw));
    return base * ([1, 2, 2.5, 5, 10].find((step) => step >= raw / base) || 10);
  }

  function yearTicks(start, end, width) {
    const count = width < 420 ? 3 : 6;
    const interval = Math.max(1, Math.ceil((end - start) / (count - 1)));
    const years = Array.from({ length: Math.floor((end - start) / interval) + 1 }, (_, i) => start + i * interval);
    if (years.at(-1) !== end) {
      if (end - years.at(-1) < interval * 0.6 && years.length > 1) years.pop();
      years.push(end);
    }
    return years;
  }

  function makePlot(container, { label, unitLabel, min, max, empty, onLayer, tooltipText }) {
    const { from, to } = context.state;
    const width = Math.max(240, Math.round(container.getBoundingClientRect().width));
    const height = width < 420 ? 226 : 284;
    const left = 48;
    const right = width - 19;
    const top = 33;
    const bottom = height - 34;
    const step = niceStep(max - min);
    const low = Math.floor(min / step);
    const high = Math.ceil(max / step);
    const x = (year) => from === to ? (left + right) / 2 : left + (right - left) * (year - from) / (to - from);
    const y = (value) => bottom - (bottom - top) * (value - low * step) / ((high - low) * step);
    container.replaceChildren();
    const svg = svgNode(container, "svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label });
    svgNode(svg, "text", { x: 0, y: 15, class: "ie-axis-title" }, unitLabel);
    for (let tick = low; tick <= high; tick += 1) {
      const value = tick * step;
      svgNode(svg, "line", { x1: left, x2: right, y1: y(value), y2: y(value), class: value === 0 ? "ie-gridline ie-zero" : "ie-gridline" });
      svgNode(svg, "text", { x: left - 7, y: y(value) + 4, "text-anchor": "end" }, fixed(value, step < 1 ? 1 : 0));
    }
    for (const year of yearTicks(from, to, width)) {
      svgNode(svg, "text", { x: x(year), y: bottom + 23, "text-anchor": "middle" }, String(year));
    }
    const shapes = svgNode(svg, "g", {});
    if (empty) svgNode(svg, "text", { x: (left + right) / 2, y: (top + bottom) / 2, "text-anchor": "middle",
      class: "ie-empty-chart" }, T.tt("Sin valores para mostrar", "No values to display"));
    const line = svgNode(svg, "line", { y1: top, y2: bottom, class: "ie-cross" });
    const markers = svgNode(svg, "g", { "pointer-events": "none" });
    const tooltip = document.createElement("div");
    tooltip.className = "ie-tooltip";
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    container.append(tooltip);
    const xAt = (event) => (event.clientX - svg.getBoundingClientRect().left) * width / svg.getBoundingClientRect().width;
    function nearest(at) {
      return context.selectable.reduce((best, row) => Math.abs(x(row.year) - at) < Math.abs(x(best.year) - at) ? row : best);
    }
    function showYear(year, points) {
      line.setAttribute("x1", x(year));
      line.setAttribute("x2", x(year));
      markers.replaceChildren();
      for (const { value, color } of points) {
        if (value != null) svgNode(markers, "circle", { cx: x(year), cy: y(value), r: 4.5, fill: color, stroke: "#fff", "stroke-width": 1.5 });
      }
    }
    svg.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || empty) return;
      const at = xAt(event);
      if (at < left || at > right) {
        tooltip.hidden = true;
        return;
      }
      const row = nearest(at);
      tooltip.textContent = tooltipText(row, event.target.dataset.key);
      tooltip.hidden = false;
      tooltip.style.left = Math.max(2, Math.min(x(row.year) + 10, width - tooltip.offsetWidth - 2)) + "px";
    });
    svg.addEventListener("pointerleave", () => { tooltip.hidden = true; });
    svg.addEventListener("click", (event) => {
      const at = xAt(event);
      if (empty || at < left || at > right) return;
      const key = event.target.dataset.key;
      if (key && onLayer) {
        context.state.year = nearest(at).year;
        onLayer(key);
      } else {
        selectYear(nearest(at).year);
      }
      tooltip.hidden = true;
    });
    return { x, y, width, left, right, shapes, showYear };
  }

  function drawLine(plot, points, color, dashed = false) {
    for (const section of segments(points)) {
      if (section.length === 1) {
        const [{ year, value }] = section;
        svgNode(plot.shapes, "circle", { cx: plot.x(year), cy: plot.y(value), r: 4, fill: color });
      } else {
        const d = section.map(({ year, value }, index) => (index ? "L" : "M") + plot.x(year) + " " + plot.y(value)).join(" ");
        svgNode(plot.shapes, "path", { d, fill: "none", stroke: color, "stroke-width": 2.6,
          "stroke-dasharray": dashed ? "6 4" : "none", "stroke-linejoin": "round", "stroke-linecap": "round" });
      }
    }
  }

  function renderCharts() {
    const { rows, state, stack } = context;
    const shareSeries = state.groups.map((key) => ({
      color: groupInfo[key][1], points: rows.map((row) => ({ year: row.year, value: row.result?.shares[key] ?? null }))
    }));
    if (state.compare) shareSeries.push({ color: groupInfo.top1[1], dashed: true,
      points: rows.map((row) => ({ year: row.year, value: row.comparison?.shares.top1 ?? null })) });
    const shareValues = shareSeries.flatMap((series) => series.points.map((point) => point.value)).filter((value) => value != null);
    const sharePlot = makePlot(el("share-chart"), {
      label: T.tt("Evolución de las participaciones por grupo", "Share trends by group"),
      unitLabel: T.tt("Participación (%)", "Share (%)"),
      min: Math.min(0, ...shareValues), max: Math.max(10, ...shareValues), empty: !shareValues.length,
      tooltipText: (row) => {
        const shares = state.groups.map((key) => groupInfo[key][0] + "  " + percent(row.result?.shares[key]));
        if (state.compare) shares.push(compareLabel() + "  " + percent(row.comparison?.shares.top1));
        return [row.year, ...shares].join("\n");
      }
    });
    for (const series of shareSeries) drawLine(sharePlot, series.points, series.color, series.dashed);

    const componentValues = stack.layers.flatMap((layer) => layer.points.filter((point) => point.value != null).map((point) => point.edge));
    const stackPlot = makePlot(el("stack-chart"), {
      label: t(context.config.title),
      unitLabel: state.unit === "levels" ? T.tt("Billones de CLP de 2021", "Trillion 2021 CLP") : el("unit").selectedOptions[0].text,
      min: Math.min(0, ...componentValues), max: Math.max(1, ...componentValues), empty: !componentValues.length,
      onLayer: moveLayer,
      tooltipText: (row, key) => {
        const index = row.year - state.from;
        const layer = stack.layers.find((item) => item.key === key);
        const lines = [row.year, context.netLabel + "  " + unitValue(stack.net[index].value)];
        if (layer) lines.push(t(components[key][0]) + "  " + unitValue(layer.points[index].value));
        return lines.join("\n");
      }
    });

    for (const layer of stack.layers) {
      const color = components[layer.key][1];
      for (const section of segments(layer.points)) {
        const coords = (points, field) => points.map((point) => stackPlot.x(point.year) + " " + stackPlot.y(point[field]));
        const attrs = { fill: color, "fill-opacity": 0.68, stroke: color, "data-key": layer.key, class: "ie-area" };
        if (section.length === 1) {
          const [point] = section;
          const edge = stackPlot.y(point.edge);
          const base = stackPlot.y(point.base);
          svgNode(stackPlot.shapes, "rect", { ...attrs, x: stackPlot.x(point.year) - 13, y: Math.min(edge, base), width: 26, height: Math.abs(edge - base) });
        } else {
          const edge = coords(section, "edge");
          const base = coords([...section].reverse(), "base");
          svgNode(stackPlot.shapes, "path", { ...attrs, d: "M" + [...edge, ...base].join(" L") + " Z" });
        }
      }
    }
    const netOverlay = svgNode(stackPlot.shapes, "g", { "pointer-events": "none" });
    drawLine({ ...stackPlot, shapes: netOverlay }, stack.net, "#11133a");
    plots = [{ plot: sharePlot, series: shareSeries }, { plot: stackPlot, series: [{ points: stack.net, color: "#11133a" }] }];
    updateMarkers();
  }

  function updateMarkers() {
    const { year, from } = context.state;
    for (const { plot, series } of plots) {
      plot.showYear(year, series.map(({ points, color }) => ({ value: points[year - from]?.value, color })));
    }
  }

  function unitValue(value) {
    if (value == null) return "—";
    return context.state.unit === "levels" ? fixed(value) : percent(value);
  }

  function updateSummary() {
    const { rows, state, stack, selectable, order, netLabel } = context;
    const index = state.year - state.from;
    const result = rows[index].result;
    const selected = selectable.findIndex((row) => row.year === state.year);
    el("year").textContent = state.year;
    el("compare-value").textContent = state.compare ? percent(rows[index].comparison?.shares.top1) : "";
    el("prev").disabled = selected <= 0;
    el("next").disabled = selected >= selectable.length - 1;
    el("gini").textContent = result?.gini == null ? "—" : fixed(result.gini, 3);
    el("gini").title = T.tt(
      "El Gini y las participaciones requieren un total positivo. Con valores individuales negativos, el Gini puede superar 1.",
      "Gini and shares require a positive total. Gini can exceed 1 when individual values are negative.");
    for (const button of el("groups").querySelectorAll("button")) {
      const key = button.dataset.group;
      button.setAttribute("aria-pressed", String(state.groups.includes(key)));
      button.querySelector(".ie-metric-value").textContent = percent(result?.shares[key]);
    }
    const legend = order.map((key, position) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.layer = key;
      button.setAttribute("aria-pressed", String(position === 0));
      button.style.setProperty("--series", components[key][1]);
      const swatch = document.createElement("span");
      swatch.className = "ie-swatch";
      const value = document.createElement("b");
      value.textContent = unitValue(stack.layers[position].points[index].value);
      button.append(swatch, document.createTextNode(t(components[key][0])), value);
      return button;
    });
    const total = document.createElement("span");
    total.className = "ie-net-label";
    total.innerHTML = '<span class="ie-swatch" aria-hidden="true"></span>';
    total.append(netLabel + " " + unitValue(stack.net[index].value));
    el("legend").replaceChildren(...legend, total);
    const previous = el("table").querySelector(".ie-active-row");
    previous?.classList.remove("ie-active-row");
    el("table").querySelector('[data-year="' + state.year + '"]')?.classList.add("ie-active-row");
  }

  function renderTable() {
    const { rows, state, stack, netLabel } = context;
    const labels = [T.tt("Año", "Year"), ...groupKeys.map((key) => groupInfo[key][0]),
      ...(state.compare ? [compareLabel()] : []),
      ...stack.layers.map(({ key }) => t(components[key][0])), netLabel];
    const table = document.createElement("table");
    const caption = table.createCaption();
    caption.className = "sr-only";
    caption.textContent = T.tt("Participaciones y componentes · ", "Shares and components · ") + el("unit").selectedOptions[0].text;
    const head = table.createTHead().insertRow();
    for (const label of labels) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = label;
      head.append(th);
    }
    const body = table.createTBody();
    for (const [index, row] of rows.entries()) {
      if (!row.result && !row.comparison) continue;
      const tr = body.insertRow();
      tr.dataset.year = row.year;
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = row.year;
      tr.append(th);
      const values = [...groupKeys.map((key) => percent(row.result?.shares[key])),
        ...(state.compare ? [percent(row.comparison?.shares.top1)] : []),
        ...stack.layers.map((layer) => unitValue(layer.points[index].value)), unitValue(stack.net[index].value)];
      for (const value of values) tr.insertCell().textContent = value;
    }
    el("table").replaceChildren(table);
  }

  function selectYear(year) {
    context.state.year = year;
    updateSummary();
    updateMarkers();
  }

  function moveLayer(key, restoreFocus = false) {
    const { state } = context;
    state.order = model.moveToBase(state.order, key);
    render(false);
    if (restoreFocus) el("legend").querySelector('[data-layer="' + key + '"]')?.focus();
  }

  function render(controls = true) {
    context = makeContext();
    if (controls) renderControls();
    renderCharts();
    renderTable();
    updateSummary();
  }

  for (const [key, [label, color]] of Object.entries(groupInfo)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ie-metric";
    button.style.setProperty("--series", color);
    button.dataset.group = key;
    button.innerHTML = '<span class="ie-metric-label"></span><strong class="ie-metric-value"></strong>';
    button.firstElementChild.textContent = label;
    el("groups").append(button);
    button.addEventListener("click", () => {
      const { state } = context;
      if (state.groups.includes(key) && state.groups.length === 1) return;
      state.groups = groupKeys.filter((group) => group === key ? !state.groups.includes(group) : state.groups.includes(group));
      render(false);
    });
  }

  el("mode").addEventListener("click", (event) => {
    const key = event.target.closest("button")?.dataset.mode;
    if (key && key !== mode) setMode(key);
  });
  el("definition").addEventListener("change", (event) => {
    context.state.keys = [...context.config.presets[Number(event.target.value)][1]];
    render();
  });
  el("components").addEventListener("change", (event) => {
    const { value, checked } = event.target;
    const { state } = context;
    if (!checked && state.keys.length === 1) {
      event.target.checked = true;
      return;
    }
    state.keys = checked ? [...state.keys, value] : state.keys.filter((key) => key !== value);
    render();
    el("components").querySelector('input[value="' + value + '"]')?.focus();
  });
  for (const key of ["from", "to"]) {
    el(key).addEventListener("change", (event) => {
      const { state } = context;
      state[key] = Number(event.target.value);
      if (state.from > state.to) state[key === "from" ? "to" : "from"] = state[key];
      render();
    });
  }
  for (const [key, direction] of [["prev", -1], ["next", 1]]) {
    el(key).addEventListener("click", () => {
      const { state, selectable } = context;
      const position = selectable.findIndex((row) => row.year === state.year) + direction;
      if (selectable[position]) selectYear(selectable[position].year);
    });
  }
  el("compare").addEventListener("change", (event) => {
    context.state.compare = event.target.checked;
    render(false);
  });
  for (const key of ["scope", "unit"]) {
    el(key).addEventListener("change", (event) => {
      context.state[key] = event.target.value;
      render();
    });
  }
  el("legend").addEventListener("click", (event) => {
    const key = event.target.closest("button")?.dataset.layer;
    if (key) moveLayer(key, true);
  });
  el("reset").addEventListener("click", () => {
    states[mode] = initialState(mode);
    render();
  });
  T.onLang(() => render());
  el("app").hidden = false;
  setMode(mode);
  let lastWidth = el("share-chart").clientWidth;
  new ResizeObserver(() => {
    const width = el("share-chart").clientWidth;
    if (width !== lastWidth) {
      lastWidth = width;
      renderCharts();
    }
  }).observe(el("share-chart"));
})();
