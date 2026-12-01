(function (root) {
  "use strict";

  function calculate(row, keys, source) {
    if (!row || !keys.length || !keys.every((key) => Number.isFinite(row.components[key]))) return null;
    const estimate = row.results[source || [...keys].sort().join(",")];
    const all = Object.fromEntries(keys.map((key) => [key, row.components[key]]));
    return {
      shares: estimate?.shares ?? {},
      gini: estimate?.gini ?? null,
      components: { all, ...estimate?.components },
      gdp: row.gdp,
      nationalIncome: row.nationalIncome
    };
  }

  function stack(rows, order, scope, unit) {
    const layers = order.map((key) => ({ key, points: [] }));
    const net = rows.map((row) => {
      const result = row.result;
      const portfolio = result?.components[scope];
      if (!portfolio || (unit !== "levels" && !Number.isFinite(result[unit]))) {
        for (const layer of layers) layer.points.push({ year: row.year, value: null });
        return { year: row.year, value: null };
      }
      const factor = unit === "levels" ? 1 : 100 / result[unit];
      let positive = 0;
      let negative = 0;
      for (const layer of layers) {
        const value = portfolio[layer.key] * factor;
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

  const model = { calculate, stack, moveToBase };
  if (typeof module === "object" && module.exports) module.exports = model;
  else root.TIMInequalityModel = model;
})(globalThis);
