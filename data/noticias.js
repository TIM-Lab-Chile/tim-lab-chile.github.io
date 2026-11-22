/* =====================================================================
   NOTICIAS Y ACTIVIDADES
   ---------------------------------------------------------------------
   Seminarios, conferencias, prensa y otros hitos del TIM Lab. Para
   agregar una noticia, copia un bloque completo y pégalo al inicio.
   El sitio las ordena solo por fecha (de más nueva a más antigua).

   - id:        identificador único, sin espacios ni tildes. Permite
                enlazar directo a la noticia: noticias.html#id
   - fecha:     "AAAA-MM-DD" (o "AAAA-MM" si no se sabe el día exacto)
   - tipo:      "publicacion", "seminario", "conferencia", "prensa",
                "columna" u "otro" (hitos del equipo)
   - lineas:    líneas de investigación relacionadas (opcional).
   - imagen:    ruta a una foto horizontal en assets/img/noticias/
                (opcional; deja "" si no hay: la tarjeta muestra el año y
                el ícono de su línea de investigación).
   - pie:       pie de foto { es, en } (opcional).
   - titulo, resumen: { es, en }
   - cuerpo:    { es: [párrafos], en: [párrafos] }
   - enlaces:   lista de { texto: { es, en }, url } (opcional).
   ===================================================================== */
window.TIM = window.TIM || {};

TIM.noticias = [
  {
    id: "ecineq-lac-2026",
    fecha: "2026-10-28",
    tipo: "conferencia",
    lineas: ["movilidad", "desigualdad"],
    imagen: "",
    titulo: {
      es: "Pablo Gutiérrez presenta investigación sobre movilidad intergeneracional en la II Conferencia ECINEQ-LAC, en Montevideo",
      en: "Pablo Gutiérrez presents research on intergenerational mobility at the 2nd ECINEQ-LAC Conference in Montevideo"
    },
    resumen: {
      es: "El director del TIM Lab participó en la segunda conferencia latinoamericana y caribeña de la Sociedad para el Estudio de la Desigualdad Económica (ECINEQ).",
      en: "The TIM Lab director took part in the second Latin American and Caribbean conference of the Society for the Study of Economic Inequality (ECINEQ)."
    },
    cuerpo: {
      es: [
        "Los días 28 y 29 de octubre de 2026 se realizó en Montevideo la segunda conferencia regional de ECINEQ para América Latina y el Caribe, organizada por la Facultad de Ciencias Económicas y de Administración de la Universidad de la República. El encuentro reunió a especialistas en desigualdad, pobreza y oportunidades, con conferencias centrales de Marc Fleurbaey (Paris School of Economics) e Ingvild Almås (Universidad de Zúrich).",
        "En este espacio, Pablo Gutiérrez Cubillos, director del TIM Lab, presentó una investigación sobre movilidad intergeneracional, una de las tres líneas de trabajo del laboratorio."
      ],
      en: [
        "On October 28–29, 2026, Montevideo hosted ECINEQ's second regional conference for Latin America and the Caribbean, organized by the School of Economics and Administration of Universidad de la República. The meeting gathered researchers working on inequality, poverty and opportunity, with keynote lectures by Marc Fleurbaey (Paris School of Economics) and Ingvild Almås (University of Zurich).",
        "Pablo Gutiérrez Cubillos, director of TIM Lab, presented research on intergenerational mobility, one of the lab's three lines of work."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Conferencia ECINEQ-LAC 2026",
          en: "ECINEQ-LAC 2026 conference"
        },
        url: "https://fcea.udelar.edu.uy/ecineq-lac-second-conference-english-2026.html"
      }
    ]
  },
  {
    id: "sechi-2026",
    fecha: "2026-08-27",
    tipo: "conferencia",
    lineas: ["desigualdad", "movilidad"],
    imagen: "assets/img/noticias/sechi-2026.jpg",
    pie: {
      es: "Diego Vásquez, Bastián Castro y Juan Duarte en SECHI 2026, en Talca.",
      en: "Diego Vásquez, Bastián Castro and Juan Duarte at SECHI 2026 in Talca."
    },
    titulo: {
      es: "TIM Lab en SECHI 2026: tres trabajos sobre riqueza, distribución del ingreso y movilidad en Talca",
      en: "TIM Lab at SECHI 2026: three papers on wealth, income distribution and mobility in Talca"
    },
    resumen: {
      es: "Integrantes del TIM Lab presentaron tres investigaciones sobre riqueza, distribución del ingreso y movilidad en el Encuentro Anual de la Sociedad de Economía de Chile, realizado en Talca.",
      en: "TIM Lab members presented three papers on wealth, income distribution and mobility at the Annual Meeting of the Chilean Economic Society, held in Talca."
    },
    cuerpo: {
      es: [
        "El Encuentro Anual SECHI 2026 se realizó en Talca, con sesiones en la Universidad Católica del Maule y la Universidad de Talca. El 27 de agosto, en la sesión sobre estructura de mercado y desigualdad económica, Bastián Castro Nofal presentó «From Housing Gains to Pension Losses: Micro-Macro Integration to Reveal Wealth Inequality Dynamics in Chile», trabajo con Pablo Gutiérrez Cubillos que estima la distribución de la riqueza privada en Chile entre 2007 y 2021.",
        "En la misma sesión, Pablo Gutiérrez expuso «The Chotikapanich Lorenz Curve and the Pareto Distribution: Theory, Estimation, and Cross-Country Evidence», escrito junto a Javier Cortés Orihuela, Juan Duarte y Marcelo Montes, que estudia la relación entre una forma funcional de la curva de Lorenz y la distribución de Pareto usada para medir altos ingresos.",
        "Esa misma tarde, en una sesión organizada sobre movilidad intergeneracional e igualdad de oportunidades, Gutiérrez presentó «Intergenerational Earnings Mobility in Chile: Bending the Upper Tail», con Dante Contreras, Javier Cortés y Juan D. Díaz, que profundiza en la persistencia de ingresos en la parte alta de la distribución. Además, Diego Vásquez Díaz presentó el 28 de agosto un trabajo sobre escolaridad de los padres y salud mental adolescente en la sesión de economía de la salud."
      ],
      en: [
        "The SECHI 2026 Annual Meeting took place in Talca, with sessions at Universidad Católica del Maule and Universidad de Talca. On August 27, in the session on market structure and economic inequality, Bastián Castro Nofal presented 'From Housing Gains to Pension Losses: Micro-Macro Integration to Reveal Wealth Inequality Dynamics in Chile', joint work with Pablo Gutiérrez Cubillos that estimates the distribution of private wealth in Chile between 2007 and 2021.",
        "In the same session, Pablo Gutiérrez presented 'The Chotikapanich Lorenz Curve and the Pareto Distribution: Theory, Estimation, and Cross-Country Evidence', co-authored with Javier Cortés Orihuela, Juan Duarte and Marcelo Montes, which studies the link between a functional form of the Lorenz curve and the Pareto distribution used to measure top incomes.",
        "That afternoon, in an organized session on intergenerational mobility and equal opportunity, Gutiérrez presented 'Intergenerational Earnings Mobility in Chile: Bending the Upper Tail', with Dante Contreras, Javier Cortés and Juan D. Díaz, which digs deeper into earnings persistence at the top of the distribution. Diego Vásquez Díaz also presented, on August 28, a paper on parental schooling and adolescent mental health in the health economics session."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Programa de SECHI 2026",
          en: "SECHI 2026 program"
        },
        url: "https://editorialexpress.com/conference/sechi2026/program/sechi2026.html"
      }
    ]
  },
  {
    id: "columna-df-tax-2026",
    fecha: "2026-07-30",
    tipo: "columna",
    lineas: ["impuestos"],
    imagen: "",
    titulo: {
      es: "Columna en DF Tax: por qué subir el IVA o eliminar el tramo exento no basta para cerrar la brecha fiscal",
      en: "DF Tax column: why raising VAT or removing the income tax exemption is not enough to close the fiscal gap"
    },
    resumen: {
      es: "Pablo Gutiérrez, Javiera Parada y Jorge Valverde publicaron en Diario Financiero una columna que estima cuánto recaudarían dos propuestas tributarias frecuentes, considerando las respuestas de los contribuyentes.",
      en: "Pablo Gutiérrez, Javiera Parada and Jorge Valverde published a column in Diario Financiero estimating how much two common tax proposals would raise once taxpayer responses are taken into account."
    },
    cuerpo: {
      es: [
        "En la sección DF Tax de Diario Financiero, el director del TIM Lab, Pablo Gutiérrez Cubillos, junto a la investigadora Javiera Parada y al académico de la FEN Jorge Valverde, analizaron el desafío de compensar ingresos fiscales en un contexto de déficit estructural persistente.",
        "Los autores modelan dos alternativas habituales en el debate: subir un punto el IVA y reducir o eliminar el tramo exento del impuesto a la renta. Al incorporar efectos de comportamiento, como menor consumo formal, informalidad y reclasificación de ingresos, estiman que ambas medidas juntas recaudarían menos de un punto del PIB, y que ampliar la base del impuesto a la renta resulta menos costoso que elevar un IVA que ya es alto.",
        "La columna concluye que no existe una fórmula única para recaudar más, porque buena parte del ingreso se concentra en la parte alta de la distribución y proviene del capital, donde estos instrumentos tienen poco alcance. Una consolidación fiscal duradera, sostienen, requiere apuntar a donde efectivamente está la base."
      ],
      en: [
        "In Diario Financiero's DF Tax section, TIM Lab director Pablo Gutiérrez Cubillos, together with researcher Javiera Parada and FEN professor Jorge Valverde, examined the challenge of offsetting lost revenue amid a persistent structural deficit.",
        "The authors model two options that recur in the debate: raising VAT by one point and reducing or eliminating the income tax exemption bracket. Once behavioral responses such as lower formal consumption, informality and income shifting are included, they estimate that both measures together would raise less than one percent of GDP, and that broadening the income tax base is less costly than raising an already high VAT.",
        "The column concludes that there is no single formula for raising revenue, because a large share of income is concentrated at the top of the distribution and comes from capital, where these instruments have little reach. Lasting fiscal consolidation, they argue, requires targeting where the tax base actually lies."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Leer la columna en Diario Financiero",
          en: "Read the op-ed in Diario Financiero"
        },
        url: "https://www.df.cl/opinion/columnistas/df-tax-compensacion-de-ingresos-fiscales-el-zapato-chino-del-gobierno"
      }
    ]
  },
  {
    id: "ecualizador-tributario-2026",
    fecha: "2026-07-25",
    tipo: "columna",
    lineas: ["impuestos"],
    imagen: "",
    titulo: {
      es: "«El ecualizador tributario»: columna del decano Óscar Landerretche y Pablo Gutiérrez en La Tercera",
      en: "'The tax equalizer': op-ed by Dean Óscar Landerretche and Pablo Gutiérrez in La Tercera"
    },
    resumen: {
      es: "El decano de la FEN y el director del TIM Lab advirtieron que la combinación de reintegración, rebaja del impuesto corporativo y exención a ganancias bursátiles podría abrir una brecha que incentive la elusión.",
      en: "The FEN dean and the TIM Lab director warned that combining tax reintegration, a corporate rate cut and a stock-gains exemption could open a gap that encourages avoidance."
    },
    cuerpo: {
      es: [
        "En una columna publicada en La Tercera (Pulso), Óscar Landerretche, decano de la Facultad de Economía y Negocios, y Pablo Gutiérrez Cubillos, firmando como director del centro Taxes, Inequality, and Mobility (TIM), usaron la imagen de un ecualizador de audio para explicar que los distintos componentes del sistema tributario deben ajustarse de manera coherente entre sí.",
        "Los autores valoran la reintegración del impuesto a la renta porque mejora la equidad horizontal entre rentas económicamente similares, aunque reconocen su costo fiscal. Sin embargo, advierten que, sumada a una baja de la tasa corporativa y a una nueva exención para ciertas ganancias de capital bursátiles, la reforma generaría una diferencia de tasas que premiaría retener utilidades y realizarlas como plusvalía.",
        "Como alternativa, proponen gravar con una tasa moderada esas ganancias de capital, moderar la rebaja corporativa, o ambas medidas, para lograr una mezcla tributaria consistente."
      ],
      en: [
        "In an op-ed published in La Tercera (Pulso), Óscar Landerretche, dean of the School of Economics and Business, and Pablo Gutiérrez Cubillos, signing as director of the Taxes, Inequality, and Mobility (TIM) center, used the image of an audio equalizer to argue that the different parts of the tax system must be tuned consistently with one another.",
        "The authors support reintegrating the corporate and personal income taxes because it improves horizontal equity between economically similar incomes, while acknowledging its fiscal cost. They warn, however, that combined with a lower corporate rate and a new exemption for certain stock market capital gains, the reform would create a rate gap that rewards retaining profits and realizing them as capital gains.",
        "As an alternative, they propose a moderate tax on those capital gains, a smaller corporate rate cut, or both, to achieve a coherent tax mix."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Leer la columna en La Tercera",
          en: "Read the op-ed in La Tercera"
        },
        url: "https://www.latercera.com/pulso/noticia/el-ecualizador-tributario/"
      }
    ]
  },
  {
    id: "conferencia-fen-caf-2026",
    fecha: "2026-06-23",
    tipo: "seminario",
    lineas: ["impuestos"],
    imagen: "",
    titulo: {
      es: "Conferencia FEN–CAF: el TIM Lab en el panel sobre cómo aumentar la recaudación tributaria en Chile",
      en: "FEN–CAF conference: TIM Lab on the panel about raising tax revenue in Chile"
    },
    resumen: {
      es: "En la conferencia «Desafíos de Chile: economía y políticas públicas», organizada por la FEN y CAF, el panel de política tributaria discutió un trabajo de Pablo Gutiérrez, Jorge Valverde y Javiera Parada.",
      en: "At the conference 'Chile's Challenges: Economics and Public Policy', organized by FEN and CAF, the tax policy panel discussed a paper by Pablo Gutiérrez, Jorge Valverde and Javiera Parada."
    },
    cuerpo: {
      es: [
        "El martes 23 de junio de 2026, la Facultad de Economía y Negocios y CAF –banco de desarrollo de América Latina y el Caribe– realizaron la conferencia «Desafíos de Chile: economía y políticas públicas», con cuatro paneles sobre educación, política tributaria, productividad y mercado laboral.",
        "El programa del panel tributario incluyó el trabajo «How to increase tax revenues in Chile: No exemption threshold and more VAT are not enough», de Pablo Gutiérrez Cubillos, Jorge Valverde y Javiera Parada, con comentarios de María Cecilia Cifuentes (Universidad de los Andes) y Claudio Agostini (Universidad Adolfo Ibáñez).",
        "Como adelanta su título, el trabajo evalúa cuánto se podría recaudar eliminando el tramo exento del impuesto a la renta y subiendo el IVA, y concluye que esas medidas por sí solas no alcanzan para las necesidades fiscales del país. Sus resultados se resumieron después en una columna en Diario Financiero."
      ],
      en: [
        "On Tuesday, June 23, 2026, the School of Economics and Business and CAF, the development bank of Latin America and the Caribbean, held the conference 'Chile's Challenges: Economics and Public Policy', with four panels on education, tax policy, productivity and the labor market.",
        "The tax panel program featured the paper 'How to increase tax revenues in Chile: No exemption threshold and more VAT are not enough', by Pablo Gutiérrez Cubillos, Jorge Valverde and Javiera Parada, with comments by María Cecilia Cifuentes (Universidad de los Andes) and Claudio Agostini (Universidad Adolfo Ibáñez).",
        "As its title suggests, the paper assesses how much revenue could be raised by eliminating the income tax exemption bracket and raising VAT, and concludes that these measures alone fall short of the country's fiscal needs. Its results were later summarized in an op-ed in Diario Financiero."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Anuncio de la conferencia (FEN)",
          en: "Conference announcement (FEN)"
        },
        url: "https://fen.uchile.cl/fen-y-caf-realizaran-conferencia-sobre-los-desafios-economicos-y-de-politicas-publicas-para-chile/"
      }
    ]
  },
  {
    id: "riqueza-jpube-2026",
    fecha: "2026-05-25",
    tipo: "publicacion",
    lineas: ["desigualdad"],
    imagen: "",
    titulo: {
      es: "Journal of Public Economics publica estudio del TIM Lab sobre desigualdad patrimonial en Chile",
      en: "Journal of Public Economics publishes TIM Lab study on wealth inequality in Chile"
    },
    resumen: {
      es: "El artículo de Bastián Castro Nofal, Ignacio Flores y Pablo Gutiérrez estima la distribución de la riqueza privada en Chile entre 2007 y 2021 y muestra el papel de la vivienda y de los retiros previsionales.",
      en: "The article by Bastián Castro Nofal, Ignacio Flores and Pablo Gutiérrez estimates the distribution of private wealth in Chile from 2007 to 2021 and shows the role of housing and pension withdrawals."
    },
    cuerpo: {
      es: [
        "La revista Journal of Public Economics publicó «From Housing Gains to Pension Losses: Micro-Macro Integration to Reveal Wealth Inequality Dynamics in Chile», de Bastián Castro Nofal, Ignacio Flores (Paris School of Economics) y Pablo Gutiérrez Cubillos. El estudio integra encuestas de hogares, registros administrativos de pensiones, cuentas nacionales e información sobre grandes fortunas, y usa machine learning para corregir la subdeclaración de patrimonio.",
        "Según sus estimaciones, el 1% más rico concentró alrededor de un tercio de la riqueza privada durante el período, mientras que la mitad más pobre reunió entre 7% y 9%, sobre todo en vivienda y fondos de pensiones. La desigualdad cayó levemente por dos fuerzas opuestas: el alza del valor de las viviendas tras el cambio en el IVA a inmuebles de 2016 benefició proporcionalmente más a los sectores medios, mientras que los retiros de fondos de pensiones durante la pandemia redujeron el activo más repartido de la población.",
        "Los autores advierten que excluir los fondos previsionales elevaría de forma importante la participación del 1% superior, y que comparar a Chile con Europa exige cuidado, porque allí buena parte de la seguridad económica proviene de pensiones y viviendas públicas que no se contabilizan como riqueza privada. El trabajo también fue aceptado en la World Inequality Conference 2026, en París, y fue difundido por la FEN, por Prensa U. de Chile y por medios regionales."
      ],
      en: [
        "The Journal of Public Economics published 'From Housing Gains to Pension Losses: Micro-Macro Integration to Reveal Wealth Inequality Dynamics in Chile', by Bastián Castro Nofal, Ignacio Flores (Paris School of Economics) and Pablo Gutiérrez Cubillos. The study combines household surveys, administrative pension records, national accounts and data on large fortunes, using machine learning to correct the under-reporting of wealth.",
        "According to its estimates, the top 1% held roughly one third of private wealth over the period, while the bottom half held between 7% and 9%, mostly in housing and pension funds. Inequality declined slightly due to two opposing forces: rising house values after the 2016 change in VAT on real estate benefited middle groups proportionally more, while pandemic-era pension withdrawals reduced the population's most widely held asset.",
        "The authors note that excluding pension funds would substantially raise the top 1% share, and that comparisons with Europe call for caution, since much economic security there comes from public pensions and housing that are not counted as private wealth. The paper was also accepted at the 2026 World Inequality Conference in Paris, and it was featured by FEN, the University of Chile press office and regional media."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el artículo",
          en: "Read the article"
        },
        url: "https://doi.org/10.1016/j.jpubeco.2026.105665"
      },
      {
        texto: {
          es: "Nota de Prensa U. de Chile",
          en: "University of Chile press note"
        },
        url: "https://uchile.cl/noticias/242106/estudio-revela-impacto-de-viviendas-y-pensiones-en-desigualdad-patrimonial"
      }
    ]
  },
  {
    id: "cortes-yale-2025",
    fecha: "2025-07",
    tipo: "otro",
    lineas: [],
    imagen: "",
    titulo: {
      es: "Javier Cortés Orihuela comienza su doctorado en Economía en Yale",
      en: "Javier Cortés Orihuela starts his PhD in Economics at Yale"
    },
    resumen: {
      es: "El investigador del TIM Lab, coautor de varios trabajos del equipo sobre movilidad y tributación, inició el doctorado en Economía en la Universidad de Yale.",
      en: "The TIM Lab researcher, co-author of several of the team's papers on mobility and taxation, began his PhD in Economics at Yale University."
    },
    cuerpo: {
      es: [
        "En julio de 2025, Javier Cortés Orihuela comenzó el doctorado en Economía en la Universidad de Yale, tras su etapa como investigador en la Universidad de Chile.",
        "Cortés es coautor de varios trabajos del TIM Lab, entre ellos los estudios sobre movilidad intergeneracional en Chile, y sigue colaborando con el equipo: es coautor de trabajos presentados en SECHI 2025 y 2026, y en agosto de 2026 expuso en el seminario académico del DCS de la FEN."
      ],
      en: [
        "In July 2025, Javier Cortés Orihuela began his PhD in Economics at Yale University, after his time as a researcher at Universidad de Chile.",
        "Cortés is a co-author of several TIM Lab papers, including the studies on intergenerational mobility in Chile, and he keeps working with the team: he co-authored papers presented at SECHI 2025 and 2026, and in August 2026 he presented at the FEN DCS academic seminar."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Página de Javier Cortés",
          en: "Javier Cortés's website"
        },
        url: "https://jcortesorihuela.github.io/"
      }
    ]
  },
  {
    id: "ersa-2025",
    fecha: "2025-08",
    tipo: "conferencia",
    lineas: ["desigualdad"],
    imagen: "",
    titulo: {
      es: "Diego Vásquez presenta en el congreso ERSA 2025 en Atenas un trabajo sobre minería, crecimiento y desigualdad",
      en: "Diego Vásquez presents a paper on mining, growth and inequality at the ERSA 2025 congress in Athens"
    },
    resumen: {
      es: "El investigador del TIM Lab participó en el 64° Congreso de la European Regional Science Association con un trabajo coescrito con María del Carmen Delgado López y Pablo Gutiérrez.",
      en: "The TIM Lab researcher took part in the 64th Congress of the European Regional Science Association with a paper co-authored with María del Carmen Delgado López and Pablo Gutiérrez."
    },
    cuerpo: {
      es: [
        "Entre el 26 y el 29 de agosto de 2025 se realizó en Atenas el 64° Congreso de la European Regional Science Association (ERSA), uno de los principales encuentros internacionales de economía regional.",
        "Diego Vásquez Díaz (Universidad Andrés Bello) presentó «Mining and economic growth: equality for whom?», elaborado junto a María del Carmen Delgado López (Universidad Loyola Andalucía) y Pablo Gutiérrez Cubillos, que examina quiénes se benefician del crecimiento asociado a la minería. Vásquez también presidió una de las sesiones del congreso."
      ],
      en: [
        "The 64th Congress of the European Regional Science Association (ERSA), one of the leading international meetings in regional economics, took place in Athens on August 26–29, 2025.",
        "Diego Vásquez Díaz (Universidad Andrés Bello) presented 'Mining and economic growth: equality for whom?', written with María del Carmen Delgado López (Universidad Loyola Andalucía) and Pablo Gutiérrez Cubillos, which examines who benefits from mining-driven growth. Vásquez also chaired one of the congress sessions."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Congreso ERSA 2025",
          en: "ERSA 2025 congress"
        },
        url: "https://www.regionalscience.org/index.php/news/events-calendar/117-64th-ersa-congress,-26-29-august-2025,-athens,-greece.html"
      }
    ]
  },
  {
    id: "la-mesa-riqueza-2025",
    fecha: "2025-06-12",
    tipo: "prensa",
    lineas: ["impuestos", "desigualdad"],
    imagen: "",
    titulo: {
      es: "Pablo Gutiérrez en «La Mesa» de El Mostrador: antes de un impuesto a la riqueza, cerrar la planificación tributaria",
      en: "Pablo Gutiérrez on El Mostrador's 'La Mesa': before a wealth tax, close tax planning loopholes"
    },
    resumen: {
      es: "En entrevista con El Mostrador, el director del TIM Lab planteó que el debate tributario chileno necesita más datos y más rigor técnico.",
      en: "In an interview with El Mostrador, the TIM Lab director argued that Chile's tax debate needs more data and more technical rigor."
    },
    cuerpo: {
      es: [
        "Pablo Gutiérrez Cubillos fue invitado al espacio «La Mesa» de El Mostrador, donde conversó sobre la distribución de la riqueza en Chile a partir de su investigación reciente sobre patrimonio, vivienda y fondos de pensiones.",
        "En la conversación distinguió entre desigualdad de ingresos y de riqueza, subrayó la alta concentración del capital en el país y explicó que el sistema chileno grava más el trabajo y el consumo que el capital. Según su análisis, ampliar la base del impuesto a la renta recaudaría poco, mientras que conviene revisar el diseño del IVA y las tasas efectivas del impuesto corporativo, para lo cual se requieren datos públicos por sector.",
        "Gutiérrez sostuvo que, antes de crear un impuesto al patrimonio, la prioridad debería ser cerrar los mecanismos de planificación tributaria que reducen la carga efectiva de los contribuyentes de mayores ingresos."
      ],
      en: [
        "Pablo Gutiérrez Cubillos was the guest on El Mostrador's 'La Mesa', where he discussed the distribution of wealth in Chile based on his recent research on wealth, housing and pension funds.",
        "He distinguished between income and wealth inequality, stressed the high concentration of capital in the country and explained that Chile's system taxes labor and consumption more heavily than capital. In his view, broadening the income tax base would raise little revenue, whereas the design of VAT and effective corporate tax rates deserve review, which in turn requires public data by industry.",
        "Gutiérrez argued that, before creating a wealth tax, the priority should be closing the tax planning mechanisms that lower the effective burden on top earners."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver la entrevista en El Mostrador",
          en: "Watch the interview on El Mostrador"
        },
        url: "https://www.elmostrador.cl/noticias/multimedia/la-mesa/2025/06/12/mas-que-un-impuesto-a-la-riqueza-mejor-partir-por-cerrar-mecanismos-de-planificacion-tributaria/"
      }
    ]
  },
  {
    id: "columna-la-tercera-riqueza-2025",
    fecha: "2025-06-02",
    tipo: "columna",
    lineas: ["desigualdad"],
    imagen: "",
    titulo: {
      es: "Columna en La Tercera: «Transformaciones patrimoniales en Chile: entre valorizaciones y retiros»",
      en: "La Tercera op-ed: 'Wealth transformations in Chile: between appreciation and withdrawals'"
    },
    resumen: {
      es: "Ignacio Flores, Pablo Gutiérrez y Bastián Castro resumieron en una columna los principales hallazgos de su estudio sobre la evolución de la riqueza en Chile.",
      en: "Ignacio Flores, Pablo Gutiérrez and Bastián Castro summarized in an op-ed the main findings of their study on the evolution of wealth in Chile."
    },
    cuerpo: {
      es: [
        "En las páginas de opinión de La Tercera, los autores del estudio sobre desigualdad patrimonial explicaron que, entre 2007 y 2021, la riqueza privada creció con fuerza en relación con el PIB, impulsada sobre todo por la revalorización de viviendas y terrenos, que se aceleró tras los cambios tributarios de 2016.",
        "Esa revalorización favoreció relativamente a los sectores medios y redujo levemente la desigualdad, aunque el 10% más rico mantiene cerca de dos tercios del patrimonio. En cambio, los retiros anticipados de fondos de pensiones tuvieron efectos desiguales: los hogares con menos patrimonio los usaron principalmente para pagar deudas, mientras los más ricos conservaron o invirtieron esos recursos.",
        "La columna destaca también la metodología del trabajo, que combina registros administrativos de pensiones con técnicas de machine learning para corregir la subdeclaración en las encuestas de riqueza."
      ],
      en: [
        "In La Tercera's opinion pages, the authors of the wealth inequality study explained that between 2007 and 2021 private wealth grew strongly relative to GDP, driven mainly by rising home and land values, a trend that accelerated after the 2016 tax changes.",
        "That appreciation favored middle groups and slightly reduced inequality, although the richest 10% still hold about two thirds of wealth. Early pension withdrawals, by contrast, had uneven effects: households with less wealth mostly used them to pay down debt, while the wealthiest kept or invested those funds.",
        "The op-ed also highlights the study's methodology, which combines administrative pension records with machine learning to correct under-reporting in wealth surveys."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Leer la columna en La Tercera",
          en: "Read the op-ed in La Tercera"
        },
        url: "https://www.latercera.com/opinion/noticia/transformaciones-patrimoniales-en-chile-entre-valorizaciones-y-retiros/"
      }
    ]
  },
  {
    id: "prensa-riqueza-2025",
    fecha: "2025-05-19",
    tipo: "prensa",
    lineas: ["desigualdad"],
    imagen: "",
    titulo: {
      es: "Estudio sobre riqueza, vivienda y retiros previsionales tiene amplia cobertura en prensa",
      en: "Study on wealth, housing and pension withdrawals receives wide press coverage"
    },
    resumen: {
      es: "El trabajo de Pablo Gutiérrez, Ignacio Flores y Bastián Castro sobre la desigualdad de la riqueza en Chile entre 2007 y 2021 fue reportado por El Mercurio, la U. de Chile y varios medios nacionales.",
      en: "The study by Pablo Gutiérrez, Ignacio Flores and Bastián Castro on wealth inequality in Chile from 2007 to 2021 was covered by El Mercurio, the University of Chile and several national outlets."
    },
    cuerpo: {
      es: [
        "En mayo de 2025, El Mercurio dio a conocer los resultados de la investigación «From Housing Gains to Pension Losses: New Methods to Reveal Wealth Inequality Dynamics in Chile», difundida como documento de trabajo del World Inequality Lab y luego en la serie del Stone Center de CUNY. El estudio combina datos de la Superintendencia de Pensiones, la Encuesta Financiera de Hogares, listas de grandes fortunas y valoraciones de activos del Banco Central.",
        "Entre sus hallazgos, la desigualdad de la riqueza habría disminuido levemente en quince años, pero sigue siendo muy alta: hacia 2021, el 10% más rico concentraba cerca de dos tercios del patrimonio. La revalorización de viviendas tras el IVA a inmuebles benefició a la clase media, mientras que los retiros de fondos de pensiones durante la pandemia golpearon el patrimonio de la mitad más pobre.",
        "Tras la nota de El Mercurio, el estudio fue destacado por la FEN, por Prensa U. de Chile y por medios como La Razón, El Ciudadano, G5noticias y Cooperativa (reproducido por Pension Policy International), lo que lo instaló en el debate sobre pensiones y tributación del patrimonio."
      ],
      en: [
        "In May 2025, El Mercurio reported the results of 'From Housing Gains to Pension Losses: New Methods to Reveal Wealth Inequality Dynamics in Chile', released as a World Inequality Lab working paper and later in CUNY's Stone Center series. The study combines data from the pension regulator, the Household Financial Survey, rich lists and Central Bank asset valuations.",
        "Among its findings, wealth inequality declined slightly over fifteen years but remains very high: by 2021, the top 10% held about two thirds of wealth. Rising house values after VAT was extended to real estate benefited the middle class, while pandemic pension withdrawals hit the wealth of the bottom half.",
        "Following El Mercurio's story, the study was featured by FEN, the University of Chile press office and outlets such as La Razón, El Ciudadano, G5noticias and Cooperativa (republished by Pension Policy International), bringing it into the debate on pensions and wealth taxation."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Nota en Emol",
          en: "Emol story"
        },
        url: "https://www.emol.com/noticias/Economia/2025/05/19/1166716/retiro-fondo-pensiones-reduccion-riqueza.html"
      },
      {
        texto: {
          es: "Nota de Prensa U. de Chile",
          en: "University of Chile press note"
        },
        url: "https://uchile.cl/noticias/229096/retiros-previsionales-golpearon-al-50-mas-pobre"
      }
    ]
  },
  {
    id: "impuesto-carbono-2025",
    fecha: "2025-03-25",
    tipo: "publicacion",
    lineas: ["impuestos"],
    imagen: "",
    titulo: {
      es: "El impuesto al carbono como estabilizador automático en una economía minera: nuevo artículo en Economic Analysis and Policy",
      en: "The carbon tax as an automatic stabilizer in a mining economy: new article in Economic Analysis and Policy"
    },
    resumen: {
      es: "Cristian Espinosa, Pablo Gutiérrez y Bastián Castro muestran que un impuesto al carbono reduce la volatilidad energética y cambiaria de una economía pequeña y abierta dependiente del cobre.",
      en: "Cristian Espinosa, Pablo Gutiérrez and Bastián Castro show that a carbon tax reduces energy and exchange-rate volatility in a small open economy that depends on copper."
    },
    cuerpo: {
      es: [
        "La revista Economic Analysis and Policy publicó «The carbon tax as an automatic stabilizer in a commodity-producing Small Open Economy», de Cristian Espinosa, Pablo Gutiérrez Cubillos y Bastián Castro Nofal. El trabajo pregunta si un impuesto al carbono, además de corregir la externalidad climática, puede ayudar a estabilizar economías que dependen de exportar una materia prima intensiva en energía.",
        "Usando un modelo de equilibrio general dinámico calibrado para Chile, en el que la quema de combustibles fósiles daña el producto y el Estado aplica un impuesto pigouviano al sector energético, los autores encuentran que el impuesto reduce la volatilidad del consumo y de los precios de la energía y, en menor medida, la del tipo de cambio real frente a shocks en la minería. Los resultados se mantienen bajo distintas especificaciones de shocks y de consumo de los hogares."
      ],
      en: [
        "Economic Analysis and Policy published 'The carbon tax as an automatic stabilizer in a commodity-producing Small Open Economy', by Cristian Espinosa, Pablo Gutiérrez Cubillos and Bastián Castro Nofal. The paper asks whether a carbon tax, besides correcting the climate externality, can help stabilize economies that rely on exporting an energy-intensive commodity.",
        "Using a dynamic general equilibrium model calibrated to Chile, in which burning fossil fuels harms output and the government levies a Pigouvian tax on the energy sector, the authors find that the tax lowers the volatility of energy use and energy prices and, to a lesser extent, of the real exchange rate in response to mining shocks. The results hold across different shock and household consumption specifications."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el artículo",
          en: "Read the article"
        },
        url: "https://doi.org/10.1016/j.eap.2024.12.034"
      }
    ]
  },
  {
    id: "sechi-2024",
    fecha: "2024-09-04",
    tipo: "conferencia",
    lineas: ["impuestos", "desigualdad"],
    imagen: "",
    titulo: {
      es: "Cuatro trabajos del equipo del TIM Lab en SECHI 2024, en Concepción",
      en: "Four papers by the TIM Lab team at SECHI 2024 in Concepción"
    },
    resumen: {
      es: "Pablo Gutiérrez, Bastián Castro y Diego Vásquez presentaron investigaciones sobre tributación, riqueza y distribución del ingreso en el Encuentro Anual de la Sociedad de Economía de Chile.",
      en: "Pablo Gutiérrez, Bastián Castro and Diego Vásquez presented research on taxation, wealth and income distribution at the Annual Meeting of the Chilean Economic Society."
    },
    cuerpo: {
      es: [
        "Entre el 4 y el 6 de septiembre de 2024, la Universidad Andrés Bello en Concepción acogió el Encuentro Anual de la Sociedad de Economía de Chile (SECHI 2024). El 5 de septiembre, Diego Vásquez presentó «Income Corrected Social Accounting Matrix», que corrige una matriz de contabilidad social por la subdeclaración de altos ingresos, y Bastián Castro Nofal expuso una versión preliminar del estudio sobre desigualdad de la riqueza bajo un sistema de pensiones de capitalización.",
        "El 6 de septiembre, en la sesión de finanzas públicas, Pablo Gutiérrez Cubillos presentó «Do Firms React to Double Taxation? Evidence for Small Businesses», sobre la respuesta de pequeñas empresas a la tributación de dividendos, y Bastián Castro presentó «Optimal Income Taxation under Informal Consumption», que analiza la progresividad óptima cuando parte del consumo escapa a la fiscalización."
      ],
      en: [
        "On September 4–6, 2024, Universidad Andrés Bello in Concepción hosted the Annual Meeting of the Chilean Economic Society (SECHI 2024). On September 5, Diego Vásquez presented 'Income Corrected Social Accounting Matrix', which adjusts a social accounting matrix for the under-reporting of top incomes, and Bastián Castro Nofal presented an early version of the study on wealth inequality under a funded pension system.",
        "On September 6, in the public finance session, Pablo Gutiérrez Cubillos presented 'Do Firms React to Double Taxation? Evidence for Small Businesses', on how small firms respond to dividend taxation, and Bastián Castro presented 'Optimal Income Taxation under Informal Consumption', which studies optimal progressivity when part of consumption escapes enforcement."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Programa de SECHI 2024",
          en: "SECHI 2024 program"
        },
        url: "https://editorialexpress.com/conference/sechi2024/program/sechi2024.html"
      }
    ]
  },
  {
    id: "prensa-movilidad-2024",
    fecha: "2024-07-08",
    tipo: "prensa",
    lineas: ["movilidad"],
    imagen: "",
    titulo: {
      es: "Prensa difunde estudio sobre la persistencia de ingresos del 10% más rico entre generaciones",
      en: "Press covers study on income persistence of the top 10% across generations"
    },
    resumen: {
      es: "Medios nacionales reportaron los resultados de «Intergenerational earnings mobility in Chile: the tale of the upper tail», publicado en Empirical Economics.",
      en: "National media reported the results of 'Intergenerational earnings mobility in Chile: the tale of the upper tail', published in Empirical Economics."
    },
    cuerpo: {
      es: [
        "En julio de 2024, diversos medios difundieron la investigación de Juan D. Díaz y Pablo Gutiérrez Cubillos (FEN), Pablo Troncoso (Universidad de Houston), Gabriel Villarroel (Dipres) y Javier Cortés, publicada en Empirical Economics. Usando datos administrativos anonimizados del sector formal entre 2002 y 2018, el estudio vincula los ingresos laborales de padres e hijos para medir la movilidad intergeneracional en Chile.",
        "Los resultados muestran una movilidad relativamente alta para quienes provienen del 80% de menores ingresos, pero una fuerte persistencia en el 20% superior: cerca de uno de cada cuatro hijos de padres del 10% más rico permanece en ese grupo, una probabilidad varias veces mayor que la de hijos de familias de clase media.",
        "El trabajo también documenta que los hijos hombres alcanzan mejores posiciones de ingreso que las hijas en toda la distribución, brecha que se estrecha, sin desaparecer, en la parte más alta."
      ],
      en: [
        "In July 2024, several outlets covered research by Juan D. Díaz and Pablo Gutiérrez Cubillos (FEN), Pablo Troncoso (University of Houston), Gabriel Villarroel (Budget Office) and Javier Cortés, published in Empirical Economics. Using anonymized administrative data from the formal sector between 2002 and 2018, the study links parents' and children's labor earnings to measure intergenerational mobility in Chile.",
        "The results show relatively high mobility for those from the bottom 80% of the distribution, but strong persistence in the top 20%: roughly one in four children of top-10% parents remains in that group, a probability several times higher than for children of middle-class families.",
        "The paper also documents that sons reach higher earnings positions than daughters throughout the distribution, a gap that narrows, but does not close, at the very top."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el artículo en Empirical Economics",
          en: "Read the article in Empirical Economics"
        },
        url: "https://doi.org/10.1007/s00181-024-02607-x"
      },
      {
        texto: {
          es: "Nota en G5noticias",
          en: "G5noticias story"
        },
        url: "https://g5noticias.cl/2024/07/08/investigacion-muestra-que-las-familias-del-10-mas-rico-mantienen-sus-ingresos-altos-a-traves-de-las-generaciones/"
      }
    ]
  },
  {
    id: "iioa-cepal-2024",
    fecha: "2024-07-02",
    tipo: "conferencia",
    lineas: ["desigualdad", "impuestos"],
    imagen: "",
    titulo: {
      es: "Matriz de contabilidad social corregida por ingresos: trabajo del TIM Lab en la 30ª Conferencia IIOA en CEPAL",
      en: "An income-corrected social accounting matrix: TIM Lab paper at the 30th IIOA Conference at ECLAC"
    },
    resumen: {
      es: "Diego Vásquez, Pablo Gutiérrez y María del Carmen Delgado presentaron en la conferencia de la International Input-Output Association, en la sede de la CEPAL en Santiago, un método para corregir los efectos redistributivos medidos con matrices de contabilidad social.",
      en: "Diego Vásquez, Pablo Gutiérrez and María del Carmen Delgado presented at the International Input-Output Association conference, held at ECLAC headquarters in Santiago, a method to correct redistributive effects measured with social accounting matrices."
    },
    cuerpo: {
      es: [
        "Entre el 2 y el 5 de julio de 2024, la sede de la CEPAL en Santiago acogió la 30ª Conferencia de la International Input-Output Association (IIOA). En ella se presentó «An Income Corrected Social Accounting Matrix», de Diego Vásquez Díaz (Universidad Andrés Bello), Pablo Gutiérrez Cubillos (FEN, Universidad de Chile) y María del Carmen Delgado López (Universidad Loyola Andalucía).",
        "El trabajo muestra que las encuestas de hogares subestiman los ingresos altos y que eso sesga las estimaciones de cómo las transferencias fiscales redistribuyen el ingreso. Tras corregir la parte alta de la distribución con datos chilenos, los autores encuentran que los beneficios de las transferencias se concentran en los primeros quintiles, en lugar de alcanzar a todos como sugieren los datos sin corregir. Esta línea dio origen a publicaciones posteriores en Applied Economics (2025) y Review of Income and Wealth (2026)."
      ],
      en: [
        "On July 2–5, 2024, ECLAC headquarters in Santiago hosted the 30th Conference of the International Input-Output Association (IIOA). The paper 'An Income Corrected Social Accounting Matrix', by Diego Vásquez Díaz (Universidad Andrés Bello), Pablo Gutiérrez Cubillos (FEN, University of Chile) and María del Carmen Delgado López (Universidad Loyola Andalucía), was presented there.",
        "The paper shows that household surveys understate top incomes and that this biases estimates of how fiscal transfers redistribute income. After correcting the top of the distribution with Chilean data, the authors find that the gains from transfers concentrate in the lower quintiles, rather than reaching all groups as uncorrected data suggest. This line of work led to later publications in Applied Economics (2025) and the Review of Income and Wealth (2026)."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el trabajo (PDF)",
          en: "Read the paper (PDF)"
        },
        url: "https://iioa.org/conferences/30th/papers/files/4910.pdf"
      }
    ]
  },
  {
    id: "columna-tax-analytics-2023",
    fecha: "2023-06-30",
    tipo: "columna",
    lineas: ["impuestos"],
    imagen: "",
    titulo: {
      es: "Columna en DF: el «tax analytics» como herramienta para un debate tributario basado en evidencia",
      en: "DF column: 'tax analytics' as a tool for an evidence-based tax debate"
    },
    resumen: {
      es: "Pablo Gutiérrez propuso que Chile cree un sistema de acceso a datos tributarios para medir con rigor los efectos conductuales de los cambios de impuestos.",
      en: "Pablo Gutiérrez proposed that Chile build a system of access to tax data to rigorously measure the behavioral effects of tax changes."
    },
    cuerpo: {
      es: [
        "En una columna en Diario Financiero, Pablo Gutiérrez Cubillos usó el ejemplo de un alza hipotética del IVA para explicar que la recaudación de un impuesto depende no solo de su tasa, sino también de cómo responden consumidores y empresas: comprar menos, sustituir por bienes más baratos o evadir.",
        "Para medir esos efectos, sostuvo, se necesita «tax analytics» y acceso seguro a datos tributarios confidenciales, siguiendo el modelo canadiense de colaboración entre la agencia tributaria, la oficina de estadísticas y las universidades. Pocas semanas después, profundizó el argumento en una carta a Diario Constitucional sobre el uso de estas herramientas en las estimaciones tributarias."
      ],
      en: [
        "In a column in Diario Financiero, Pablo Gutiérrez Cubillos used the example of a hypothetical VAT increase to explain that the revenue a tax raises depends not only on its rate but also on how consumers and firms respond: buying less, switching to cheaper goods or evading.",
        "Measuring those effects, he argued, requires 'tax analytics' and secure access to confidential tax data, following the Canadian model of collaboration among the tax agency, the statistics office and universities. A few weeks later he developed the argument in a letter to Diario Constitucional on the use of these tools in tax estimates."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Leer la columna en Diario Financiero",
          en: "Read the op-ed in Diario Financiero"
        },
        url: "https://www.df.cl/opinion/columnistas/el-tax-analytics-como-solucion-al-terraplanismo-tributario"
      }
    ]
  },
  {
    id: "plebiscito-movilidad-2023",
    fecha: "2023-05-15",
    tipo: "prensa",
    lineas: ["movilidad"],
    imagen: "",
    titulo: {
      es: "Persistencia intergeneracional de ingresos y votación en el plebiscito de 2020: estudio en The Journal of Economic Inequality",
      en: "Intergenerational income persistence and the 2020 plebiscite vote: study in The Journal of Economic Inequality"
    },
    resumen: {
      es: "Diario Estrategia difundió el estudio de Juan Díaz, Pablo Gutiérrez y coautores que vincula la baja movilidad comunal con un mayor rechazo al cambio constitucional.",
      en: "Diario Estrategia covered the study by Juan Díaz, Pablo Gutiérrez and co-authors linking low local mobility with greater rejection of constitutional change."
    },
    cuerpo: {
      es: [
        "El estudio «Intergenerational earnings persistence and the provision of public goods: evidence from Chile's constitutional process», de Javier Cortés, Juan D. Díaz, Pablo Gutiérrez Cubillos y Pablo Troncoso, publicado en The Journal of Economic Inequality, propone un modelo en que la demanda por bienes públicos financiados con impuestos cae cuando aumenta la persistencia de ingresos entre generaciones.",
        "Para ponerlo a prueba, los autores estimaron la elasticidad intergeneracional del ingreso por comuna y la relacionaron con la votación del plebiscito de entrada de 2020. Encontraron que las comunas con menor movilidad tendieron a rechazar más el cambio constitucional, relación que fue más fuerte en las comunas más ricas y desiguales, lo que los autores interpretan como resistencia de los grupos favorecidos a políticas redistributivas."
      ],
      en: [
        "The study 'Intergenerational earnings persistence and the provision of public goods: evidence from Chile's constitutional process', by Javier Cortés, Juan D. Díaz, Pablo Gutiérrez Cubillos and Pablo Troncoso, published in The Journal of Economic Inequality, proposes a model in which demand for tax-funded public goods falls as earnings persistence across generations rises.",
        "To test it, the authors estimated the intergenerational income elasticity for each municipality and related it to the vote in the 2020 entry plebiscite. They found that less mobile municipalities tended to reject constitutional change more, a relationship that was stronger in richer and more unequal municipalities, which the authors read as resistance by advantaged groups to redistributive policies."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el artículo",
          en: "Read the article"
        },
        url: "https://doi.org/10.1007/s10888-022-09555-5"
      },
      {
        texto: {
          es: "Nota en Diario Estrategia",
          en: "Diario Estrategia story"
        },
        url: "https://www.diarioestrategia.cl/texto-diario/mostrar/4291279/estudio-revela-mayor-persistencia-intergeneracional-ingresos-esta-relacionada-preferencias-contra-politicas-redistributivas-pro-igualdad-oportunidades"
      }
    ]
  },
  {
    id: "la-mesa-movilidad-2023",
    fecha: "2023-01-25",
    tipo: "prensa",
    lineas: ["movilidad"],
    imagen: "",
    titulo: {
      es: "Pablo Gutiérrez en «La Mesa» de El Mostrador: la movilidad social en Chile depende de la región donde se nace",
      en: "Pablo Gutiérrez on El Mostrador's 'La Mesa': social mobility in Chile depends on the region where one is born"
    },
    resumen: {
      es: "El economista conversó sobre el estudio de movilidad intergeneracional regional y la necesidad de descentralizar la creación de empleo formal.",
      en: "The economist discussed the study on regional intergenerational mobility and the need to decentralize formal job creation."
    },
    cuerpo: {
      es: [
        "Pablo Gutiérrez Cubillos fue el invitado de «La Mesa» de El Mostrador para comentar el estudio sobre movilidad intergeneracional regional que realizó junto a un grupo de académicos de la FEN y coautores externos.",
        "En la conversación destacó las grandes diferencias entre regiones: la probabilidad de que un niño de una familia de bajos ingresos llegue al quintil superior es mucho mayor en Antofagasta que en La Araucanía, donde además es más probable permanecer en la misma condición que los padres. A su juicio, se requiere un plan de descentralización centrado en la creación de empleo formal, motor clave de la movilidad."
      ],
      en: [
        "Pablo Gutiérrez Cubillos was the guest on El Mostrador's 'La Mesa' to discuss the study on regional intergenerational mobility he conducted with a group of FEN academics and external co-authors.",
        "He highlighted the large differences across regions: the probability that a child from a low-income family reaches the top quintile is much higher in Antofagasta than in La Araucanía, where it is also more likely to remain in the same position as one's parents. In his view, Chile needs a decentralization plan focused on formal job creation, a key driver of mobility."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver la entrevista en El Mostrador",
          en: "Watch the interview on El Mostrador"
        },
        url: "https://www.elmostrador.cl/destacado/2023/01/25/pablo-gutierrez-y-la-falta-de-movilidad-social-en-chile-las-desigualdades-son-consistentes-a-traves-del-tiempo/"
      }
    ]
  },
  {
    id: "movilidad-regional-2023",
    fecha: "2023-01-22",
    tipo: "publicacion",
    lineas: ["movilidad"],
    imagen: "",
    titulo: {
      es: "«Decentralizing the Chilean miracle»: estudio revela grandes diferencias regionales de movilidad intergeneracional",
      en: "'Decentralizing the Chilean miracle': study reveals large regional differences in intergenerational mobility"
    },
    resumen: {
      es: "Un artículo publicado en Regional Studies por académicos de la FEN y coautores muestra que la movilidad de ingresos en Chile varía fuertemente según la región.",
      en: "An article published in Regional Studies by FEN academics and co-authors shows that income mobility in Chile varies strongly by region."
    },
    cuerpo: {
      es: [
        "La FEN destacó el artículo «Decentralizing the Chilean miracle: regional intergenerational mobility in a developing country», publicado en Regional Studies por Javier Cortés, Juan D. Díaz, Pablo Gutiérrez Cubillos, Alexis Montecinos, Pablo Troncoso y Gabriel Villarroel, que estima la movilidad intergeneracional de los ingresos laborales formales según región y mercado laboral local.",
        "El estudio encuentra que el progreso económico nacional oculta realidades muy distintas: Antofagasta presenta la mayor movilidad ascendente, asociada en parte al crecimiento minero, mientras La Araucanía muestra la más baja y una notable persistencia entre generaciones. Los autores proponen fortalecer los gobiernos locales y orientar recursos hacia las regiones con menor movilidad.",
        "La investigación tuvo eco en medios nacionales e internacionales, incluida una entrevista a Pablo Gutiérrez en El Mostrador y una nota en el portal de la Association of MBAs."
      ],
      en: [
        "FEN highlighted the article 'Decentralizing the Chilean miracle: regional intergenerational mobility in a developing country', published in Regional Studies by Javier Cortés, Juan D. Díaz, Pablo Gutiérrez Cubillos, Alexis Montecinos, Pablo Troncoso and Gabriel Villarroel, which estimates the intergenerational mobility of formal labor earnings by region and local labor market.",
        "The study finds that national economic progress hides very different realities: Antofagasta shows the highest upward mobility, partly linked to mining growth, while La Araucanía shows the lowest and marked persistence across generations. The authors propose strengthening local governments and directing resources to the regions with the least mobility.",
        "The research drew national and international attention, including an interview with Pablo Gutiérrez in El Mostrador and a story on the Association of MBAs website."
      ]
    },
    enlaces: [
      {
        texto: {
          es: "Ver el artículo",
          en: "Read the article"
        },
        url: "https://doi.org/10.1080/00343404.2022.2129048"
      },
      {
        texto: {
          es: "Nota de la FEN",
          en: "FEN note"
        },
        url: "https://fen.uchile.cl/estudio-de-academicos-de-la-fen-muestra-movilidad-intergeneracional-de-ingresos/"
      },
      {
        texto: {
          es: "Ver el mapa por región",
          en: "See the regional map"
        },
        url: "explora.html#mapa"
      }
    ]
  },

  /* ---- noticias anteriores ---- */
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
        "Los autores usan la reasignación catastral de 2014, que dividió antiguas zonas de tasación en áreas homogéneas más finas. Dentro de una misma zona antigua, los nuevos límites dejaron a un lado con mayor avalúo que el otro, sin que las casas cambiaran. Comparando la diferencia de precios antes y después a ambos lados del límite (un diseño de diferencia en discontinuidades), estiman κ ≈ 1,51: el precio cae 51% más de lo que predice la capitalización completa.",
        "La sobrerreacción apunta a la incertidumbre. Antes de 2014 nadie sabía cuánto iban a subir los avalúos, y el efecto es mucho mayor en las casas que históricamente tuvieron impuestos más volátiles."
      ],
      en: [
        "On Friday, August 14, associate researcher Javier Cortés Orihuela spoke at the new academic seminar of FEN’s Department of Management Control and Information Systems (DCS). He presented “The Price of Property Tax Uncertainty: Evidence from Chile,” joint work with Pablo Gutiérrez Cubillos, Sebastián Maldonado, Santiago Truffa and Carla Vairetti.",
        "The question is simple: when a home’s property tax rises, how much does its price fall? In theory, a $1 increase in the present value of the tax should lower the price by $1.",
        "The authors use Chile’s 2014 cadastral reassignment, which split old valuation zones into finer homogeneous areas. Within the same old zone, the new boundaries left one side with a higher assessed value than the other, even though the houses did not change. Comparing price changes before and after on both sides of the boundary (a difference-in-discontinuities design), they estimate κ ≈ 1.51: prices fall 51% more than full capitalization predicts.",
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
