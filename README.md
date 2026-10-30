# Sitio web del TIM Lab Chile

Sitio estático (HTML, CSS y JavaScript, sin dependencias externas) pensado para
publicarse gratis en **GitHub Pages**. Está en español e inglés: el botón ES | EN
de la cabecera cambia el idioma y el sitio recuerda la elección. El fondo es
blanco con el azul oscuro del sitio original (#0d0e55) y los colores fijos de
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

## 2. Publicar en GitHub, paso a paso

### 2.1 Crear tu cuenta personal
1. Entra a <https://github.com/signup> y crea una cuenta con tu correo.
   GitHub no permite compartir una misma cuenta entre varias personas, por eso
   cada persona usa la suya.
2. Activa la verificación en dos pasos: **Settings → Password and authentication
   → Two-factor authentication**. Usa una app autenticadora y guarda los códigos
   de recuperación en un lugar seguro.

### 2.2 Crear la organización del TIM
1. Arriba a la derecha, botón **+** → **New organization** → plan **Free**.
2. Nombre: `timlab-chile`. Correo de contacto: `timlabchile@gmail.com`.
   Indica que pertenece a tu cuenta personal.
3. En **People** invita como segundo *Owner* a Pablo u otra persona del lab, para
   que el sitio no dependa de una sola cuenta.

### 2.3 Crear el repositorio
1. Dentro de la organización: **Repositories → New repository**.
2. Nombre exacto: `timlab-chile.github.io`. Visibilidad: **Public**
   (GitHub Pages es gratis solo en repositorios públicos; todo lo que subas será
   visible, así que no subas borradores ni material interno).
3. No marques ninguna casilla (README, .gitignore, licencia). Crear.

### 2.4 Subir los archivos
1. En el repositorio vacío, haz clic en **uploading an existing file**.
2. Abre esta carpeta, selecciona **todo su contenido** (no la carpeta en sí) y
   arrástralo a la ventana de GitHub. Las carpetas `assets` y `data` se suben con
   su estructura. Confirma que `.nojekyll` aparezca en la lista (en Windows,
   activa *Ver → Elementos ocultos* si no lo ves).
3. Escribe un mensaje como "Primera versión del sitio" y pulsa **Commit changes**.

### 2.5 Activar GitHub Pages
1. En el repositorio: **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**, rama **main**,
   carpeta **/ (root)**, y guarda.
3. Espera uno o dos minutos. El sitio queda en <https://timlab-chile.github.io>.
   En la pestaña **Actions** puedes ver si la publicación terminó.

> **Si usas otro nombre** para la organización, busca `timlab-chile.github.io`
> en los archivos `.html` y reemplázalo por la dirección real. Aparece en las
> etiquetas que usan Google y las redes sociales para mostrar la vista previa.

### 2.6 Versión preliminar y ronda de ideas
Mientras el equipo revisa, el sitio muestra arriba una franja que dice
"Versión preliminar" y pide a Google no indexarlo, para que el borrador no
aparezca en búsquedas.

- Para que la franja tenga un botón **Deja tus ideas**, pega el enlace del
  formulario o documento compartido en `comentarios` dentro de `data/sitio.js`.
- Cuando el sitio esté listo: en `data/sitio.js` cambia `preliminar: true` por
  `preliminar: false`, y borra `robots.txt` del repositorio (abre el archivo →
  menú **⋯** → **Delete file**).

Puedes cambiar el sitio todas las veces que quieras: cada **Commit changes**
lo actualiza en uno o dos minutos y la dirección no cambia. Al subir una
versión nueva arrastrando la carpeta, GitHub reemplaza los archivos con el
mismo nombre pero **no borra** los que ya no existen; esos se eliminan a mano.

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

### Agregar o cambiar a una persona del equipo
1. Sube su foto a `assets/img/equipo/` (vertical, proporción 4:5, idealmente
   560 × 700 px, en `.jpg`). En GitHub: entra a la carpeta → **Add file → Upload files**.
2. Edita `data/equipo.js` y copia el bloque de alguien del mismo grupo.

### Agregar una noticia
Sube la foto (horizontal) a `assets/img/noticias/` y agrega un bloque al inicio
de `data/noticias.js`. Los párrafos van entre comillas y separados por comas.
Cada noticia aparece como una tarjeta; al hacer clic se abre el texto completo
en una ventana. La portada muestra las tres más recientes. Cada noticia tiene su
propio enlace (`noticias.html#id-de-la-noticia`) para compartirla.

### Cambiar los hallazgos de la portada
Las tres tarjetas de colores de "Lo que muestra nuestra investigación" están en
`index.html`. Cada uno tiene su texto en español y en inglés, y un enlace a la
publicación de origen.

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
   y un `CNAME` de `www` hacia `timlab-chile.github.io`.
4. Cuando GitHub confirme el dominio, activa **Enforce HTTPS**.
5. Reemplaza `https://timlab-chile.github.io` por el nuevo dominio en los
   archivos `.html` (búsqueda y reemplazo).

---

## 5. Antes de publicar, revisar

- Fotos del equipo: confirmar que cada foto corresponde a la persona correcta.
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
