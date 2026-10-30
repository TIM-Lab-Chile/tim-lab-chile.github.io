/* =====================================================================
   NOTICIAS Y ACTIVIDADES
   ---------------------------------------------------------------------
   Seminarios, conferencias, prensa y otros hitos del TIM Lab. Para
   agregar una noticia, copia un bloque completo y pégalo al inicio.
   El sitio las ordena solo por fecha (de más nueva a más antigua).

   - id:        identificador único, sin espacios ni tildes. Permite
                enlazar directo a la noticia: noticias.html#id
   - fecha:     "AAAA-MM-DD"
   - tipo:      "seminario", "conferencia", "prensa" u "otro"
   - lineas:    líneas de investigación relacionadas (opcional).
   - imagen:    ruta a una foto horizontal en assets/img/noticias/
                (opcional; deja "" si no hay).
   - pie:       pie de foto { es, en } (opcional).
   - titulo, resumen: { es, en }
   - cuerpo:    { es: [párrafos], en: [párrafos] }
   - enlaces:   lista de { texto: { es, en }, url } (opcional).
   ===================================================================== */
window.TIM = window.TIM || {};

TIM.noticias = [
  {
    id: "seminario-dcs-2026",
    fecha: "2026-08-14",
    tipo: "seminario",
    lineas: ["impuestos"],
    imagen: "assets/img/noticias/seminario-dcs-2026.jpg",
    pie: {
      es: "Javier Cortés Orihuela en el seminario académico del DCS, FEN Universidad de Chile.",
      en: "Javier Cortés Orihuela at the DCS academic seminar, FEN Universidad de Chile."
    },
    titulo: {
      es: "Javier Cortés presenta «The Price of Property Tax Uncertainty» en el seminario del DCS",
      en: "Javier Cortés presents “The Price of Property Tax Uncertainty” at the DCS seminar"
    },
    resumen: {
      es: "Cuando sube el impuesto territorial de una casa, su precio cae más de lo que predice la teoría. La explicación está en la incertidumbre.",
      en: "When a home’s property tax goes up, its price falls by more than theory predicts. The explanation is uncertainty."
    },
    cuerpo: {
      es: [
        "El viernes 14 de agosto, nuestro investigador asociado Javier Cortés Orihuela expuso en el nuevo seminario académico del Departamento de Control de Gestión y Sistemas de Información (DCS) de la FEN. Presentó «The Price of Property Tax Uncertainty: Evidence from Chile», trabajo conjunto con Pablo Gutiérrez Cubillos, Sebastián Maldonado, Santiago Truffa y Carla Vairetti.",
        "La pregunta es simple: cuando sube el impuesto territorial (las contribuciones) de una casa, ¿cuánto cae su precio? En teoría, si el impuesto sube en $1 en valor presente, el precio debería caer en $1.",
        "Los autores usan la reasignación catastral de 2014, que dividió antiguas zonas de tasación en áreas homogéneas más finas. Dentro de una misma zona antigua, los nuevos límites dejaron a un lado con mayor avalúo que el otro, sin que las casas cambiaran. Comparando la diferencia de precios antes y después a ambos lados del límite (un diseño de diferencia en discontinuidades), estiman κ ≈ 1,51: el precio cae 51% más de lo que predice la capitalización completa.",
        "La sobrerreacción apunta a la incertidumbre. Antes de 2014 nadie sabía cuánto iban a subir los avalúos, y el efecto es mucho mayor en las casas que históricamente tuvieron impuestos más volátiles."
      ],
      en: [
        "On Friday, August 14, associate researcher Javier Cortés Orihuela spoke at the new academic seminar of FEN’s Department of Management Control and Information Systems (DCS). He presented “The Price of Property Tax Uncertainty: Evidence from Chile,” joint work with Pablo Gutiérrez Cubillos, Sebastián Maldonado, Santiago Truffa and Carla Vairetti.",
        "The question is simple: when a home’s property tax rises, how much does its price fall? In theory, a $1 increase in the present value of the tax should lower the price by $1.",
        "The authors use Chile’s 2014 cadastral reassignment, which split old valuation zones into finer homogeneous areas. Within the same old zone, the new boundaries left one side with a higher assessed value than the other, even though the houses did not change. Comparing price changes before and after on both sides of the boundary (a difference-in-discontinuities design), they estimate κ ≈ 1.51: prices fall 51% more than full capitalization predicts.",
        "The overreaction points to uncertainty. Before 2014 nobody knew how much assessments would rise, and the effect is much larger for homes whose taxes had historically been more volatile."
      ]
    },
    enlaces: []
  },
  {
    id: "sechi-2025",
    fecha: "2025-09-04",
    tipo: "conferencia",
    lineas: ["impuestos", "desigualdad", "movilidad"],
    imagen: "",
    pie: { es: "", en: "" },
    titulo: {
      es: "Seis trabajos del TIM Lab en el Encuentro Anual SECHI 2025",
      en: "Six TIM Lab papers at the SECHI 2025 Annual Meeting"
    },
    resumen: {
      es: "Integrantes del equipo presentaron investigación sobre progresividad tributaria, ingresos altos y movilidad en el encuentro de la Sociedad de Economía de Chile, en Arica.",
      en: "Team members presented research on tax progressivity, top incomes and mobility at the Chilean Economic Society meeting in Arica."
    },
    cuerpo: {
      es: [
        "El 4 y 5 de septiembre de 2025 se realizó en Arica el Encuentro Anual de la Sociedad de Economía de Chile (SECHI). El TIM Lab participó con seis trabajos:",
        "Marcelo Montes presentó «Estimating the true economic size of the capitalists: Evidence from Canada» y «Residual Income Progression in the Twentieth and Twenty-First Centuries». Bastián Castro presentó «Optimal progressivity under avoidance and consumption evasion» y «Tax-arbitraged consumption through the firm». Pablo Gutiérrez presentó «The kinky response of corporate taxable income to dividend taxation» e «Intergenerational mobility and labor informality in Chile», este último junto a Javier Cortés, Juan Díaz y Elías Núñez."
      ],
      en: [
        "The Annual Meeting of the Chilean Economic Society (SECHI) took place in Arica on September 4–5, 2025. TIM Lab took part with six papers:",
        "Marcelo Montes presented “Estimating the true economic size of the capitalists: Evidence from Canada” and “Residual Income Progression in the Twentieth and Twenty-First Centuries.” Bastián Castro presented “Optimal progressivity under avoidance and consumption evasion” and “Tax-arbitraged consumption through the firm.” Pablo Gutiérrez presented “The kinky response of corporate taxable income to dividend taxation” and “Intergenerational mobility and labor informality in Chile,” the latter with Javier Cortés, Juan Díaz and Elías Núñez."
      ]
    },
    enlaces: [
      { texto: { es: "Programa de SECHI 2025", en: "SECHI 2025 program" }, url: "https://editorialexpress.com/conference/sechi2025/program/sechi2025.html" }
    ]
  }
];
