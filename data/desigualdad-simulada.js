(function (root) {
  "use strict";

  // Replace this provider with the same shape when adding research data:
  // { wealth, income }, each an array of { year, gdp, nationalIncome, records }.
  // Values are in CLP trillions (10^12), at illustrative constant 2021 prices.
  // Records within each year carry equal population weights. Debt is signed.
  // A component is unavailable when its key is absent from the year's records.
  const bands = [1000, 800, 180, 20];
  const years = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => first + i);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const scale = (values, factor) => values.map((value) => value * factor);

  function curve(anchors, year) {
    const end = anchors.findIndex(([at]) => at >= year);
    if (end === 0) return anchors[0][1];
    if (end < 0) return anchors.at(-1)[1];
    const [a, start] = anchors[end - 1];
    const [b, finish] = anchors[end];
    return start + (finish - start) * (year - a) / (b - a);
  }

  function split(top1, top10, bottom50) {
    return [bottom50, 1 - top10 - bottom50, top10 - top1, top1];
  }

  function records(components, year) {
    const rows = [];
    for (const [band, count] of bands.entries()) {
      // Synthetic heterogeneity within bands, with different profiles per component.
      const profiles = Object.entries(components).map(([key, totals], index) => {
        const weights = Array.from({ length: count }, (_, i) => {
          const position = (i + 0.5) / count;
          const spread = [1.78, 1.09, 1.2, 2.1][band];
          const variation = Math.sin(i * 0.48 + index * 1.9 + year * 0.21);
          const shape = key === "debt" ? -0.40 : spread * (0.86 + 0.06 * index);
          return Math.exp(shape * position) * (1 + 0.16 * variation);
        });
        return [key, scale(weights, totals[band] / sum(weights))];
      });
      for (let i = 0; i < count; i += 1) {
        rows.push(Object.fromEntries(profiles.map(([key, values]) => [key, values[i]])));
      }
    }
    return rows;
  }

  function wealth(year) {
    const nationalIncome = curve([[2007, 143], [2009, 146], [2013, 172], [2019, 192], [2020, 181], [2021, 203]], year);
    const gdp = nationalIncome / curve([[2007, 0.82], [2012, 0.85], [2019, 0.87], [2021, 0.84]], year);
    const housing = curve([[2007, 1.78], [2014, 1.96], [2019, 2.49], [2021, 2.60]], year);
    const pensions = curve([[2007, 0.86], [2009, 0.78], [2014, 1.02], [2019, 1.15], [2021, 0.81]], year);
    const financial = curve([[2007, 1.01], [2014, 1.16], [2019, 1.18], [2021, 1.43]], year);
    const durables = curve([[2007, 0.10], [2014, 0.13], [2021, 0.16]], year);
    const debt = -curve([[2007, 0.56], [2014, 0.63], [2019, 0.73], [2021, 0.78]], year);
    const net = housing + pensions + financial + durables + debt;

    const top1 = curve([[2007, 0.357], [2011, 0.381], [2014, 0.367], [2017, 0.342], [2021, 0.329]], year);
    const top10 = curve([[2007, 0.65], [2011, 0.639], [2014, 0.632], [2017, 0.614], [2021, 0.604]], year);
    const bottom50 = curve([[2007, 0.057], [2014, 0.064], [2017, 0.079], [2021, 0.078]], year);
    const top1Without = top1 + curve([[2007, 0.105], [2014, 0.123], [2021, 0.074]], year);
    const top10Without = top10 + curve([[2007, 0.12], [2014, 0.145], [2021, 0.084]], year);
    const bottomWithout = curve([[2007, 0.006], [2014, 0.007], [2021, 0.033]], year);
    const without = scale(split(top1Without, top10Without, bottomWithout), net - pensions);
    const withPensions = scale(split(top1, top10, bottom50), net);

    const components = {
      housing: scale([0.11, 0.34, 0.36, 0.19], housing),
      pensions: withPensions.map((value, i) => value - without[i]),
      financial: [],
      durables: scale([0.29, 0.47, 0.21, 0.03], durables),
      debt: scale([0.40, 0.29, 0.21, 0.10], debt)
    };
    components.financial = without.map((value, i) =>
      value - components.housing[i] - components.durables[i] - components.debt[i]);
    return { year, gdp, nationalIncome, records: records(
      Object.fromEntries(Object.entries(components).map(([key, totals]) => [key, scale(totals, nationalIncome)])),
      year
    ) };
  }

  function income(year) {
    const nationalIncome = curve([[1964, 24], [1971, 37], [1975, 32], [1981, 47], [1990, 59],
      [1998, 96], [2003, 106], [2009, 132], [2013, 164], [2017, 181]], year);
    const gdp = nationalIncome / curve([[1964, 0.86], [1975, 0.89], [1990, 0.80], [2006, 0.83], [2017, 0.86]], year);
    const top1 = curve([[1964, 0.148], [1967, 0.139], [1970, 0.125], [1973, 0.088], [1975, 0.117],
      [1981, 0.168], [1990, 0.176], [2003, 0.154], [2009, 0.149], [2013, 0.142], [2017, 0.161]], year)
      + 0.003 * Math.sin(year * 1.7);
    const top10 = 0.479 + 0.010 * Math.sin((year - 1964) * 0.35);
    const bottom50 = curve([[1964, 0.134], [1973, 0.161], [1981, 0.126], [1990, 0.119], [2017, 0.143]], year);
    const fiscal = nationalIncome * curve([[1964, 0.71], [1990, 0.79], [2017, 0.75]], year);
    const fiscalBands = scale(split(top1, top10, bottom50), fiscal);
    const components = {
      labor: [],
      transfers: scale([0.35, 0.47, 0.16, 0.02], fiscal * 0.115),
      capital: scale([0.012, 0.048, 0.23, 0.71], fiscal * (0.105 + (top1 - 0.14) * 0.48))
    };
    components.labor = fiscalBands.map((value, i) => value - components.capital[i] - components.transfers[i]);

    if (year >= 1990) {
      const profits = nationalIncome * curve([[1990, 0.061], [2003, 0.043], [2007, 0.088], [2017, 0.106]], year);
      const adjustedTop = curve([[1990, 0.218], [2003, 0.182], [2007, 0.204], [2013, 0.207], [2017, 0.227]], year)
        + 0.002 * Math.sin(year * 1.3);
      const topProfitShare = (adjustedTop * (fiscal + profits) - top1 * fiscal) / profits;
      components.profits = scale([0.012, 0.052, 0.936 - topProfitShare, topProfitShare], profits);
    }
    return { year, gdp, nationalIncome, records: records(components, year) };
  }

  const data = {
    wealth: years(2007, 2021).map(wealth),
    income: [...years(1964, 1981), ...years(1990, 2017)].map(income)
  };
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.TIMInequalityData = data;
})(globalThis);
