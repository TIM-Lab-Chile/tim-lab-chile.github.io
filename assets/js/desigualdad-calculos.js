(function (root) {
  "use strict";

  const groups = {
    top1: [0.99, 1],
    top10: [0.9, 1],
    middle40: [0.5, 0.9],
    bottom50: [0, 0.5]
  };
  const sum = (values) => values.reduce((total, value) => total + value, 0);

  function calculate(data, keys) {
    if (!keys.length || !data.records.length || !keys.every((key) => data.records.every((row) => Number.isFinite(row[key])))) {
      return null;
    }
    const ranked = data.records.map((row) => ({ row, value: sum(keys.map((key) => row[key])) }))
      .sort((a, b) => a.value - b.value);
    const count = ranked.length;
    const total = ranked.reduce((value, record) => value + record.value, 0);
    const aboveZero = total > 0;

    function totals(low = 0, high = 1) {
      const components = Object.fromEntries(keys.map((key) => [key, 0]));
      const start = low * count;
      const end = high * count;
      for (let i = Math.floor(start); i < Math.ceil(end); i += 1) {
        const weight = Math.min(end, i + 1) - Math.max(start, i);
        for (const key of keys) components[key] += ranked[i].row[key] * weight;
      }
      return components;
    }

    const groupTotals = Object.fromEntries(
      Object.entries(groups).map(([id, [low, high]]) => [id, totals(low, high)])
    );
    const shares = Object.fromEntries(
      Object.entries(groupTotals).map(([id, components]) => [id, aboveZero ? 100 * sum(Object.values(components)) / total : null])
    );
    const gini = aboveZero
      ? ranked.reduce((value, record, i) => value + (2 * i + 1 - count) * record.value, 0) / (count * total)
      : null;
    return { year: data.year, total, shares, gini, components: { all: totals(), ...groupTotals },
      gdp: data.gdp, nationalIncome: data.nationalIncome };
  }

  function stack(rows, order, scope, unit) {
    const layers = order.map((key) => ({ key, points: [] }));
    const net = rows.map((row) => {
      if (!row.result) {
        for (const layer of layers) layer.points.push({ year: row.year, value: null });
        return { year: row.year, value: null };
      }
      const result = row.result;
      const factor = unit === "levels" ? 1 : 100 / result[unit];
      let positive = 0;
      let negative = 0;
      for (const layer of layers) {
        const value = result.components[scope][layer.key] * factor;
        const base = value < 0 ? negative : positive;
        layer.points.push({ year: row.year, value, base, edge: base + value });
        if (value < 0) negative += value;
        else positive += value;
      }
      return { year: row.year, value: positive + negative };
    });
    return { layers, net };
  }

  function moveToBase(order, key) {
    return order.includes(key) ? [key, ...order.filter((other) => other !== key)] : order;
  }

  const model = { groups, calculate, stack, moveToBase };
  if (typeof module === "object" && module.exports) module.exports = model;
  else root.TIMInequalityModel = model;
})(globalThis);
