/* =====================================================================
   EQUIPO
   ---------------------------------------------------------------------
   Cada persona es un bloque { ... }. Para agregar a alguien, copia un
   bloque completo, pégalo donde corresponda y cambia los datos.

   - id:        identificador sin espacios ni tildes (se usa en enlaces).
   - grupo:     "direccion", "academicos" o "asociados".
   - foto:      ruta a una imagen vertical 4:5 (ej. 560 x 700 px) en
                assets/img/equipo/. Si no hay foto, deja "" y se mostrarán
                las iniciales.
   - bio:       breve reseña { es, en } (opcional; hoy solo la usa el director).
   - web:       página personal (opcional).
   - lineas:    (opcional) líneas en que la persona quiere aparecer, p. ej.
                ["desigualdad"]. Si no se indica, se deducen de sus
                publicaciones.
   - firmas:    cómo aparece su nombre en la lista de autores de
                data/publicaciones.js. Sirve para destacarle en negrita y
                para calcular en qué líneas trabaja.
   El orden dentro de cada grupo es el orden en que aparecen en el sitio.
   ===================================================================== */
window.TIM = window.TIM || {};

TIM.equipo = [
  {
    id: "pablo-gutierrez",
    nombre: "Pablo Gutiérrez C.",
    grupo: "direccion",
    cargo: { es: "Director", en: "Director" },
    afiliacion: { es: "Académico FEN, Universidad de Chile", en: "Faculty, FEN, Universidad de Chile" },
    formacion: { es: "Ph.D. en Economía, University of British Columbia", en: "Ph.D. in Economics, University of British Columbia" },
    bio: {
      es: "Profesor asistente del Departamento de Control de Gestión y Sistemas de Información de la FEN desde 2022. Doctor en Economía por la University of British Columbia y magíster en Economía por la Universidad de Chile. Trabaja en tributación, economía pública, econometría y teoría de la decisión.",
      en: "Assistant Professor in FEN’s Department of Management Control and Information Systems since 2022. He holds a Ph.D. in Economics from the University of British Columbia and an M.A. in Economics from Universidad de Chile. His fields are taxation, public economics, econometrics and decision theory."
    },
    foto: "assets/img/equipo/pablo-gutierrez.jpg",
    web: "",
    firmas: ["P. Gutiérrez Cubillos"]
  },
  {
    id: "juan-diaz",
    nombre: "Juan Díaz M.",
    grupo: "academicos",
    cargo: { es: "Académico", en: "Faculty researcher" },
    afiliacion: { es: "Académico FEN, Universidad de Chile", en: "Faculty, FEN, Universidad de Chile" },
    formacion: { es: "Ph.D. en Estadística, Harvard University", en: "Ph.D. in Statistics, Harvard University" },
    foto: "assets/img/equipo/juan-diaz.jpg",
    web: "",
    firmas: ["J. D. Díaz"]
  },
  {
    id: "diego-vasquez",
    nombre: "Diego Vásquez D.",
    grupo: "academicos",
    cargo: { es: "Académico", en: "Faculty researcher" },
    afiliacion: { es: "Profesor asistente, Facultad de Economía y Negocios, Universidad Andrés Bello", en: "Assistant Professor, School of Economics and Business, Universidad Andrés Bello" },
    formacion: { es: "Ph.D. en Desarrollo Inclusivo y Sostenible, Universidad Loyola", en: "Ph.D. in Inclusive and Sustainable Development, Universidad Loyola" },
    foto: "assets/img/equipo/diego-vasquez.jpg",
    web: "",
    lineas: ["desigualdad"],
    firmas: ["D. Vásquez Díaz"]
  },
  {
    id: "pablo-troncoso",
    nombre: "Pablo Troncoso",
    grupo: "academicos",
    cargo: { es: "Académico", en: "Faculty researcher" },
    afiliacion: { es: "Académico, University of Houston", en: "Faculty, University of Houston" },
    formacion: { es: "Ph.D. en Economía, University of Georgia", en: "Ph.D. in Economics, University of Georgia" },
    foto: "assets/img/equipo/pablo-troncoso.jpg",
    web: "",
    firmas: ["P. A. Troncoso"]
  },
  {
    id: "javier-cortes",
    nombre: "Javier Cortés O.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Estudiante de doctorado en Economía, Yale University", en: "Ph.D. student in Economics, Yale University" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/javier-cortes.jpg",
    web: "https://jcortesorihuela.github.io",
    firmas: ["J. Cortés Orihuela"]
  },
  {
    id: "cristobal-munster",
    nombre: "Cristóbal Munster",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Ingeniería Comercial, FEN, Universidad de Chile", en: "Business and Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/cristobal-munster.jpg",
    web: "",
    firmas: []
  },
  {
    id: "marcelo-montes",
    nombre: "Marcelo Montes M.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Doctorado (c) en Economía, FEN, Universidad de Chile", en: "Ph.D. candidate in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/marcelo-montes.jpg",
    web: "",
    firmas: ["M. Montes Muñoz"]
  },
  {
    id: "javiera-parada",
    nombre: "Javiera Parada R.",
    grupo: "asociados",
    cargo: { es: "Investigadora asociada", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Economía, FEN, Universidad de Chile", en: "M.A. in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/javiera-parada.jpg",
    web: "",
    firmas: []
  },
  {
    id: "juan-duarte",
    nombre: "Juan Duarte A.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Economía, FEN, Universidad de Chile", en: "M.A. in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/juan-duarte.jpg",
    web: "",
    firmas: ["J. Duarte"]
  },
  {
    id: "bastian-castro",
    nombre: "Bastián Castro Nofal",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Economía, FEN, Universidad de Chile", en: "M.A. in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/bastian-castro.jpg",
    web: "https://bcastronofal.github.io",
    firmas: ["B. Castro Nofal"]
  },
  {
    id: "nicolas-aguilera",
    nombre: "Nicolás Aguilera M.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Análisis Económico, FEN, Universidad de Chile", en: "M.A. in Economic Analysis, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/nicolas-aguilera.jpg",
    web: "",
    firmas: []
  },
  {
    id: "roberto-jara",
    nombre: "Roberto Jara Q.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Economía, FEN, Universidad de Chile", en: "M.A. in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/roberto-jara.jpg",
    web: "",
    firmas: ["R. Jara Quintanilla"]
  },
  {
    id: "elias-nunez",
    nombre: "Elías Núñez D.",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster en Análisis Económico, FEN, Universidad de Chile", en: "M.A. in Economic Analysis, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/elias-nunez.jpg",
    web: "",
    firmas: []
  },
  {
    id: "cristian-valenzuela",
    nombre: "Cristian Valenzuela",
    grupo: "asociados",
    cargo: { es: "Investigador asociado", en: "Associate researcher" },
    afiliacion: { es: "Magíster (c) en Economía, FEN, Universidad de Chile", en: "M.A. candidate in Economics, FEN, Universidad de Chile" },
    formacion: { es: "", en: "" },
    foto: "assets/img/equipo/cristian-valenzuela.jpg",
    web: "",
    firmas: ["C. Valenzuela"]
  }
];
