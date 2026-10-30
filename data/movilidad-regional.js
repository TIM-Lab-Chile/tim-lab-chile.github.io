/* =====================================================================
   MOVILIDAD INTERGENERACIONAL POR REGIÓN
   ---------------------------------------------------------------------
   Fuente: Cortés Orihuela, J., Díaz, J. D., Gutiérrez Cubillos, P.,
   Montecinos, A., Troncoso, P. A. y Villarroel, G. I. (2023).
   "Decentralizing the Chilean Miracle: regional intergenerational
   mobility in a developing country". Regional Studies, 57(5), 785–799.

   Indicadores (rankings nacionales, padres e hijos del sector privado
   formal; región = residencia del hijo en 4.º medio):
   - p15:  probabilidad de que un hijo de padres del 20% de menores
           ingresos llegue al 20% de mayores ingresos ("rags to riches").
   - p11:  probabilidad de que se quede en el 20% de menores ingresos.
   - p55:  probabilidad de que un hijo de padres del 20% de mayores
           ingresos se quede en ese 20%.
   - beta: correlación de rangos padre-hijo (más alta = menos movilidad).

   Cómo se obtuvieron: los valores de la Figura 3 del artículo se leyeron
   midiendo la posición de cada punto en el gráfico publicado. Los siete
   valores que el texto del artículo menciona (Antofagasta, Araucanía,
   Arica y Parinacota y Metropolitana) coinciden con esa lectura y se
   usan tal como aparecen en el texto. Si se cuenta con la Tabla A4 del
   apéndice del artículo, conviene reemplazar estos valores por los de esa
   tabla.
   ===================================================================== */
window.TIM = window.TIM || {};

TIM.movilidadRegional = [
  { id: "AyP", region: "Arica y Parinacota", p15: 0.179, p11: 0.215, p55: 0.328, beta: 0.118 },
  { id: "TPCA", region: "Tarapacá", p15: 0.216, p11: 0.199, p55: 0.338, beta: 0.146 },
  { id: "ANTOF", region: "Antofagasta", p15: 0.298, p11: 0.125, p55: 0.445, beta: 0.153 },
  { id: "ATCMA", region: "Atacama", p15: 0.194, p11: 0.174, p55: 0.36, beta: 0.142 },
  { id: "COQ", region: "Coquimbo", p15: 0.159, p11: 0.275, p55: 0.324, beta: 0.172 },
  { id: "VALPO", region: "Valparaíso", p15: 0.115, p11: 0.296, p55: 0.3, beta: 0.191 },
  { id: "RM", region: "Metropolitana", p15: 0.133, p11: 0.221, p55: 0.392, beta: 0.25 },
  { id: "LGBO", region: "O’Higgins", p15: 0.106, p11: 0.324, p55: 0.354, beta: 0.241 },
  { id: "MAULE", region: "Maule", p15: 0.088, p11: 0.32, p55: 0.308, beta: 0.213 },
  { id: "NUBLE", region: "Ñuble", p15: 0.107, p11: 0.303, p55: 0.303, beta: 0.172 },
  { id: "BBIO", region: "Biobío", p15: 0.113, p11: 0.268, p55: 0.299, beta: 0.182 },
  { id: "ARAUC", region: "La Araucanía", p15: 0.085, p11: 0.326, p55: 0.305, beta: 0.197 },
  { id: "RIOS", region: "Los Ríos", p15: 0.107, p11: 0.263, p55: 0.338, beta: 0.167 },
  { id: "LAGOS", region: "Los Lagos", p15: 0.089, p11: 0.258, p55: 0.3, beta: 0.191 },
  { id: "AYSEN", region: "Aysén", p15: 0.098, p11: 0.248, p55: 0.232, beta: 0.131 },
  { id: "MAG", region: "Magallanes", p15: 0.115, p11: 0.204, p55: 0.273, beta: 0.176 }
];
