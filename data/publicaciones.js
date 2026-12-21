/* =====================================================================
   PUBLICACIONES
   ---------------------------------------------------------------------
   Cada publicación es un bloque { ... }. Para agregar una, copia un
   bloque completo, pégalo al inicio de la lista y cambia los datos.
   El sitio las ordena solo por año (de más nueva a más antigua).

   - id:       identificador único, sin espacios ni tildes.
   - titulo:   título original (no se traduce).
   - autores:  lista de nombres con el formato "Inicial. Apellido(s)".
               Si la persona es del TIM, escribe su nombre igual que en
               "firmas" de data/equipo.js para que aparezca destacada.
   - anio:     año de publicación (número).
   - revista:  revista, serie o institución.
   - detalle:  volumen, número y páginas (opcional).
   - tipo:     "articulo"  (artículo en revista)
               "documento" (documento de trabajo / working paper)
               "tesis"
   - lineas:   una o más de "impuestos", "desigualdad", "movilidad",
               "otros".
   - enlace:   enlace a la publicación (DOI, revista, SSRN, PDF...).
   - idioma:   idioma original del resumen: "en" o "es".
   - resumen:  { en: "...", es: "..." }. El del idioma original es el
               texto de los autores; el otro es una traducción.
   - nota_sitio: (opcional) aclaración interna, no se muestra en el sitio.
               Por ejemplo, cuando el resumen lo redactó el sitio y no
               los autores (conviene reemplazarlo por el abstract oficial).
   - revista y detalle pueden ser texto simple o { es: "...", en: "..." }
     cuando cambian según el idioma (p. ej. "Documento de trabajo").
   ===================================================================== */
window.TIM = window.TIM || {};

TIM.publicaciones = [

  /* ------------------------------------------------------------ 2026 */
  {
    id: "us-progressivity-2026",
    titulo: "Where Did U.S. Tax Progressivity Go? A Century of Income Tax Progression",
    autores: ["J. Cortés Orihuela", "P. Gutiérrez Cubillos", "M. Montes Muñoz"],
    anio: 2026,
    revista: {
      es: "Documento de trabajo, SSRN",
      en: "SSRN Working Paper"
    },
    detalle: "",
    tipo: "documento",
    lineas: ["impuestos", "desigualdad"],
    enlace: "https://doi.org/10.2139/ssrn.7028478",
    idioma: "en",
    resumen: {
      en: "The paper reconstructs U.S. income tax progressivity from the creation of the federal income tax in 1913 to 2021, a period for which matched pre- and post-tax microdata exist only from 1969 onwards. The authors show that, under rank preservation and a log-location-scale assumption, residual income progression can be recovered from the dispersion of grouped income shares; they apply the method to World Inequality Database and IRS tabulations and validate it against PSID and DINA microdata. Progressivity at the top of the distribution rose until the mid-twentieth century and declined after the 1980s, while progressivity below the top fell until around 1980 and rose afterwards, an increase that is much stronger in the WID series, which includes transfers, than in the IRS series.",
      es: "El trabajo reconstruye la progresividad del impuesto a la renta en Estados Unidos desde la creación del impuesto federal en 1913 hasta 2021, un periodo en el que solo hay microdatos pareados de ingresos antes y después de impuestos desde 1969. Los autores muestran que, bajo preservación de rangos y un supuesto de tipo log-locación-escala, la progresión residual del ingreso puede recuperarse a partir de la dispersión de participaciones de ingreso agrupadas; aplican el método a tabulaciones de la World Inequality Database y del IRS y lo validan con microdatos del PSID y de DINA. La progresividad en la parte alta de la distribución aumentó hasta mediados del siglo XX y cayó desde los años ochenta, mientras que la progresividad bajo la cima disminuyó hasta cerca de 1980 y luego aumentó, un alza mucho más marcada en la serie de la WID, que incluye transferencias, que en la del IRS."
    },
    nota_sitio: "Resumen redactado para el sitio a partir del trabajo publicado."
  },
  {
    id: "secrets-human-capital-2026",
    titulo: "The secrets they never taught you: Threshold returns to human capital and intergenerational mobility",
    autores: ["P. Gutiérrez Cubillos", "R. Jara Quintanilla"],
    anio: 2026,
    revista: "Finance Research Letters",
    detalle: "101, 110018",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1016/j.frl.2026.110018",
    idioma: "en",
    resumen: {
      en: "The paper develops a model of parental investment in children's human capital in which returns jump once spending reaches the cost of elite private schooling and the social networks that come with it. This threshold creates two distinct investment regimes; where both are feasible, the link between parents' and children's earnings is weak at lower parental incomes and stronger at higher ones. The model is consistent with Chilean evidence of an intergenerational earnings profile that is roughly flat across most of the parental distribution and rises steeply at the top. The authors rationalise the tuition threshold as a screening equilibrium and show that progressive taxation and public investment in human capital reduce persistence at the top and can limit selection into private schools.",
      es: "El trabajo desarrolla un modelo de inversión de los padres en el capital humano de sus hijos en el que los retornos saltan cuando el gasto alcanza el costo de la educación privada de élite y de las redes sociales asociadas a ella. Este umbral genera dos regímenes de inversión distintos; donde ambos son factibles, la relación entre los ingresos de padres e hijos es débil en los niveles bajos de ingreso parental y más fuerte en los altos. El modelo es consistente con la evidencia chilena de un perfil intergeneracional de ingresos que es aproximadamente plano en la mayor parte de la distribución de los padres y que sube abruptamente en la parte alta. Los autores explican el umbral de matrícula como un equilibrio de screening y muestran que la tributación progresiva y la inversión pública en capital humano reducen la persistencia en la parte alta y pueden limitar la selección hacia los colegios privados."
    },
    nota_sitio: "Resumen redactado para el sitio a partir del trabajo publicado."
  },
  {
    id: "sam-dina-2026",
    titulo: "SAM Beyond Distributional National Accounts",
    autores: ["D. Vásquez Díaz", "P. Gutiérrez Cubillos", "M. C. Delgado"],
    anio: 2026,
    revista: "Review of Income and Wealth",
    detalle: "72(3), e70076",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1111/roiw.70076",
    idioma: "en",
    resumen: {
      en: "The paper asks whether social accounting matrix (SAM) analysis still adds value once Distributional National Accounts (DINA) have reconciled survey incomes with macroeconomic totals. The authors build a distributional SAM for Chile that adopts the DINA income concept within a macro-consistent framework and splits the redistributive effect of a policy into a direct (mechanical) component and an indirect (spillover) component. A distinctive feature is that retained corporate earnings are modelled as an endogenous account, so undistributed profits circulate through the multiplier process instead of being imputed mechanically to households. In the Chilean application, spillovers are small on average but matter for the upper-middle deciles and for capital-income-related losses at the top, which makes the framework most useful for policies that operate through capital income.",
      es: "El trabajo se pregunta si el análisis con matrices de contabilidad social (MCS) sigue aportando una vez que las Cuentas Nacionales Distributivas (DINA) han conciliado los ingresos de las encuestas con los agregados macroeconómicos. Los autores construyen una MCS distributiva para Chile que adopta el concepto de ingreso de DINA dentro de un marco macroeconómicamente consistente y separa el efecto redistributivo de una política en un componente directo (mecánico) y otro indirecto (de derrame). Un rasgo distintivo es que las utilidades retenidas de las empresas se modelan como una cuenta endógena, de modo que las utilidades no distribuidas circulan por el proceso multiplicador en lugar de imputarse mecánicamente a los hogares. En la aplicación chilena, los efectos de derrame son pequeños en promedio, pero relevantes para los deciles medio-altos y para las pérdidas asociadas a ingresos del capital en la parte alta, por lo que el marco resulta especialmente útil para evaluar políticas que operan a través de los ingresos del capital."
    },
    nota_sitio: "Resumen redactado para el sitio a partir del trabajo publicado."
  },
  {
    id: "salc-iva-2025",
    titulo: "Spillover Adjusted Lorenz Curves and the erosion of progressive transfers policies: evidence from a Chilean VAT rebate",
    autores: ["D. Vásquez Díaz", "P. Gutiérrez Cubillos", "M. C. Delgado"],
    anio: 2026,
    revista: "Applied Economics",
    detalle: "58(51), 11479–11493",
    tipo: "articulo",
    lineas: ["impuestos", "desigualdad"],
    enlace: "https://doi.org/10.1080/00036846.2025.2567017",
    idioma: "en",
    resumen: {
      en: "We introduce a novel methodology, based on input–output techniques, to construct spillover-adjusted household redistribution matrices and Spillover-Adjusted Lorenz Curves (SALC) that capture both mechanical and spillover redistributive effects of economic policies. We apply this approach to evaluate the redistributive impact of a Value Added Tax (VAT) rebate policy – in form of a direct progressive transfer – targeted to the poorest 70% of Chilean households. Our results show that spillover effects reduce the mechanical redistributive gains of the VAT rebate by 17% for the poorest decile and by nearly 7% for the top decile. These effects become more pronounced at the top of the distribution as the policy design becomes more progressive. Ignoring spillover dynamics therefore risks overstating the redistributive potential of progressive fiscal policies.",
      es: "Introducimos una nueva metodología, basada en técnicas de insumo-producto, para construir matrices de redistribución de los hogares ajustadas por efectos indirectos y Curvas de Lorenz Ajustadas por Efectos Indirectos (SALC), que capturan tanto los efectos redistributivos mecánicos como los indirectos de las políticas económicas. Aplicamos este enfoque para evaluar el impacto redistributivo de una devolución del IVA, en forma de transferencia directa progresiva, focalizada en el 70% de hogares más pobres de Chile. Los resultados muestran que los efectos indirectos reducen las ganancias redistributivas mecánicas de la devolución en 17% para el decil más pobre y en casi 7% para el decil más rico. Estos efectos se intensifican en la parte alta de la distribución a medida que el diseño de la política se hace más progresivo. Ignorar estas dinámicas indirectas conlleva el riesgo de sobreestimar el potencial redistributivo de las políticas fiscales progresivas."
    }
  },
  {
    id: "kinky-response-2025",
    titulo: "Cutting at the Firm or Shareholder Level? The Cross-Effects of Dividend Taxation on the Corporate Tax Base",
    autores: ["J. Cortés Orihuela", "P. Gutiérrez Cubillos"],
    anio: 2026,
    revista: {
      es: "Documento de trabajo",
      en: "Working paper"
    },
    detalle: "",
    tipo: "documento",
    lineas: ["impuestos"],
    enlace: "https://jcortesorihuela.github.io/assets/Dividend_tax_draft.pdf",
    idioma: "en",
    resumen: {
      en: "Which is the more efficient way to relieve the double taxation of corporate profits: cutting the corporate tax or cutting the shareholder-level tax on dividends? The paper exploits Canada's 2006 dividend tax reform, which created a second kink at the same CAD 300,000 threshold where a corporate tax kink already existed, and uses a difference-in-bunching design based on administrative corporate tax returns of Canadian-controlled private corporations. Corporate taxable income responds strongly to the corporate net-of-tax rate (elasticity of about 0.91) and also to the dividend net-of-tax rate (about 0.35), so the dividend response is roughly 40% as large. Dividend tax cuts look fiscally attractive when firms do not shift income, but that advantage shrinks once income shifting towards capital gains or owner wages is taken into account.",
      es: "¿Cuál es la forma más eficiente de aliviar la doble tributación de las utilidades: bajar el impuesto corporativo o bajar el impuesto a los dividendos que pagan los accionistas? El trabajo aprovecha la reforma canadiense de 2006 al impuesto a los dividendos, que creó un segundo quiebre en el mismo umbral de 300.000 dólares canadienses donde ya existía un quiebre del impuesto corporativo, y usa un diseño de diferencias en aglomeración (difference-in-bunching) con declaraciones administrativas de sociedades privadas controladas por canadienses. La renta imponible corporativa responde fuertemente a la tasa neta del impuesto corporativo (elasticidad cercana a 0,91) y también a la tasa neta del impuesto a los dividendos (cerca de 0,35): la respuesta a los dividendos equivale a cerca de 40% de la corporativa. Las rebajas al impuesto a los dividendos resultan fiscalmente atractivas cuando las empresas no trasladan ingresos, pero esa ventaja se reduce al considerar el traslado de ingresos hacia ganancias de capital o remuneraciones de los dueños."
    },
    nota_sitio: "Resumen redactado para el sitio a partir del borrador de 2026."
  },
  {
    id: "housing-pensions-2025",
    titulo: "From housing gains to pension losses: Micro-macro integration to reveal wealth inequality dynamics in Chile",
    autores: ["B. Castro Nofal", "I. Flores", "P. Gutiérrez Cubillos"],
    anio: 2026,
    revista: "Journal of Public Economics",
    detalle: "259, 105665",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1016/j.jpubeco.2026.105665",
    idioma: "en",
    resumen: {
      en: "This paper examines wealth inequality dynamics in Chile from 2007 to 2021, focusing on two key macroeconomic events: the sharp rise in housing prices after the introduction of a real estate value-added tax in 2016 and the substantial liquidation of pension assets through early withdrawals during the pandemic. We introduce a methodological innovation that aims to improve the measurement of wealth inequality by integrating administrative pension fund records into household wealth surveys using machine learning techniques. Our results reveal extreme levels of wealth concentration, with the top 10% holding approximately two-thirds of national private wealth. However, inequality slightly declined over the period, particularly after 2016, as the outcome of two opposing forces: housing appreciation, which benefited middle-class households, and pension fund withdrawals, which disproportionately reduced wealth at the lower end of the distribution.",
      es: "Este trabajo examina la dinámica de la desigualdad de la riqueza en Chile entre 2007 y 2021, con foco en dos eventos macroeconómicos clave: el fuerte aumento del precio de las viviendas tras la introducción del IVA a la venta de inmuebles en 2016 y la masiva liquidación de ahorros previsionales mediante retiros anticipados durante la pandemia. Introducimos una innovación metodológica para mejorar la medición de la desigualdad de la riqueza: integrar registros administrativos de los fondos de pensiones a las encuestas de riqueza de los hogares mediante técnicas de aprendizaje automático. Los resultados revelan niveles extremos de concentración, con el 10% más rico en posesión de cerca de dos tercios de la riqueza privada nacional. Sin embargo, la desigualdad disminuyó levemente en el periodo, sobre todo después de 2016, como resultado de dos fuerzas opuestas: la valorización de las viviendas, que benefició a los hogares de clase media, y los retiros de fondos de pensiones, que redujeron desproporcionadamente la riqueza en la parte baja de la distribución."
    }
  },
  {
    id: "unicorns-ipo-2023",
    titulo: "Venture capitalists' financing rounds and IPO underpricing for (non)unicorns: a non-monotonic relation",
    autores: ["B. Lezana", "P. Gutiérrez Cubillos", "H. Contreras", "H. López"],
    anio: 2026,
    revista: "Applied Economics",
    detalle: {
      es: "1–18 (en línea)",
      en: "1–18 (online first)"
    },
    tipo: "articulo",
    lineas: ["otros"],
    enlace: "https://doi.org/10.1080/00036846.2026.2659950",
    idioma: "en",
    resumen: {
      en: "The paper studies how IPO underpricing relates to the number of private financing rounds that venture-backed firms raise before going public, and whether the relationship differs between unicorns and non-unicorns. The authors develop a Bayesian arbitrage model in which both the founder and the incumbent venture capitalists shape the decision to go public, and test its predictions with threshold regressions. For unicorns, underpricing increases with the number of rounds up to the fourth round, whereas for non-unicorns the relationship is negative; beyond the fourth round the relationship weakens for both groups, so the link is non-monotonic and depends on unicorn status.",
      es: "El trabajo estudia cómo se relaciona la subvaloración en la salida a bolsa (IPO underpricing) con el número de rondas de financiamiento privado que levantan las empresas respaldadas por capital de riesgo antes de abrirse a bolsa, y si esa relación difiere entre unicornios y no unicornios. Los autores desarrollan un modelo bayesiano de arbitraje en el que tanto el fundador como los inversionistas de capital de riesgo existentes inciden en la decisión de salir a bolsa, y contrastan sus predicciones con regresiones por umbrales. En los unicornios, la subvaloración aumenta con el número de rondas hasta la cuarta, mientras que en los no unicornios la relación es negativa; después de la cuarta ronda la relación se debilita en ambos grupos, por lo que el vínculo es no monotónico y depende de la condición de unicornio."
    },
    nota_sitio: "Resumen redactado para el sitio a partir del abstract publicado."
  },

  /* ------------------------------------------------------------ 2025 */
  {
    id: "carbon-tax-2025",
    titulo: "The carbon tax as an automatic stabilizer in a commodity-producing Small Open Economy",
    autores: ["C. Espinosa", "P. Gutiérrez Cubillos", "B. Castro Nofal"],
    anio: 2025,
    revista: "Economic Analysis and Policy",
    detalle: "85, 835–853",
    tipo: "articulo",
    lineas: ["impuestos"],
    enlace: "https://doi.org/10.1016/j.eap.2024.12.034",
    idioma: "en",
    resumen: {
      en: "In this paper, we evaluate the role of carbon taxes as automatic stabilizers in small open economies (SOEs) that specialize in the export of a single commodity, particularly those highly dependent on energy inputs for production. Specifically, we examine the carbon tax’s ability to reduce the volatility of the real exchange rate and energy prices. This analysis is conducted through the lens of a DSGE model that incorporates an externality affecting GDP, originating from the burning of fossil fuels for energy generation. We assume this externality drives climate change, and the government, aiming to internalize these damages, imposes a Pigouvian tax on the energy sector. Our model is calibrated for the Chilean economy, which is highly specialized in copper production. The results show that the tax: (i) reduces energy volatility by 14% and energy price volatility by 10%, and (ii) lowers the variance of the real exchange rate by 1.8%. These stabilizing effects are robust to different shock specifications and the choice of model used to represent household consumption.",
      es: "Evaluamos el rol de los impuestos al carbono como estabilizadores automáticos en economías pequeñas y abiertas que se especializan en exportar un solo commodity, en particular aquellas muy dependientes de insumos energéticos para producir. En concreto, examinamos la capacidad del impuesto al carbono para reducir la volatilidad del tipo de cambio real y de los precios de la energía. El análisis se realiza con un modelo DSGE que incorpora una externalidad sobre el PIB originada por la quema de combustibles fósiles para generar energía. Suponemos que esta externalidad provoca el cambio climático y que el gobierno, para internalizar esos daños, impone un impuesto pigouviano al sector energético. El modelo se calibra para la economía chilena, altamente especializada en la producción de cobre. Los resultados muestran que el impuesto (i) reduce la volatilidad de la energía en 14% y la de su precio en 10%, y (ii) disminuye la varianza del tipo de cambio real en 1,8%. Estos efectos estabilizadores son robustos a distintas especificaciones de los shocks y a la elección del modelo de consumo de los hogares."
    }
  },
  {
    id: "chotikapanich-pareto-2025",
    titulo: "Chotikapanich Meets Pareto",
    autores: ["J. Cortés Orihuela", "P. Gutiérrez Cubillos", "J. Duarte", "M. Montes Muñoz", "C. Valenzuela"],
    anio: 2025,
    revista: {
      es: "Documento de trabajo, SSRN",
      en: "SSRN Working Paper"
    },
    detalle: "",
    tipo: "documento",
    lineas: ["desigualdad"],
    enlace: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4607878",
    idioma: "en",
    resumen: {
      en: "We show that the Lorenz Curve proposed by Chotikapanich (1993) is generated by a limiting case of a Pareto distribution i.e., the log-uniform distribution. As a result, we derive and estimate a piecewise log-uniform-Pareto mixture Lorenz curve. Using country-level data, we show a negative relationship between the percentile where the Pareto distribution starts and the Gini coefficient.",
      es: "Mostramos que la curva de Lorenz propuesta por Chotikapanich (1993) se genera a partir de un caso límite de la distribución de Pareto: la distribución log-uniforme. A partir de ello, derivamos y estimamos una curva de Lorenz mixta, log-uniforme por tramos y Pareto en la cola. Con datos a nivel de países, mostramos una relación negativa entre el percentil donde comienza la distribución de Pareto y el coeficiente de Gini."
    }
  },
  {
    id: "tstsls-ige-2024",
    titulo: "The two-sample two-stage least squares method to estimate the intergenerational earnings elasticity",
    autores: ["J. Cortés Orihuela", "J. D. Díaz", "P. Gutiérrez Cubillos", "P. A. Troncoso"],
    anio: 2025,
    revista: "The Journal of Economic Inequality",
    detalle: "23(2), 549–570",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1007/s10888-024-09643-8",
    idioma: "en",
    resumen: {
      en: "We show that the inconsistency of the Two-Sample Two-Stage Least Squares (TSTSLS) Intergenerational Earnings Elasticity (IGE) estimator is a two-way prediction problem involving the replication of (i) the variance of unobserved parental earnings, and (ii) the endogeneity of unobserved parental earnings in the equation of children’s earnings. Concretely, we show that the TSTSLS estimator asymptotically recovers the OLS IGE when the first-stage R², i.e., the share of explained variance of parental earnings, equals the share of explained endogeneity of parental earnings in the child’s earnings equation. This condition leads to two notable outcomes with respect to previous findings in the literature: (i) perfect prediction of parental earnings is a specific instance of our condition, indicating that consistency can be attained even when parental earnings are predicted imperfectly and (ii) exogenous instruments alone are insufficient to guarantee asymptotic equivalence between TSTSLS and OLS IGE estimates. Furthermore, our condition suggests that strong first-stage instruments might amplify TSTSLS bias if they are also strongly endogenous in the child’s earnings equation. This last result provides a formal criterion for choosing first-stage predictors under the assumption that TSTSLS IGE estimates exhibit upward bias. Additionally, we theoretically study the biases of the two-sample stochastic multiple imputation and cell multiple imputation (MI) procedures, identifying conditions under which MI procedures outperform the traditional TSTSLS estimator. Finally, we validate our results through an empirical Monte Carlo exercise using administrative data from the Chilean formal private sector.",
      es: "Mostramos que la inconsistencia del estimador de mínimos cuadrados en dos etapas con dos muestras (TSTSLS) de la elasticidad intergeneracional del ingreso (IGE) es un problema de predicción en dos sentidos: replicar (i) la varianza del ingreso no observado de los padres y (ii) la endogeneidad de ese ingreso en la ecuación del ingreso de los hijos. En concreto, mostramos que el estimador TSTSLS recupera asintóticamente la IGE de MCO cuando el R² de la primera etapa, es decir, la proporción explicada de la varianza del ingreso de los padres, es igual a la proporción explicada de la endogeneidad del ingreso de los padres en la ecuación del ingreso del hijo. Esta condición lleva a dos resultados notables respecto de la literatura previa: (i) la predicción perfecta del ingreso de los padres es un caso particular de nuestra condición, por lo que se puede lograr consistencia incluso con una predicción imperfecta, y (ii) los instrumentos exógenos por sí solos no bastan para garantizar la equivalencia asintótica entre las estimaciones TSTSLS y MCO de la IGE. Además, nuestra condición sugiere que instrumentos fuertes en la primera etapa podrían amplificar el sesgo de TSTSLS si también son fuertemente endógenos en la ecuación del ingreso del hijo. Este último resultado entrega un criterio formal para elegir los predictores de la primera etapa bajo el supuesto de que las estimaciones TSTSLS de la IGE tienen sesgo al alza. También estudiamos teóricamente los sesgos de la imputación múltiple estocástica con dos muestras y de la imputación múltiple por celdas (MI), e identificamos condiciones bajo las cuales los procedimientos MI superan al estimador TSTSLS tradicional. Finalmente, validamos los resultados con un ejercicio de Monte Carlo empírico basado en datos administrativos del sector privado formal chileno."
    }
  },

  /* ------------------------------------------------------------ 2024 */
  {
    id: "stock-returns-2024",
    titulo: "Stock returns and tax progressivity",
    autores: ["B. Castro Nofal", "J. D. Díaz", "P. Gutiérrez Cubillos", "E. Hansen"],
    anio: 2024,
    revista: "Finance Research Letters",
    detalle: "69, 106175",
    tipo: "articulo",
    lineas: ["impuestos"],
    enlace: "https://doi.org/10.1016/j.frl.2024.106175",
    idioma: "en",
    resumen: {
      en: "We study the effects of tax progressivity on stock returns in the US. Using the Local Projection method and the novel progressivity tax data from 1969 to 2016 provided by Borella et al. (2023). We show that a tax progressivity shock reduces stock market returns and the risk premium in the first year after the shock. When we examine industry-level portfolio returns, we find negative effects on the consumer and manufacturing industries but no impact on the health and high-tech industries. Our empirical findings are robust to a battery of robustness tests and are consistent with the stock market anticipating a negative impact of tax progressivity on future GDP growth.",
      es: "Estudiamos los efectos de la progresividad tributaria sobre los retornos accionarios en Estados Unidos, con el método de proyecciones locales y los nuevos datos de progresividad tributaria de 1969 a 2016 de Borella et al. (2023). Mostramos que un shock de progresividad tributaria reduce los retornos del mercado accionario y la prima por riesgo durante el primer año. Al examinar los retornos de portafolios por industria, encontramos efectos negativos en las industrias de consumo y manufactura, pero ningún impacto en las de salud y alta tecnología. Los resultados son robustos a una batería de pruebas y son consistentes con un mercado accionario que anticipa un efecto negativo de la progresividad tributaria sobre el crecimiento futuro del PIB."
    }
  },
  {
    id: "progressivity-growth-2024",
    titulo: "On the robustness of the relationship between tax progressivity, growth, and inequality in the US",
    autores: ["B. Castro Nofal", "J. D. Díaz", "P. Gutiérrez Cubillos", "E. Hansen"],
    anio: 2024,
    revista: "Economics Letters",
    detalle: "241, 111807",
    tipo: "articulo",
    lineas: ["impuestos", "desigualdad"],
    enlace: "https://doi.org/10.1016/j.econlet.2024.111807",
    idioma: "en",
    resumen: {
      en: "We investigate the impact of a shock in tax progressivity on GDP growth and income inequality in the US between 1969 and 2016. Employing various robustness tests, including different imputation methods for the progressivity index, as well as utilizing Vector Autoregressive and Linear Projection models for estimating impulse response functions, we find that both GDP growth and inequality decline in response to more tax progressivity. Nevertheless, only the effect on inequality remains statistically significant across our battery of robustness exercises, while the negative effect on GDP growth is robustly significant only prior to the Great Recession in 2008.",
      es: "Investigamos el impacto de un shock de progresividad tributaria sobre el crecimiento del PIB y la desigualdad de ingresos en Estados Unidos entre 1969 y 2016. Mediante diversas pruebas de robustez, que incluyen distintos métodos de imputación del índice de progresividad y modelos de vectores autorregresivos y de proyección lineal para estimar funciones impulso-respuesta, encontramos que tanto el crecimiento del PIB como la desigualdad disminuyen ante una mayor progresividad tributaria. Sin embargo, solo el efecto sobre la desigualdad se mantiene estadísticamente significativo en toda la batería de ejercicios, mientras que el efecto negativo sobre el crecimiento es robustamente significativo solo antes de la Gran Recesión de 2008."
    }
  },
  {
    id: "upper-tail-2024",
    titulo: "Intergenerational earnings mobility in Chile: the tale of the upper tail",
    autores: ["J. Cortés Orihuela", "J. D. Díaz", "P. Gutiérrez Cubillos", "P. A. Troncoso", "G. Villarroel"],
    anio: 2024,
    revista: "Empirical Economics",
    detalle: "67(5), 2411–2447",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1007/s00181-024-02607-x",
    idioma: "en",
    resumen: {
      en: "This paper provides the first estimates of intergenerational earnings mobility in Chile using administrative data linking parents’ and children’s earnings from the formal private sector. We calculate mobility measures across the earnings distribution, revealing high mobility in the bottom 80% and 65% of the parents’ and children’s distribution, respectively. However, we observe significant persistence in the upper tail of the earnings distribution. Additionally, we identify notable gender heterogeneities in these mobility patterns. Specifically, the intergenerational mobility gender gap shows a nonlinear relationship with respect to parental earnings. Furthermore, we find that differences in mobility between the upper tail of the earnings distribution and the rest of the population are more pronounced for daughters than for sons. These findings suggest that the dynamics of gender-based mobility at the upper tail of the earnings distribution differ from those observed in the rest of the population.",
      es: "Este trabajo entrega las primeras estimaciones de movilidad intergeneracional del ingreso laboral en Chile con datos administrativos que vinculan los ingresos de padres e hijos del sector privado formal. Calculamos medidas de movilidad a lo largo de la distribución y encontramos alta movilidad en el 80% inferior de la distribución de los padres y en el 65% inferior de la de los hijos. Sin embargo, observamos una persistencia significativa en la cola superior. Además, identificamos diferencias de género notables en estos patrones: la brecha de género en movilidad intergeneracional tiene una relación no lineal con el ingreso de los padres, y las diferencias de movilidad entre la cola superior y el resto de la población son más marcadas para las hijas que para los hijos. Estos hallazgos sugieren que la dinámica de la movilidad por género en la cola superior difiere de la observada en el resto de la población."
    }
  },
  {
    id: "everythings-not-lost-2024",
    titulo: "Everything’s not lost: revisiting TSTSLS estimates of intergenerational mobility in developing countries",
    autores: ["J. Cortés Orihuela", "J. D. Díaz", "P. Gutiérrez Cubillos", "P. A. Troncoso"],
    anio: 2024,
    revista: "International Tax and Public Finance",
    detalle: "31(1), 66–94",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1007/s10797-023-09801-0",
    idioma: "en",
    resumen: {
      en: "This paper revisits the two-sample two-stage least squares (TSTSLS) method, commonly used to estimate intergenerational mobility measures without linked parent–child earnings data. First, we study the TSTSLS intergenerational earnings elasticity (IGE) by decomposing it into the IGE estimated via OLS with linked parent–child earnings data, a projection bias, and a variance bias. We propose a parsimonious procedure, the doubly corrected TSTSLS (DC-TSTSLS), to (i) eliminate the variance bias and (ii) reduce the prediction bias. Our method provides a lower bound for the IGE estimate via OLS with linked earnings data. Second, we formally study the rank-rank correlation estimated through TSTSLS by decomposing the estimator into the rank-rank correlation estimated through OLS with linked data and a projection bias. We deliver analytical conditions for when this estimate is a lower-bound of the OLS rank-rank correlation estimated using linked data. Finally, we use parent–child linked administrative data from a developing country to test our lower-bound method through an empirical Monte Carlo approach, confirming its validity. Our doubly corrected IGE and rank-rank TSTSLS estimators are informative lower bounds of their respective OLS intergenerational mobility estimates computed using linked data. Our results suggest that the following practices should be implemented when the TSTSLS method is used to estimate intergenerational mobility measures: (i) report the estimates of the rank-rank correlation computed through TSTSLS, and (ii) implement our lower-bound methodology when facing data constraints, (i.e., only a few controls are available to impute parental earnings).",
      es: "Este trabajo revisa el método de mínimos cuadrados en dos etapas con dos muestras (TSTSLS), usado comúnmente para estimar la movilidad intergeneracional cuando no hay datos que vinculen los ingresos de padres e hijos. Primero, descomponemos la elasticidad intergeneracional del ingreso (IGE) estimada por TSTSLS en la IGE estimada por MCO con datos vinculados, un sesgo de proyección y un sesgo de varianza. Proponemos un procedimiento parsimonioso, el TSTSLS doblemente corregido (DC-TSTSLS), para (i) eliminar el sesgo de varianza y (ii) reducir el sesgo de predicción. El método entrega una cota inferior para la IGE estimada por MCO con datos vinculados. Segundo, estudiamos formalmente la correlación rango-rango estimada por TSTSLS, descomponiéndola en la correlación rango-rango por MCO con datos vinculados y un sesgo de proyección, y entregamos condiciones analíticas bajo las cuales esa estimación es una cota inferior de la correlación por MCO con datos vinculados. Por último, usamos datos administrativos vinculados de padres e hijos de un país en desarrollo para poner a prueba el método mediante un Monte Carlo empírico, que confirma su validez. Nuestros estimadores TSTSLS doblemente corregidos de la IGE y de la correlación rango-rango son cotas inferiores informativas de las medidas por MCO con datos vinculados. Los resultados sugieren que, al usar TSTSLS para estimar movilidad intergeneracional, conviene (i) reportar la correlación rango-rango estimada por TSTSLS y (ii) aplicar nuestra metodología de cota inferior cuando hay restricciones de datos (es decir, cuando hay pocas variables para imputar el ingreso de los padres)."
    }
  },

  /* ------------------------------------------------------------ 2023 */
  {
    id: "decentralizing-2023",
    titulo: "Decentralizing the Chilean Miracle: regional intergenerational mobility in a developing country",
    autores: ["J. Cortés Orihuela", "J. D. Díaz", "P. Gutiérrez Cubillos", "A. Montecinos", "P. A. Troncoso", "G. Villarroel"],
    anio: 2023,
    revista: "Regional Studies",
    detalle: "57(5), 785–799",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1080/00343404.2022.2129048",
    idioma: "en",
    resumen: {
      en: "We estimate spatially disaggregated measures of intergenerational mobility in Chile through an administrative dataset linking children’s and their parents’ earnings from the formal private labour sector. We report remarkable heterogeneity as we find higher and lower upward mobility in mining and agricultural regions, respectively, corroborating previous findings by Connolly et al. in 2019 with the distinction that Chile is a unitary state, implying that factors other than institutional differences shape mobility.",
      es: "Estimamos medidas espacialmente desagregadas de movilidad intergeneracional en Chile a partir de una base administrativa que vincula los ingresos de hijos y padres en el sector privado formal. Encontramos una heterogeneidad notable: mayor movilidad ascendente en las regiones mineras y menor en las agrícolas, lo que corrobora hallazgos previos de Connolly et al. (2019), con la diferencia de que Chile es un Estado unitario, lo que implica que factores distintos de las diferencias institucionales determinan la movilidad."
    }
  },
  {
    id: "public-goods-2023",
    titulo: "Intergenerational earnings persistence and the provision of public goods: evidence from Chile’s constitutional process",
    autores: ["J. Cortés Orihuela", "J. D. Díaz", "P. Gutiérrez Cubillos", "P. A. Troncoso"],
    anio: 2023,
    revista: "The Journal of Economic Inequality",
    detalle: "21(1), 47–81",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1007/s10888-022-09555-5",
    idioma: "en",
    resumen: {
      en: "This paper studies the relationship between intergenerational economic persistence and preferences for the provision of public goods. Specifically, we develop a simple theoretical model in which a public good is financed through proportional taxation, and that predicts a lower provision of public goods given an increase in the intergenerational earnings elasticity (IGE), which is widely recognized as a measure of the degree of economic persistence from one generation to the next in society. We test this model empirically using the results of the 2020 Chilean national plebiscite, which asked about the replacement of the standing constitution by a new one that would potentially expand the role of the state in the provision of public goods. Our estimates suggest the existence of a positive association between the IGE and the share of the vote against a new constitution, even after controlling for median income and income inequality. These findings are consistent with our model and suggest that sectors of society that exhibit higher degrees of economic persistence also show greater reluctance towards redistributive policies that increase public goods provision.",
      es: "Este trabajo estudia la relación entre la persistencia económica intergeneracional y las preferencias por la provisión de bienes públicos. Desarrollamos un modelo teórico simple en el que un bien público se financia con un impuesto proporcional, y que predice una menor provisión de bienes públicos ante un aumento de la elasticidad intergeneracional del ingreso (IGE), ampliamente reconocida como medida de la persistencia económica de una generación a otra. Contrastamos el modelo con los resultados del plebiscito nacional chileno de 2020, que consultó por reemplazar la constitución vigente por una nueva que podría ampliar el rol del Estado en la provisión de bienes públicos. Nuestras estimaciones sugieren una asociación positiva entre la IGE y la proporción de votos en contra de una nueva constitución, incluso controlando por el ingreso mediano y la desigualdad de ingresos. Estos resultados son consistentes con el modelo y sugieren que los sectores con mayor persistencia económica muestran también mayor reticencia hacia políticas redistributivas que aumenten la provisión de bienes públicos."
    }
  },
  {
    id: "nonlinear-risks-2023",
    titulo: "Nonlinear risks: a unified framework",
    autores: ["P. Gutiérrez Cubillos", "R. Pastén"],
    anio: 2023,
    revista: "Theory and Decision",
    detalle: "95(1), 11–32",
    tipo: "articulo",
    lineas: ["otros"],
    enlace: "https://doi.org/10.1007/s11238-022-09912-w",
    idioma: "en",
    resumen: {
      en: "We study the conditions under which increasing risk raises the optimal control variable when the budget constraint is nonlinear. In contrast to the case when the budget constraint is linear, nonlinearities alter the risk attitudes of the economic agent; that is, the agent’s risk behavior is driven by the interaction between the shape of the utility function and the shape of the budget constraint. This paper complements the classical literature with linear payoff functions in two important ways. First, we derive necessary and sufficient conditions for unambiguous comparative statics of changes in risk when the budget constraint is nonlinear. Second, we highlight the critical role of the coefficients of technological improvement and cross-prudence in technology derived from the nonlinear budget constraint in a similar form to that in which the coefficient of relative risk aversion and the coefficient of relative prudence are derived from the utility function. We show several applications of this theory, including the worker’s decision to work in-person during a pandemic.",
      es: "Estudiamos las condiciones bajo las cuales un aumento del riesgo eleva la variable de control óptima cuando la restricción presupuestaria es no lineal. A diferencia del caso lineal, las no linealidades alteran las actitudes frente al riesgo del agente: su comportamiento depende de la interacción entre la forma de la función de utilidad y la de la restricción presupuestaria. Este trabajo complementa la literatura clásica con funciones de pago lineales de dos maneras. Primero, derivamos condiciones necesarias y suficientes para una estática comparativa inequívoca ante cambios en el riesgo con restricción presupuestaria no lineal. Segundo, destacamos el rol de los coeficientes de mejora tecnológica y de prudencia cruzada en la tecnología, derivados de la restricción presupuestaria no lineal de forma análoga a como se derivan de la función de utilidad los coeficientes de aversión relativa al riesgo y de prudencia relativa. Mostramos varias aplicaciones, entre ellas la decisión de un trabajador de trabajar presencialmente durante una pandemia."
    }
  },

  /* ------------------------------------------------------------ 2022 */
  {
    id: "dividend-tax-credits-2022",
    titulo: "Dividend tax credits and the elasticity of taxable income: evidence from small businesses",
    autores: ["P. Gutiérrez Cubillos"],
    anio: 2022,
    revista: {
      es: "Documento de trabajo ECINEQ",
      en: "ECINEQ Working Paper"
    },
    detalle: "2022-630",
    tipo: "documento",
    lineas: ["impuestos"],
    enlace: "https://www.ecineq.org/milano/WP/ECINEQ2022-630.pdf",
    idioma: "en",
    resumen: {
      en: "We assess firms’ taxable income response to a dividend tax credit increase when corporate and personal taxes are integrated. First, we theoretically show that, in an integrated tax system, welfare changes stemming from a rise in corporate taxes depend on two parameters: the elasticity of taxable income with respect to the corporate tax rate and with respect to the dividend tax credit. Second, to estimate both parameters, we propose an identification strategy that relies on the bunching methodology and the excess bunching difference before and after a tax reform that increased the dividend tax credit. Using Canadian administrative tax data and the presence of a kink in the corporate tax system, we estimate these elasticities and empirically show that the increase in the dividend tax credit reduced the deadweight loss associated with an increase in the corporate tax by more than 50%. Our results are robust to a battery of robustness checks, including nonparametric estimates of the counterfactual density in the bunching procedure.",
      es: "Evaluamos la respuesta de la renta imponible de las empresas a un aumento del crédito por impuesto a los dividendos cuando los impuestos corporativos y personales están integrados. Primero, mostramos teóricamente que, en un sistema integrado, los cambios de bienestar derivados de un alza del impuesto corporativo dependen de dos parámetros: la elasticidad de la renta imponible respecto de la tasa corporativa y respecto del crédito por dividendos. Segundo, para estimar ambos parámetros, proponemos una estrategia de identificación basada en la metodología de aglomeración (bunching) y en la diferencia del exceso de aglomeración antes y después de una reforma que aumentó el crédito por dividendos. Con datos tributarios administrativos de Canadá y la presencia de un quiebre en el sistema de impuesto corporativo, estimamos estas elasticidades y mostramos que el aumento del crédito por dividendos redujo en más de 50% la pérdida de eficiencia asociada a un alza del impuesto corporativo. Los resultados son robustos a una batería de pruebas, incluidas estimaciones no paramétricas de la densidad contrafactual en el procedimiento de bunching."
    }
  },
  {
    id: "covid-risks-2022",
    titulo: "The distribution of COVID‐19–related risks",
    autores: ["P. Baylis", "P.-L. Beauregard", "M. Connolly", "N. M. Fortin", "D. A. Green", "P. Gutiérrez Cubillos", "et al."],
    anio: 2022,
    revista: "Canadian Journal of Economics",
    detalle: "55(S1), 172–213",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1111/caje.12540",
    idioma: "en",
    resumen: {
      en: "We document two COVID-19–related risks, viral risk and employment risk, and their distributions across the Canadian population. The measurement of viral risk is based on the VSE COVID-19 Risk/Reward Assessment Tool, created to assist policy-makers in determining the impacts of pandemic-related economic shutdowns and re-openings. Women are more concentrated in high-viral-transmission-risk occupations, which is the source of their greater employment loss over the first part of the pandemic. They were also less likely to maintain contact with their former employers, reducing employment recovery rates. Low-educated workers face the same viral risk rates as high-educated workers but much higher employment losses. This is largely due to their lower likelihood of switching to working from home. For both women and the low-educated, existing inequities in their occupational distributions and living situations have resulted in them bearing a disproportionate amount of the risk emerging from the pandemic. Assortative matching in couples has tended to exacerbate risk inequities.",
      es: "Documentamos dos riesgos relacionados con el COVID-19, el riesgo viral y el riesgo laboral, y su distribución en la población canadiense. La medición del riesgo viral se basa en la herramienta VSE COVID-19 Risk/Reward Assessment Tool, creada para ayudar a las autoridades a evaluar los impactos de los cierres y reaperturas de la economía durante la pandemia. Las mujeres se concentran más en ocupaciones con alto riesgo de transmisión viral, lo que explica su mayor pérdida de empleo en la primera parte de la pandemia. También tuvieron menos probabilidad de mantener contacto con sus antiguos empleadores, lo que redujo sus tasas de recuperación del empleo. Los trabajadores con menos educación enfrentan el mismo riesgo viral que los de más educación, pero pérdidas de empleo mucho mayores, en gran parte porque tienen menos posibilidades de pasar al teletrabajo. Para las mujeres y para quienes tienen menos educación, las desigualdades previas en su distribución ocupacional y en sus condiciones de vida han hecho que carguen con una parte desproporcionada del riesgo surgido con la pandemia. El emparejamiento selectivo en las parejas ha tendido a agravar estas desigualdades."
    }
  },
  {
    id: "gini-undercoverage-2022",
    titulo: "Gini and undercoverage at the upper tail: a simple approximation",
    autores: ["P. Gutiérrez Cubillos"],
    anio: 2022,
    revista: "International Tax and Public Finance",
    detalle: "29(2), 443–471",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1007/s10797-021-09671-4",
    idioma: "en",
    resumen: {
      en: "This paper investigates the impact of top-distribution undercoverage on the Gini coefficient. First, we show that failing to correct for underreporting and nonresponse at the top does not necessarily result in an underestimated Gini coefficient. Then, we establish analytical conditions under which the Gini coefficient of the uncorrected distribution is higher than the Gini coefficient of the true distribution, i.e. the distribution that incorporates underreporting and/or nonresponse. In addition, we propose a Gini approximation based on the Atkinson approximation G = G<sub>1−p</sub> · (1 − S<sub>p</sub>) + S<sub>p</sub> to correct for underreporting at the top. Under plausible assumptions, the approximation proposed is very close to the real Gini coefficient. We also show that before correcting for underreporting we need to first address the issue of nonresponse as otherwise the approximation may be strongly upper biased. Finally, this work proposes a procedure to estimate the fraction of nonrespondents at the very top under the assumption that underreported incomes belong to individuals with incomes higher than those reported in a household survey. To evaluate the proposed methodologies, this paper uses Chile and Canada as examples, where we include undistributed business profits—an underreported source of income—to measure income inequality.",
      es: "Este trabajo investiga el impacto de la subcobertura en la parte alta de la distribución sobre el coeficiente de Gini. Primero, mostramos que no corregir la subdeclaración y la no respuesta en la parte alta no necesariamente lleva a subestimar el Gini. Luego, establecemos condiciones analíticas bajo las cuales el Gini de la distribución sin corregir es mayor que el de la distribución verdadera, es decir, la que incorpora la subdeclaración y/o la no respuesta. Además, proponemos una aproximación del Gini basada en la aproximación de Atkinson, G = G<sub>1−p</sub> · (1 − S<sub>p</sub>) + S<sub>p</sub>, para corregir la subdeclaración en la parte alta. Bajo supuestos plausibles, la aproximación propuesta es muy cercana al verdadero coeficiente de Gini. También mostramos que antes de corregir la subdeclaración hay que abordar la no respuesta, ya que de lo contrario la aproximación puede tener un fuerte sesgo al alza. Por último, proponemos un procedimiento para estimar la fracción de no respondentes en la cima de la distribución, bajo el supuesto de que los ingresos subdeclarados pertenecen a personas con ingresos superiores a los reportados en una encuesta de hogares. Para evaluar las metodologías usamos como ejemplos a Chile y Canadá, donde incluimos las utilidades no distribuidas de las empresas, una fuente de ingreso subdeclarada, en la medición de la desigualdad."
    }
  },
  {
    id: "climate-uncertainty-2022",
    titulo: "Climate change in times of economic uncertainty: A perverse tragedy of the commons?",
    autores: ["R. E. López", "R. Pastén", "P. Gutiérrez Cubillos"],
    anio: 2022,
    revista: "Economic Analysis and Policy",
    detalle: "75, 209–225",
    tipo: "articulo",
    lineas: ["otros"],
    enlace: "https://doi.org/10.1016/j.eap.2022.05.005",
    idioma: "en",
    resumen: {
      en: "We explore the effect of raising economic uncertainty on local and global carbon emissions. Most economic models under uncertainty focus on the effect of risk on the supply of a control variable (e.g., emissions). Here we explore the effect of risk on both the supply and demand of local and global carbon emissions and, therefore, on their equilibrium shadow price. We show that in addition to the consumers’ level of risk aversion and prudence coefficient, an additional parameter not included in standard models, the elasticity of substitution between pollution and conventional inputs, plays a key role as a determinant of local and global emissions. An important implication of the analysis is that, under various specifications widely used for preferences and production technologies, a damning vicious cycle between increasing economic uncertainty and global pollution emissions is likely to occur.",
      es: "Exploramos el efecto de un aumento de la incertidumbre económica sobre las emisiones de carbono locales y globales. La mayoría de los modelos económicos bajo incertidumbre se centran en el efecto del riesgo sobre la oferta de una variable de control (por ejemplo, las emisiones). Aquí estudiamos el efecto del riesgo tanto sobre la oferta como sobre la demanda de emisiones locales y globales y, por lo tanto, sobre su precio sombra de equilibrio. Mostramos que, además del grado de aversión al riesgo y del coeficiente de prudencia de los consumidores, un parámetro ausente en los modelos estándar, la elasticidad de sustitución entre contaminación e insumos convencionales, es un determinante clave de las emisiones locales y globales. Una implicancia importante es que, bajo varias especificaciones ampliamente usadas de preferencias y tecnologías de producción, es probable que se produzca un círculo vicioso entre el aumento de la incertidumbre económica y las emisiones globales."
    }
  },

  /* ------------------------------------------------------------ 2021 */
  {
    id: "basic-income-2021",
    titulo: "Basic income: Characteristics related to presence in and absence from the tax system",
    autores: ["D. A. Green", "P. Gutiérrez Cubillos", "K. Milligan", "E. Snowberg"],
    anio: 2021,
    revista: {
      es: "Estudio encargado por el Expert Panel on Basic Income, Columbia Británica",
      en: "Research paper commissioned by the Expert Panel on Basic Income, British Columbia"
    },
    detalle: "",
    tipo: "documento",
    lineas: ["impuestos"],
    enlace: "https://economics.ubc.ca/wp-content/uploads/sites/38/2021/03/Basic-Income-Characteristics-Related-to-Presence-in-and-Absence-From-the-Tax-System_DGreen_PGutierrez_KMilligan_ESnowberg-0021.pdf",
    idioma: "en",
    resumen: {
      en: "One claim advanced for a Basic Income is that it can be administered through the tax system, making it more transparent, easier to access, and less costly to administer than other transfer approaches. Of course, these advantages are lessened to the extent that people do not file taxes. In this paper, we use data from a combination of linked Census, tax and death records, data on opioid overdoses, data from BC’s IA system, and data from a survey of residents of Single Room Occupancy hotels in Vancouver to paint a picture of the extent and nature of “falling through the cracks” in the tax and transfer system. We find that between 3 and 6.6% of the Canadian population are not known to the tax system at all. Another group of people are in the tax system records but did not file in a given year. Adding these two groups together, we find that between 11% and 15% of the population are either not in the tax system at all or do not file taxes in a year. The group who are in the tax records but did not file a T1 in a year are disproportionately non-earners from low income households. Not filing taxes shows considerable persistence across years. Thus, the problems associated with not filing taxes could end up focused on a small core of continual non-filers. The people not in the tax records or Census files at all are very disproportionately likely to have died from a death of despair (suicide, drugs or alcohol related) and to have died in low income neighbourhoods and neighbourhoods with a higher proportion of people who have moved in the previous year. This suggests that this is a vulnerable population. Given that they are missing from both tax related and survey attempts by the government to contact them, they would likely be a particularly difficult group to reach with tax-based social benefits.",
      es: "Uno de los argumentos a favor de un ingreso básico es que puede administrarse a través del sistema tributario, lo que lo haría más transparente, más fácil de acceder y menos costoso de administrar que otras transferencias. Estas ventajas, sin embargo, se reducen en la medida en que las personas no declaran impuestos. En este trabajo combinamos registros vinculados del Censo, tributarios y de defunciones, datos sobre sobredosis de opioides, datos del sistema de asistencia social de Columbia Británica y una encuesta a residentes de hoteles de habitaciones individuales en Vancouver para describir la magnitud y la naturaleza de quienes quedan fuera del sistema de impuestos y transferencias. Encontramos que entre 3% y 6,6% de la población canadiense no figura en absoluto en el sistema tributario. Otro grupo figura en los registros pero no declaró en un año determinado. Sumando ambos grupos, entre 11% y 15% de la población no está en el sistema tributario o no declara impuestos en un año dado. Quienes figuran en los registros pero no presentaron declaración en un año son, en proporción, mayoritariamente personas sin ingresos laborales de hogares de bajos ingresos, y no declarar muestra una persistencia considerable en el tiempo. Así, los problemas asociados podrían concentrarse en un núcleo pequeño de no declarantes permanentes. Quienes no aparecen ni en los registros tributarios ni en el Censo tienen una probabilidad desproporcionadamente alta de haber muerto por las llamadas «muertes por desesperación» (suicidio, drogas o alcohol) y de haber fallecido en barrios de bajos ingresos y con más residentes recién llegados. Esto sugiere que se trata de una población vulnerable. Como tampoco los alcanzan los registros tributarios ni las encuestas del gobierno, probablemente serían un grupo especialmente difícil de alcanzar con beneficios sociales basados en el sistema tributario."
    }
  },
  {
    id: "exponential-pareto-2021",
    titulo: "The exponential Pareto model with hidden income processes: Evidence from Chile",
    autores: ["J. D. Díaz", "P. Gutiérrez Cubillos", "P. Tapia Griñen"],
    anio: 2021,
    revista: "Physica A: Statistical Mechanics and its Applications",
    detalle: "561, 125196",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1016/j.physa.2020.125196",
    idioma: "en",
    resumen: {
      en: "Building on the two-class income model (Banerjee and Yakovenko, 2010), this paper proposes a new methodology to estimate the income distribution that accounts for hidden sources of income, such as retained earnings. We promote and illustrate this methodology with a case study of the Chilean economy. Our results reveal that after including the hidden sources of income, economic inequality in Chile has remained relatively constant over the last 15 years.",
      es: "A partir del modelo de ingresos de dos clases (Banerjee y Yakovenko, 2010), este trabajo propone una nueva metodología para estimar la distribución del ingreso que considera fuentes de ingreso ocultas, como las utilidades retenidas. Ilustramos la metodología con un estudio de caso de la economía chilena. Los resultados muestran que, al incluir las fuentes de ingreso ocultas, la desigualdad económica en Chile se ha mantenido relativamente constante durante los últimos 15 años."
    }
  },
  {
    id: "ambiguity-entrepreneurship-2021",
    titulo: "The Effects of Ambiguity on Entrepreneurship",
    autores: ["C. Bonilla", "P. Gutiérrez Cubillos"],
    anio: 2021,
    revista: "Journal of Economics & Management Strategy",
    detalle: "30(1), 63–80",
    tipo: "articulo",
    lineas: ["otros"],
    enlace: "https://doi.org/10.1111/jems.12402",
    idioma: "en",
    resumen: {
      en: "We incorporate ambiguity (Knightian uncertainty) into a classic model of entrepreneurship to analyze, among other things, its effects on the optimal level of business startups, the relation between total assets and the size of the entrepreneurial investment, the effects of increasing ambiguity on developing new ventures, and the decision to self-select into entrepreneurship for an indifferent decision maker. We first show that, under the monotone-likelihood ratio property, the introduction of ambiguity negatively affects the optimal entrepreneurial investment, something that is consistent with most experimental evidence about entrepreneurial choice under ambiguity. Then, we show that the classical explanations for the positive correlation between total assets and business startups based on decreasing absolute risk aversion preferences and prudent behavior can be challenged when ambiguity is incorporated into the analysis, and we provide the conditions that guarantee that the traditional comparative static result under risk is replicated under ambiguity. We also show that increases in ambiguity aversion reduce entrepreneurial activities. Finally, we discuss our results under alternative ways of modeling ambiguity.",
      es: "Incorporamos la ambigüedad (incertidumbre knightiana) en un modelo clásico de emprendimiento para analizar, entre otras cosas, sus efectos sobre el nivel óptimo de creación de empresas, la relación entre los activos totales y el tamaño de la inversión emprendedora, los efectos de una mayor ambigüedad sobre el desarrollo de nuevos emprendimientos y la decisión de autoseleccionarse en el emprendimiento de un tomador de decisiones indiferente. Primero mostramos que, bajo la propiedad de razón de verosimilitud monótona, la ambigüedad afecta negativamente la inversión emprendedora óptima, lo que es consistente con la mayor parte de la evidencia experimental sobre la elección de emprender bajo ambigüedad. Luego mostramos que las explicaciones clásicas de la correlación positiva entre activos totales y creación de empresas, basadas en preferencias con aversión absoluta al riesgo decreciente y en comportamiento prudente, pueden cuestionarse al incorporar la ambigüedad, y entregamos condiciones que garantizan que el resultado de estática comparativa tradicional bajo riesgo se replique bajo ambigüedad. También mostramos que una mayor aversión a la ambigüedad reduce la actividad emprendedora. Por último, discutimos los resultados bajo formas alternativas de modelar la ambigüedad."
    }
  },

  /* ------------------------------------------------------------ 2020 */
  {
    id: "tax-paradox-2020",
    titulo: "The Tax Paradox and Weak Tax Neutrality",
    autores: ["R. E. López", "P. Gutiérrez Cubillos", "E. Figueroa"],
    anio: 2020,
    revista: "Southern Economic Journal",
    detalle: "86(3), 1150–1169",
    tipo: "articulo",
    lineas: ["impuestos"],
    enlace: "https://doi.org/10.1002/soej.12398",
    idioma: "en",
    resumen: {
      en: "We introduce the concept of weak tax neutrality that establishes that the relationship between the tax rate and the user cost of capital may be non-monotonic. We show that most existing corporate tax systems allow for weak neutrality. That is, given the tax allowances permitted by these systems, it is possible that neutrality may arise for at least one positive corporate tax rate. Moreover, we show the practical relevance of weak neutrality in realistic situations where there are several asset types and heterogeneous levels of firms' debt ratios.",
      es: "Introducimos el concepto de neutralidad tributaria débil, según el cual la relación entre la tasa de impuesto y el costo de uso del capital puede ser no monotónica. Mostramos que la mayoría de los sistemas de impuesto corporativo existentes admiten neutralidad débil: dadas las franquicias tributarias que permiten, la neutralidad puede darse para al menos una tasa corporativa positiva. Además, mostramos la relevancia práctica de la neutralidad débil en situaciones realistas con varios tipos de activos y niveles heterogéneos de endeudamiento de las empresas."
    }
  },
  {
    id: "estado-desigualdad-2020",
    titulo: "Estado de la desigualdad en Chile: influencia efectiva de los ingresos de los súper ricos en la estimación",
    autores: ["C. Prieto Sandoval", "P. Gutiérrez Cubillos"],
    anio: 2020,
    revista: {
      es: "Tesis de Magíster en Políticas Públicas, Universidad de Chile",
      en: "Master’s thesis in Public Policy, Universidad de Chile"
    },
    detalle: "",
    tipo: "tesis",
    lineas: ["desigualdad"],
    enlace: "https://repositorio.uchile.cl/handle/2250/182147",
    idioma: "es",
    resumen: {
      es: "El objetivo del presente estudio es cuantificar la participación de los ingresos de los ricos y súper ricos (1%, 0,1% y 0,01% más ricos) en Chile, para el periodo 2011-2018, de manera de poder compararla con las mediciones disponibles para otros países. El estudio muestra además una dimensión de la desigualdad y la concentración de la riqueza nacional, que va más allá de las estimaciones convencionales de ingreso y los cálculos del coeficiente GINI (que en Chile utiliza datos de la encuesta CASEN), para lo cual se realizan ajustes que consideran datos del SII, utilidades retenidas, ganancias de capital, todos elementos que permiten mayor precisión en la cuantificación de los ingresos de los estratos más ricos de la población. Estas mediciones extienden el trabajo y las estimaciones del paper “La parte del León” que realizó el mismo estudio para los años 2005-2010 (López, Figueroa & Gutiérrez, 2013).",
      en: "This study quantifies the income share of the rich and super-rich (the top 1%, 0.1% and 0.01%) in Chile for 2011–2018, so that it can be compared with measurements available for other countries. It also presents a dimension of inequality and of the concentration of national wealth that goes beyond conventional income estimates and Gini coefficient calculations (which in Chile rely on the CASEN survey), by making adjustments that use tax authority (SII) data, retained earnings and capital gains, all of which allow a more precise measurement of the incomes of the richest strata. These measurements extend the work and estimates of “La parte del león”, which carried out the same study for 2005–2010 (López, Figueroa & Gutiérrez, 2013)."
    }
  },

  /* ------------------------------------------------------------ 2019 */
  {
    id: "ses-outcomes-2019",
    titulo: "The persistent effect of socioeconomic status on education and labor market outcomes: Evidence from Chile's administrative records",
    autores: ["J. A. Correa", "P. Gutiérrez Cubillos", "M. Lorca", "R. Morales", "F. Parro"],
    anio: 2019,
    revista: "Applied Economic Analysis",
    detalle: "27(79), 62–90",
    tipo: "articulo",
    lineas: ["movilidad"],
    enlace: "https://doi.org/10.1108/AEA-06-2019-0007",
    idioma: "en",
    resumen: {
      en: "This paper aims to study the effect of family socioeconomic status (SES) on academic and labor market outcomes. The authors used a rich data set of administrative records for test scores, individual background and adult earnings of a cohort of agents, covering a period spanning the agents' upper-secondary education and their early years in the labor market. The authors find that students with the highest SES obtained a 1.5 standard deviations higher score in the college admission test than students who had the same academic outcomes in the eighth grade test but belong to the lowest SES. Similarly, among students that obtained the same scores in the college admission test, those with the highest SES earned monthly wages 0.7 standard deviations higher than those with the lowest SES. The findings highlight that family socioeconomic background continues to influence outcomes during individuals’ upper secondary education and early years in the labor market.",
      es: "Este trabajo estudia el efecto del nivel socioeconómico (NSE) familiar sobre los resultados académicos y laborales. Los autores usan una rica base de registros administrativos con puntajes de pruebas, antecedentes individuales e ingresos en la adultez de una cohorte, que abarca desde la educación media hasta los primeros años en el mercado laboral. Encuentran que los estudiantes de mayor NSE obtuvieron en la prueba de admisión universitaria un puntaje 1,5 desviaciones estándar más alto que estudiantes con los mismos resultados en la prueba de octavo básico pero del NSE más bajo. De forma similar, entre estudiantes con el mismo puntaje en la prueba de admisión, los de mayor NSE ganaron salarios mensuales 0,7 desviaciones estándar más altos que los de menor NSE. Los resultados muestran que el origen socioeconómico familiar sigue influyendo durante la educación media y los primeros años en el mercado laboral."
    }
  },

  /* ------------------------------------------------------------ 2016 */
  {
    id: "accrued-capital-gains-2016",
    titulo: "Fundamental accrued capital gains and the measurement of top incomes: an application to Chile",
    autores: ["R. E. López", "E. Figueroa", "P. Gutiérrez Cubillos"],
    anio: 2016,
    revista: "The Journal of Economic Inequality",
    detalle: "14(4), 379–394",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1007/s10888-016-9337-3",
    idioma: "en",
    resumen: {
      en: "Most previous studies of income inequality have either ignored capital gains or have used taxable realized capital gains to estimate top incomes. Neither of these approaches is fully satisfactory. We apply for the first time a new methodology that allows us to account for fundamental accrued capital gains as part of the top incomes in a theoretically consistent manner. We estimate the shares of the super-rich in Chile showing that accrued capital gains have a large impact on these estimates. Also, the top income shares estimated using fundamental capital gains appear to exhibit a more stable and presumably more plausible time profile than estimates based on capital gains derived from asset market variations.",
      es: "La mayoría de los estudios previos sobre desigualdad de ingresos han ignorado las ganancias de capital o han usado las ganancias de capital realizadas y tributables para estimar los ingresos altos. Ninguno de estos enfoques es del todo satisfactorio. Aplicamos por primera vez una nueva metodología que permite contabilizar las ganancias de capital devengadas fundamentales como parte de los ingresos altos de manera teóricamente consistente. Estimamos la participación de los súper ricos en Chile y mostramos que las ganancias de capital devengadas tienen un gran impacto en estas estimaciones. Además, las participaciones de los ingresos altos estimadas con ganancias de capital fundamentales muestran una evolución en el tiempo más estable y presumiblemente más plausible que las basadas en ganancias de capital derivadas de las variaciones del mercado de activos."
    }
  },

  /* ------------------------------------------------------------ 2015 */
  {
    id: "top-income-profits-2015",
    titulo: "Top income measurement and undistributed profits",
    autores: ["P. Gutiérrez Cubillos", "R. E. López", "E. Figueroa"],
    anio: 2015,
    revista: "Economics Letters",
    detalle: "134, 138–140",
    tipo: "articulo",
    lineas: ["desigualdad"],
    enlace: "https://doi.org/10.1016/j.econlet.2015.07.013",
    idioma: "en",
    resumen: {
      en: "We develop a method that allows transforming retained business profits in a particular year into business-accrued capital gains of the same year. These capital gains thus estimated can be simply added to other sources of personal income of top earners to obtain a consistent measure of their total income.",
      es: "Desarrollamos un método que permite transformar las utilidades retenidas de las empresas en un año determinado en ganancias de capital devengadas de ese mismo año. Las ganancias de capital así estimadas pueden sumarse a las demás fuentes de ingreso personal de quienes tienen los ingresos más altos para obtener una medida consistente de su ingreso total."
    }
  },

  /* ------------------------------------------------------------ 2014 */
  {
    id: "local-neutrality-2015",
    titulo: "Local Neutrality of Corporate Tax Systems",
    autores: ["P. Gutiérrez Cubillos", "R. E. López", "E. Figueroa"],
    anio: 2014,
    revista: {
      es: "Serie Documentos de Trabajo, Departamento de Economía, Universidad de Chile",
      en: "Working Paper Series, Department of Economics, Universidad de Chile"
    },
    detalle: {
      es: "n.º 394",
      en: "No. 394"
    },
    tipo: "documento",
    lineas: ["impuestos"],
    enlace: "https://ideas.repec.org/p/udc/wpaper/wp394.html",
    idioma: "en",
    resumen: {
      en: "This paper shows one important result, namely, that corporate tax systems that allow at least for two sources of investment tax deductions (e.g., accelerated arbitrary investment depreciation and deductibility of part of interest payments on the firm’s debt) can be, under certain plausible conditions, locally neutral. That is, they allow for the existence of at least one positive corporate tax rate that renders the user cost of capital equal to the undistorted (without taxes) level of this cost.",
      es: "Este trabajo muestra un resultado importante: los sistemas de impuesto corporativo que permiten al menos dos fuentes de deducciones a la inversión (por ejemplo, depreciación acelerada y deducción de parte de los intereses de la deuda de la empresa) pueden ser, bajo ciertas condiciones plausibles, localmente neutrales. Es decir, existe al menos una tasa corporativa positiva para la cual el costo de uso del capital es igual a su nivel sin distorsión (sin impuestos)."
    }
  },
  {
    id: "fiscal-rule-consumption-2014",
    titulo: "Effects of fiscal policy on private consumption: evidence from structural-balance fiscal rule deviations",
    autores: ["J. A. Correa", "C. Ferrada", "P. Gutiérrez Cubillos", "F. Parro"],
    anio: 2014,
    revista: "Applied Economics Letters",
    detalle: "21(11), 776–781",
    tipo: "articulo",
    lineas: ["impuestos"],
    enlace: "https://doi.org/10.1080/13504851.2014.889796",
    idioma: "en",
    resumen: {
      en: "We use a new narrative measure of fiscal shocks to study how private consumption reacts to government spending increases. Our fiscal shocks arise from three announcements of expansionary fiscal rule deviations in a small and open economy where fiscal policy follows a structural-balance fiscal rule. All those deviations were announced to be mainly on the spending side. We find a negative response of private consumption in the face of those announcements. Our findings are consistent with the existence of consumers expecting some irreversibility in government spending increases and, as a consequence, a rise in future taxes to make the newly announced fiscal spending path consistent with the intertemporal government budget constraint.",
      es: "Usamos una nueva medida narrativa de shocks fiscales para estudiar cómo reacciona el consumo privado ante aumentos del gasto público. Los shocks provienen de tres anuncios de desviaciones expansivas de la regla fiscal en una economía pequeña y abierta cuya política fiscal sigue una regla de balance estructural. Todas esas desviaciones se anunciaron principalmente por el lado del gasto. Encontramos una respuesta negativa del consumo privado frente a esos anuncios. Los resultados son consistentes con consumidores que esperan cierta irreversibilidad en los aumentos del gasto público y, en consecuencia, un alza de impuestos futuros que haga compatible la nueva trayectoria de gasto con la restricción presupuestaria intertemporal del gobierno."
    }
  },
  {
    id: "impuesto-parcialmente-neutral-2014",
    titulo: "Impuesto corporativo parcialmente neutral para la economía chilena: teoría y aplicaciones empíricas",
    autores: ["P. Gutiérrez Cubillos"],
    anio: 2014,
    revista: {
      es: "Tesis de Magíster en Economía, Universidad de Chile",
      en: "Master’s thesis in Economics, Universidad de Chile"
    },
    detalle: "",
    tipo: "tesis",
    lineas: ["impuestos"],
    enlace: "https://repositorio.uchile.cl/handle/2250/117428",
    idioma: "es",
    resumen: {
      es: "Este trabajo analiza desde un punto de vista teórico el efecto que tiene la implementación de un impuesto corporativo que no es neutral desde un punto de vista asignativo. Concluyendo que esta puede ser positiva o negativa para la inversión, dependiendo de la magnitud de los descuentos que se le pueden realizar a la base tributaria y del nivel del impuesto corporativo. El resultado anterior se generaliza para el caso en el cual la política de endeudamiento es variable. Empíricamente se valida el resultado anterior para Chile, esto ocupando datos de la ENIA entre los años 1995 y 2009 inclusive y se muestra que actualmente hay sobre acumulación de capital físico que está alrededor del 4%, y que representa una pérdida del bienestar de un 0,5% en el periodo analizado. Si adicionalmente se considera el retorno al capital humano como costo de oportunidad de la inversión en capital físico, se llega a una pérdida de un 20% acumulada del PIB. Finalmente se concluye que un aumento al 25% del impuesto corporativo, sumado a una depreciación inmediata y continuando con el descuento del pago de intereses agrava el problema de la sobre-inversión en capital físico.",
      en: "This thesis analyzes, from a theoretical standpoint, the effect of a corporate tax that is not neutral from an allocative point of view. It concludes that the effect on investment can be positive or negative, depending on the size of the deductions allowed from the tax base and on the level of the corporate tax rate. The result is then generalized to the case in which debt policy is variable. It is validated empirically for Chile with ENIA data from 1995 to 2009, showing an over-accumulation of physical capital of around 4%, which represents a welfare loss of 0.5% over the period analyzed. If the return to human capital is also considered as an opportunity cost of investing in physical capital, the cumulative loss reaches 20% of GDP. Finally, it concludes that raising the corporate tax to 25%, together with immediate depreciation and continued deductibility of interest payments, worsens the problem of over-investment in physical capital."
    }
  },

  /* ------------------------------------------------------------ 2013 */
  {
    id: "parte-del-leon-2013",
    titulo: "La ‘parte del león’: Nuevas estimaciones de la participación de los súper ricos en el ingreso de Chile",
    autores: ["R. E. López", "E. Figueroa", "P. Gutiérrez Cubillos"],
    anio: 2013,
    revista: {
      es: "Serie Documentos de Trabajo, Departamento de Economía, Universidad de Chile",
      en: "Working Paper Series, Department of Economics, Universidad de Chile"
    },
    detalle: {
      es: "n.º 379",
      en: "No. 379"
    },
    tipo: "documento",
    lineas: ["desigualdad"],
    enlace: "https://repositorio.uchile.cl/handle/2250/143685",
    idioma: "es",
    resumen: {
      es: "El objetivo del presente estudio es cuantificar la participación de los súper ricos (1%, 0,1% y 0,01% más ricos) de Chile en el ingreso total, de forma de poder compararla con las mediciones disponibles para otros países. Esto aporta una nueva dimensión de la concentración del ingreso nacional que va más allá de las estimaciones convencionales basadas en quintiles o deciles de ingreso y el coeficiente GINI que en Chile utilizan los datos de la CASEN. Adicionalmente, se estima aquí un nuevo coeficiente de Gini corregido, el que, a diferencia de otras estimaciones, incorpora los estratos más ricos de la población. Estas mediciones se hacen para cada año en el periodo 2006-2010.",
      en: "This study quantifies the share of total income received by Chile’s super-rich (the top 1%, 0.1% and 0.01%) so that it can be compared with measurements available for other countries. This adds a new dimension of national income concentration that goes beyond conventional estimates based on income quintiles or deciles and on the Gini coefficient, which in Chile rely on CASEN data. It also estimates a new corrected Gini coefficient that, unlike other estimates, incorporates the richest strata of the population. The measurements are made for each year from 2006 to 2010."
    }
  }
];
