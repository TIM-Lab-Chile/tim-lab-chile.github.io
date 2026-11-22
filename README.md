# Sitio web del TIM Lab Chile

Sitio estático (HTML, CSS y JavaScript, sin dependencias externas) pensado para
publicarse gratis en **GitHub Pages**. Está en español e inglés: el botón ES | EN
de la cabecera cambia el idioma y el sitio recuerda la elección. El fondo es
blanco con azul marino (#08093a) y los colores fijos de
cada línea. La tipografía es Geologica (licencia libre OFL, incluida en
`assets/fonts/`).

## Qué hay en esta carpeta

| Ruta | Para qué sirve |
|---|---|
| `index.html` | Inicio |
| `nosotros.html` | Misión, visión, objetivos y equipo |
| `impuestos.html`, `desigualdad.html`, `movilidad-social.html` | Una página por línea de investigación |
| `publicaciones.html` | Todas las publicaciones, con filtros y buscador |
| `noticias.html` | Noticias y actividades |
| `explora.html` | Mapa de movilidad por región, curva de Lorenz, calculadora del impuesto y matriz de movilidad |
| `404.html` | Página que GitHub muestra cuando un enlace no existe |
| `data/` | **El contenido que más cambia**: publicaciones, equipo, noticias, datos de contacto y resultados de movilidad por región |
| `assets/img/` | Logo, fotos del equipo, fotos de noticias e imagen para redes sociales |
| `assets/css/`, `assets/js/`, `assets/fonts/` | Diseño, lógica y tipografías. No hace falta tocarlos para actualizar contenido |
| `.nojekyll` | Archivo vacío que le indica a GitHub publicar los archivos tal cual. No lo borres |
| `robots.txt` | Solo para la versión preliminar: pide a Google no recorrer el sitio. Se borra al publicar la versión final |

---

## 1. Ver el sitio en tu computador

Haz doble clic en `index.html`. Se abre en el navegador y todo funciona, salvo
las tipografías: algunos navegadores no las cargan desde archivos locales y usan
una de reemplazo. Una vez publicado en GitHub se ven bien.

Si quieres verlo exactamente como quedará, abre una terminal en esta carpeta y
ejecuta `python -m http.server`; luego entra a `http://localhost:8000`.

---

## 2. Publicar en GitHub

### 2.1 Dónde está el sitio
- Organización en GitHub: **tim-lab-chile** (con guiones).
- Repositorio: **tim-lab-chile.github.io**. El nombre del repositorio debe ser
  exactamente el de la organización seguido de `.github.io`; así el sitio queda
  en la dirección principal **<https://tim-lab-chile.github.io>**.
- Si el repositorio se llama distinto (por ejemplo `timlab-chile.github.io`),
  GitHub lo publica en una subcarpeta (`…github.io/timlab-chile.github.io/`): la
  página de error sale sin diseño, `robots.txt` no funciona y la vista previa al
  compartir el enlace no muestra imagen. Para arreglarlo: **Settings → General →
  Repository name**, escribe `tim-lab-chile.github.io` y pulsa **Rename**.

### 2.2 Subir una versión nueva
1. En el repositorio, pulsa **Add file → Upload files**.
2. Abre esta carpeta en tu computador, selecciona **todo su contenido** (no la
   carpeta en sí) y arrástralo a la ventana de GitHub. Las carpetas `assets` y
   `data` se suben con su estructura.
3. Escribe un mensaje como "Revisión de noviembre" y pulsa **Commit changes**.
4. GitHub reemplaza los archivos que tienen el mismo nombre y agrega los
   nuevos, pero **no borra** los que ya no existen: esos se eliminan a mano
   (abre el archivo → menú **⋯** → **Delete file**).
5. En la pestaña **Actions** verás "pages build and deployment". Cuando aparezca
   el check verde (uno o dos minutos), el sitio está actualizado. Abre
   <https://tim-lab-chile.github.io> y recarga con **Ctrl + F5**.

`.nojekyll` ya está en el repositorio; no hace falta volver a subirlo (GitHub
no deja arrastrar archivos ocultos; si alguna vez se borra, créalo con **Add
file → Create new file**, nombre `.nojekyll`, sin contenido).

### 2.3 Versión preliminar y ronda de ideas
Mientras el equipo revisa, el sitio muestra arriba una franja que dice
"Versión preliminar" y pide a Google no indexarlo, para que el borrador no
aparezca en búsquedas.

- Para que la franja tenga un botón **Deja tus ideas**, pega el enlace del
  formulario o documento compartido en `comentarios` dentro de `data/sitio.js`.
- Cuando el sitio esté listo: en `data/sitio.js` cambia `preliminar: true` por
  `preliminar: false`, y borra `robots.txt` del repositorio.

### 2.4 Si hubiera que crear todo de nuevo
1. Cada persona usa su propia cuenta de GitHub, con verificación en dos pasos
   (**Settings → Password and authentication**).
2. **+ → New organization → Free**. En **People**, deja al menos dos *Owners*
   (por ejemplo, Pablo y quien administre el sitio).
3. **Repositories → New repository**, nombre `<organización>.github.io`,
   **Public**, sin marcar ninguna casilla.
4. Sube los archivos como en 2.2 y crea `.nojekyll` como se explica arriba.
5. **Settings → Pages → Deploy from a branch**, rama **main**, carpeta **/ (root)**.

---

## 3. Actualizar el contenido

Todo se puede hacer desde la web de GitHub, sin instalar nada: abre el archivo,
pulsa el ícono del lápiz (**Edit this file**), haz el cambio y pulsa
**Commit changes**. En uno o dos minutos el cambio aparece en el sitio.

### Agregar una publicación
Edita `data/publicaciones.js`. Copia un bloque completo `{ ... },`, pégalo al
inicio de la lista y cambia los datos. Las instrucciones de cada campo están al
comienzo del archivo. El sitio ordena por año, actualiza los contadores y la
muestra en la página de su línea.

Para que un autor del TIM aparezca destacado, escribe su nombre exactamente
igual que en el campo `firmas` de `data/equipo.js` (por ejemplo,
`"P. Gutiérrez Cubillos"`).

Los campos `revista` y `detalle` aceptan texto simple o `{ es: "...", en: "..." }`
cuando cambian según el idioma (por ejemplo, "Documento de trabajo" / "Working
paper"). Si el resumen no es el abstract de los autores, anótalo en
`nota_sitio` (no se muestra) para reemplazarlo después. Cuando un documento de
trabajo se publica en una revista, actualiza el mismo bloque (título, revista,
detalle, año, `tipo: "articulo"` y enlace al DOI) sin cambiar su `id`, para que
los enlaces del sitio sigan funcionando.

### Agregar o cambiar a una persona del equipo
1. Sube su foto a `assets/img/equipo/` (vertical, proporción 4:5, idealmente
   560 × 700 px, en `.jpg`). En GitHub: entra a la carpeta → **Add file → Upload files**.
   Opcional: sube también una versión cuadrada de 144 × 144 px con el mismo
   nombre a `assets/img/equipo/mini/` (se usa en las fotos chicas y carga más
   rápido). Si no existe, el sitio usa la foto grande.
2. Edita `data/equipo.js` y copia el bloque de alguien del mismo grupo.

### Agregar una noticia
Agrega un bloque al inicio de `data/noticias.js` (las instrucciones de cada
campo están al comienzo del archivo). Los párrafos van entre comillas y
separados por comas. Tipos posibles: `publicacion`, `seminario`,
`conferencia`, `prensa`, `columna` u `otro`. Si no sabes el día exacto, la
fecha puede ser solo `"AAAA-MM"`. La foto es opcional: súbela (horizontal) a
`assets/img/noticias/`; sin foto, la tarjeta muestra el año y el ícono de la
línea de investigación. La página de noticias tiene filtros por tipo.
Cada noticia aparece como una tarjeta; al hacer clic se abre el texto completo
en una ventana. La portada muestra las tres más recientes. Cada noticia tiene su
propio enlace (`noticias.html#id-de-la-noticia`) para compartirla.

### Cambiar los hallazgos de la portada
Las tres tarjetas de colores de "Lo que muestra nuestra investigación" están en
`index.html`. Cada una tiene su texto en español y en inglés, y un enlace a la
publicación de origen (`publicaciones.html#pub-<id>` abre esa publicación con
su resumen desplegado).

### Actualizar el mapa de movilidad por región
Los valores están en `data/movilidad-regional.js`, con la fuente y la
explicación al comienzo del archivo. Se leyeron de la Figura 3 del artículo de
*Regional Studies* (2023); si consiguen la Tabla A4 del apéndice, basta con
reemplazar los números. Los contornos de las regiones están en
`assets/js/mapa-chile.js` y no hace falta tocarlos.

### Cambiar correo o redes sociales
Edita `data/sitio.js`. Si completas Instagram o LinkedIn, aparecen solos en el
pie de página.

### Cambiar textos fijos (misión, descripción de una línea, etc.)
Están en los archivos `.html`. Cada texto aparece dos veces, una con
`data-l="es"` (español) y otra con `data-l="en"` (inglés). Cambia ambas.

### Cambiar la tipografía
La fuente se define en un solo lugar: el comienzo de `assets/css/styles.css`
(bloques `@font-face` y la variable `--sans`). Para usar otra, por ejemplo
Codec Pro (de Zetafonts, que es comercial y requiere una licencia web):
1. Sube los archivos `.woff2` a `assets/fonts/`.
2. En `styles.css`, cambia el nombre del archivo en `src: url(...)` y el nombre
   de la familia (`font-family`) en los `@font-face` y en `--sans`.
3. En los archivos `.html`, la línea `<link rel="preload" ...woff2>` apunta al
   archivo de la fuente; cámbiala también (o bórrala).

### Si no ves un cambio
El navegador guarda una copia de los archivos para cargar más rápido. Recarga
forzando la descarga con **Ctrl + F5** (Windows) o **Cmd + Shift + R** (Mac).
En las páginas `.html`, los archivos de diseño y datos llevan al final un
código como `styles.css?v=bcd7f896`. Si editas `styles.css` o un `.js` y
quieres que todos los visitantes vean el cambio de inmediato, cambia ese código
por cualquier otro en las páginas que lo usan. Si no lo cambias, el cambio
igual aparece solo en unos 10 minutos.

### Si algo se rompe
Casi siempre es una coma o unas comillas que faltan en un archivo de `data/`.
Si una sección queda vacía, revisa el último cambio. En GitHub, la pestaña
**History** del archivo permite ver y deshacer cualquier cambio anterior.

---

## 4. Dominio propio (más adelante)

1. Inscribe el dominio (por ejemplo `timlab.cl`) en <https://www.nic.cl>.
2. En el repositorio: **Settings → Pages → Custom domain**, escribe el dominio
   y guarda. GitHub crea un archivo `CNAME` en el repositorio.
3. En el panel de NIC Chile, configura los registros DNS que indica la
   documentación de GitHub Pages ("Managing a custom domain for your GitHub
   Pages site"). Normalmente son cuatro registros `A` para el dominio principal
   y un `CNAME` de `www` hacia `tim-lab-chile.github.io`.
4. Cuando GitHub confirme el dominio, activa **Enforce HTTPS**.
5. Reemplaza `https://tim-lab-chile.github.io` por el nuevo dominio en los
   archivos `.html` (búsqueda y reemplazo).

---

## 5. Antes de publicar, revisar

- Fotos del equipo: confirmar que cada foto corresponde a la persona correcta.
- Noticias: se agregaron 19 a partir de notas de la FEN, la U. de Chile,
  prensa y LinkedIn (revisión de noviembre de 2026). Los textos son propios;
  conviene que cada protagonista revise la suya.
- Publicaciones: en la revisión de noviembre de 2026 se corrigieron datos de 26
  entradas contra Crossref, IDEAS y las editoriales, y se agregaron 3 nuevas.
  Pendiente de confirmar: el año de "Chotikapanich Meets Pareto" (SSRN lo
  registra en 2023; el sitio dice 2025) y los resúmenes marcados con
  `nota_sitio`.
- Publicaciones: los resúmenes en español son traducciones; conviene que los
  autores las revisen. Se omitieron "Structural barriers to long-term
  productivity growth…" (2013), que no tenía enlace ni resumen verificable, y
  "A note on the undercover relationship between the Chotikapanich Lorenz curve
  and the Pareto distribution" (2024), que parece una versión anterior de
  "Chotikapanich Meets Pareto".
- Redes sociales: agregar los enlaces en `data/sitio.js`.
- Mapa de movilidad: confirmar con los autores los valores por región
  (idealmente con la Tabla A4 del apéndice del artículo).
- Herramientas de Explora: la escala del impuesto global complementario
  corresponde al año tributario 2026; si cambia la ley, se actualiza en
  `assets/js/charts.js` (constante `BRACKETS`).
