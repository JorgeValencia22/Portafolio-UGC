# Portafolio — Agencia de videos publicitarios UGC con IA

Sitio web de una página, en español, para vender anuncios verticales estilo UGC creados con inteligencia artificial. Está hecho solo con **HTML5, CSS3 y JavaScript vanilla**: sin frameworks, sin paso de compilación, sin backend y sin dependencias externas. Se puede abrir en local y publicar gratis en GitHub Pages.

---

## 1. Lo que incluye

- **Portada** con el titular «Tu producto es real. Tu creador no tiene por qué serlo.», botones «Ver nuestros trabajos» y «Solicitar presupuesto», y tres piezas destacadas en formato 9:16.
- **Portafolio** con 46 videos verticales reales en una rejilla 9:16, filtros por categoría (**Mascotas**, **Tecnología** y **Hogar**) y visor ampliado con reproductor.
- **Servicios** (5): videos publicitarios UGC, anuncios con presentadores virtuales, videos para Instagram Reels, creatividades para TikTok y variaciones de anuncios.
- **Proceso** en 4 pasos.
- **Precios** en pesos chilenos: Starter $15.000 (3 videos), Business $45.000 (8 videos, destacado) y Pro $60.000 (10 videos), cada uno con su botón «Contratar …».
- **Preguntas frecuentes** en acordeón (6 preguntas) con datos estructurados `FAQPage` para Google.
- **Contacto** con el titular «Tu próximo anuncio comienza aquí.», botón de WhatsApp con mensaje automático y vista previa del mensaje.
- **Menú móvil** a pantalla completa, cabecera que se oculta al bajar, animaciones suaves (respetan «reducir movimiento»), foco accesible en el visor y el menú, y `404.html` con la identidad del sitio.

Todo el contenido editable (marca, WhatsApp, textos, precios, preguntas, categorías y videos) vive en **`config.js`**.

---

## 2. Ver el sitio en local

No necesita instalación. Elige una de estas opciones:

1. **Doble clic en `index.html`**: se abre en el navegador y funciona completo.
2. **Servidor local** (recomendado para probar como en producción). Desde la carpeta del proyecto:

   ```bash
   # Con Python 3
   python -m http.server 8000

   # o con Node.js
   npx serve .
   ```

   Luego abre `http://localhost:8000`.

> El botón de WhatsApp ya está conectado al número configurado en `config.js` (`+56 9 9108 7645`). Si algún día dejas `whatsapp.number` vacío, los botones muestran un aviso en pantalla en lugar de abrir el chat.

---

## 3. Configurar el sitio (`config.js`)

Abre `config.js` con cualquier editor de texto. Todo está comentado en español. Guarda los cambios y recarga con `Ctrl + F5`.

> Si una sección aparece vacía o el sitio deja de cargar, casi siempre es un error de sintaxis en `config.js` (una coma o comilla de más). Abre la consola del navegador con `F12 → Consola` para ver la línea exacta.

### 3.1 Marca, SEO y WhatsApp

```js
brand: { name: "UGC Estudio", descriptor: "Publicidad UGC con inteligencia artificial" },

seo: {
  title: "...",          // título de la pestaña y de Google
  description: "...",    // meta descripción
  locale: "es_CL",
  siteUrl: "https://jorgevalencia22.github.io/Portafolio-UGC/" // URL pública, con barra final (ver sección 5)
},

whatsapp: {
  number: "56991087645", // ← +56 9 9108 7645, solo dígitos
  message: "Hola, quiero cotizar videos publicitarios UGC con IA para mi negocio.",
  messages: {
    general: "...",      // botón «Hablemos», contacto y pie
    hero: "...",         // botón «Solicitar presupuesto»
    plan: "Hola, quiero contratar el plan {plan} ({price}).",
    project: "Hola, quiero un video estilo UGC como la pieza de {category} ...",
    faq: "..."           // enlaces «Pregúntanos» y «Escríbenos y te orientamos»
  }
}
```

- **Formato del número**: código de país + número, solo dígitos, sin `+`, sin espacios ni guiones. Para Chile: `56` + los 9 dígitos (por ejemplo, `56991087645`).
- **Marcadores**: `{plan}`, `{price}` y `{category}` se reemplazan automáticamente en los botones de cada plan y dentro del visor de cada video.
- **Marca**: el nombre se actualiza en la cabecera, el menú móvil, el pie, el título de la página y los datos estructurados. «UGC Estudio» es un nombre de ejemplo: cámbialo por el tuyo. Para cambiar el logotipo o el favicon, edita `assets/favicon.svg` y `assets/apple-touch-icon.png`.
- **SEO**: si cambias `seo.title`, `seo.description` o la marca, actualiza también las etiquetas equivalentes escritas directamente en el `<head>` de `index.html` (título, descripción, Open Graph y Twitter), porque las redes sociales las leen sin ejecutar JavaScript.

### 3.2 Portada (`hero`)

- `line1` y `line2` forman el titular (la segunda línea se muestra en cursiva editorial).
- `featured`: ids de hasta 3 videos de `portfolio.items` que aparecen como piezas destacadas en la portada. Se reproducen en bucle y sin sonido, así que conviene elegir piezas que puedas mostrar sin problemas. Si cambias esos videos, actualiza también estos ids.
- El texto bajo las piezas (`caption`) y los botones (`primaryCta`, `secondaryCta`) también son editables.

### 3.3 Portafolio: categorías, videos y cómo agregar más

El portafolio tiene **46 piezas reales** organizadas en tres categorías. Ninguna lleva etiqueta Demo, por lo que el aviso de demostración no se muestra.

| Categoría | `id` | Piezas | Contenido |
| --- | --- | --- | --- |
| Mascotas | `mascotas` | 20 | **Huellita**: 19 escenas de la historia (perro perdido, búsqueda, reencuentro) + el anuncio final editado de las placas con QR. |
| Tecnología | `tecnologia` | 25 | **Domovisión**: presentadores en distintos escenarios muestran una cámara de seguridad con panel solar (living, auto, campo, bosque, construcción y tomas del producto). |
| Hogar | `hogar` | 1 | **Porta-Monster**: anuncio final editado del porta-lata impreso en 3D. |

Cada tarjeta muestra la categoría (antetítulo), el título de la marca (`title`) y una descripción breve. El visor ampliado muestra además la categoría junto a la duración y el botón «Quiero un video así», que abre WhatsApp con el mensaje `project` indicando la categoría de la pieza.

**Campos de cada video en `portfolio.items`:**

```js
{
  id: "domovision-01",                    // único; no lo repitas
  category: "tecnologia",                 // debe existir en portfolio.categories
  title: "Domovisión",                    // nombre visible (marca, producto o campaña)
  shortTitle: "Huellita",                 // opcional: versión corta para las piezas del hero
  description: "Presentadora en un living…",  // texto real, sin inventar datos
  duration: "00:08",                      // referencial: se actualiza sola con la duración real del MP4
  src: "assets/videos/domovision-01.mp4",
  poster: "assets/posters/domovision-01.webp"
  // demo: true                           // opcional: muestra la etiqueta «Demo» y el aviso de demostración
}
```

- **Para agregar un video nuevo:**
  1. Prepara el archivo en formato vertical **9:16** (720 × 1280 o 1080 × 1920), **MP4 con códec H.264** (`yuv420p`) y audio **AAC**, con `faststart`:
     ```bash
     ffmpeg -i anuncio-original.mp4 -c:v libx264 -preset medium -crf 26 -profile:v high -pix_fmt yuv420p \
            -c:a aac -b:a 96k -ac 2 -movflags +faststart assets/videos/mi-anuncio.mp4
     ```
  2. Genera una portada `.webp` (idealmente de menos de 150 KB):
     ```bash
     ffmpeg -ss 2 -i assets/videos/mi-anuncio.mp4 -frames:v 1 -vf "scale=720:-2" -c:v libwebp -quality 82 assets/posters/mi-anuncio.webp
     ```
  3. Copia ambos archivos en `assets/videos/` y `assets/posters/`, con nombres en minúsculas y sin espacios.
  4. Copia un objeto de `portfolio.items`, cámbiale `id`, `category`, `title`, `description`, `src` y `poster`. Si quieres que aparezca en la portada, agrega su `id` a `hero.featured`.
- **Piezas Demo**: si algún día quieres publicar una pieza de muestra, agrégale `demo: true`. La tarjeta y el visor mostrarán la etiqueta «Demo» y, si hay al menos una visible, aparecerá el texto de `portfolio.demoNotice`. Hoy no hay ninguna.
- **Para agregar o quitar categorías:** edita `portfolio.categories` (`id` único en minúsculas y `name` visible). Los filtros, el índice de la portada, el pie de página y los datos estructurados se actualizan solos. Si eliminas una categoría, reasigna o elimina los videos que la usaban.
- **Textos del portafolio:** `heading`, `lede`, `allLabel`, `emptyMessage`, `demoNotice` y `labels` (`play` es el texto del botón «Ver video» de cada tarjeta; `cta` y `hint` se usan dentro del visor).

**Sobre el material publicado:** los 46 videos se optimizaron para web a partir de los archivos originales (de 205,7 MB a unos 59 MB en videos, más 3,6 MB de portadas). Los clips de Domovisión y Huellita se volvieron a codificar a 720 × 1280 (H.264, CRF 26, audio AAC 96 kbps); los dos anuncios editados de `Editados/` se mantuvieron tal cual, solo reempaquetados para reproducción progresiva. En `config.js` hay comentarios sobre dos piezas que conviene revisar antes de difundir el sitio: el anuncio de Huellita incluye lenguaje coloquial en sus subtítulos, y el de Porta-Monster muestra la marca Monster Energy y un fotograma con el parecido de una persona real. Si prefieres no publicarlas, borra su objeto de `portfolio.items` (y su `id` de `hero.featured` si corresponde).

### 3.4 Servicios, proceso, precios y preguntas frecuentes

- `services.items`: título y texto de cada servicio. `process.steps`: título y texto de cada paso (la numeración 01–04 se genera sola).
- `pricing.plans`: cada plan tiene `id`, `name`, `tagline`, `price` (número sin puntos), `currency`, `featured` (destaca el plan en negro y lo coloca primero en móvil), `badge` (solo si es destacado) y `features`. Los precios se formatean automáticamente con `Intl.NumberFormat("es-CL")`.
  - **Starter** — $15.000 CLP: 3 videos · 20–30 segundos · Sin subtítulos.
  - **Business** — $45.000 CLP (recomendado): 8 videos · 30 segundos · Subtítulos.
  - **Pro** — $60.000 CLP: 10 videos · 30–45 segundos · Subtítulos.
- `pricing.lede`, `pricing.note`, `pricing.closing` y `pricing.ctaLabel` (admite `{plan}`) son editables.
- `faq.items`: pares `q` / `a`. Los datos estructurados `FAQPage` se generan desde aquí. En `config.js` hay dos comentarios `TODO`:
  - **¿Cuánto demora la entrega?** → ajusta la respuesta con tus plazos reales.
  - **¿Incluye modificaciones?** → define cuántas rondas de ajustes incluye cada plan.
- `contact`, `footer` y `ui`: titulares y textos de botones (por ejemplo, el aviso cuando falta configurar WhatsApp).

---

## 4. Estructura del proyecto

```text
Portafolio/
├── index.html                  Estructura semántica de la página
├── config.js                   ★ Todo el contenido editable (marca, WhatsApp, precios, videos…)
├── 404.html                    Página de error con la identidad del sitio (autocontenida)
├── robots.txt                  Indexación para buscadores
├── .nojekyll                   Evita el procesamiento de Jekyll en GitHub Pages
├── README.md                   Este archivo
└── assets/
    ├── css/styles.css          Sistema de diseño completo (variables, secciones, responsive)
    ├── js/main.js              Renderizado desde config.js e interacciones (vanilla JS)
    ├── fonts/                  Tipografías autoalojadas (Instrument Sans e Instrument Serif, SIL OFL)
    ├── videos/                 46 videos MP4 (9:16, H.264 + AAC)
    ├── posters/                46 portadas .webp (una por video)
    ├── favicon.svg             Icono del sitio
    ├── apple-touch-icon.png    Icono para iOS (180 × 180)
    └── og-image.png            Imagen para compartir en redes (1200 × 630)
```

- **Sin rutas absolutas**: todos los recursos se referencian con rutas relativas, así que el sitio funciona en `usuario.github.io/repositorio/` o en cualquier subcarpeta.
- **Tipografías**: Instrument Sans (variable 400–700) e Instrument Serif (cursiva editorial) se cargan desde `assets/fonts/` con `@font-face`; no se llama a Google Fonts ni a ningún CDN.
- **Peso total**: el sitio completo (HTML, CSS, JS, fuentes, 46 videos y 46 portadas) ronda los 63 MB; la portada solo descarga los pósters visibles y los metadatos de sus tres videos.

---

## 5. Publicar gratis en GitHub Pages

> **Estado actual:** el sitio ya está publicado en **https://jorgevalencia22.github.io/Portafolio-UGC/** desde el repositorio **https://github.com/JorgeValencia22/Portafolio-UGC** (rama `main`, carpeta raíz). Para actualizarlo, haz tus cambios en esta carpeta y ejecuta `git add -A`, `git commit -m "..."` y `git push`; GitHub Pages vuelve a publicar solo en 1–2 minutos.

1. Crea un repositorio en GitHub (por ejemplo `portafolio-ugc`). Puede ser público o privado (Pages también funciona en repos privados con cuenta gratuita).
2. Sube **el contenido de esta carpeta** (no la carpeta contenedora) a la rama `main`. Con Git:

   ```bash
   git init
   git add .
   git commit -m "Portafolio UGC"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

   También puedes usar *Add file → Upload files* en la web de GitHub. Ten en cuenta que la web de GitHub limita a 100 archivos por carga: con 46 videos y 46 portadas, usa Git o sube por carpetas.

3. En el repositorio, entra a **Settings → Pages**. En *Build and deployment* elige **Source: Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarda.
4. Espera 1–2 minutos. Tu sitio quedará en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.
5. **URL pública y vista previa en redes**: ya está configurado para el repositorio actual.
   - En `config.js`, `seo.siteUrl` tiene `https://jorgevalencia22.github.io/Portafolio-UGC/`. Con ese valor el sitio genera la etiqueta `canonical`, `og:url` y la URL absoluta de la imagen social.
   - En `index.html`, `og:image`, `og:url` y `twitter:image` ya usan la URL absoluta `https://jorgevalencia22.github.io/Portafolio-UGC/assets/og-image.png` (las redes sociales leen esas etiquetas sin ejecutar JavaScript, por lo que necesitan la URL completa).
   - Si cambias de usuario, de repositorio o de dominio, actualiza `seo.siteUrl` en `config.js` y esas tres etiquetas en `index.html`.
6. **Dominio propio (opcional)**: en *Settings → Pages → Custom domain* agrega tu dominio y crea el registro DNS que indique GitHub. Con dominio propio, la raíz del sitio es `/` y `siteUrl` sería `https://tudominio.cl/`.

Notas sobre GitHub Pages:

- `404.html` se muestra automáticamente en cualquier dirección inexistente del sitio (su botón «Volver al inicio» detecta si el sitio está en la raíz o en una subcarpeta tipo `/repositorio/`).
- `.nojekyll` ya está incluido para que GitHub sirva los archivos tal cual.
- Al actualizar archivos, haz *commit* y *push*; Pages vuelve a publicar solo. Si no ves los cambios, fuerza la recarga (`Ctrl + F5`).

---

## 6. Qué revisar antes de publicar

- [ ] `whatsapp.number` tiene tu número real (`56991087645` por defecto) y probaste al menos un botón desde un teléfono.
- [ ] Reemplazaste «UGC Estudio» por tu nombre comercial en `config.js` y en las etiquetas del `<head>` de `index.html`.
- [ ] Revisaste el contenido de las 46 piezas (textos en pantalla, marcas y personas) y decidiste si quieres mantenerlas todas; en especial el anuncio de Huellita y el de Porta-Monster.
- [ ] Precios, nombres y características de los planes están vigentes.
- [ ] Completaste las respuestas marcadas con `TODO` (plazo de entrega y modificaciones incluidas).
- [ ] Revisaste el sitio en tu celular: menú, filtros, videos y botón de WhatsApp.
- [ ] Si usas dominio propio o cambias de repositorio, actualizaste `seo.siteUrl` en `config.js` y `og:url`, `og:image` y `twitter:image` en `index.html` (hoy apuntan a `https://jorgevalencia22.github.io/Portafolio-UGC/`).

---

## 7. Detalles técnicos y solución de problemas

- **¿Los botones de WhatsApp muestran un aviso?** Falta completar `whatsapp.number` en `config.js` (o tiene caracteres que no son dígitos).
- **¿No aparecen videos o secciones?** Revisa la consola (`F12 → Consola`) buscando errores de `config.js`. También verifica que las rutas de `src` y `poster` existan y que las mayúsculas/minúsculas coincidan (GitHub Pages distingue mayúsculas).
- **¿El video no se ve en el visor?** Confirma que el archivo sea MP4 con códec H.264 y audio AAC (o sin audio). Los formatos HEVC o WebM no son compatibles con todos los navegadores.
- **Rendimiento**: las tarjetas cargan solo los metadatos del video y muestran el póster; la vista previa al pasar el cursor y el visor son los que reproducen el archivo. En pantallas táctiles y con «reducir movimiento» activado no hay reproducción automática. Las 46 portadas pesan unos 3,6 MB en total y los videos unos 59 MB, así que la carga inicial es liviana.
- **Accesibilidad**: navegación completa por teclado, enlace «Saltar al contenido», foco atrapado en el menú móvil y en el visor, cierre con `Esc`, atributos `aria-*`, textos alternativos y contraste AA. El color de acento (`#FF4A1A`) siempre lleva texto oscuro encima.
- **Animaciones**: todas las animaciones de entrada y el autoplay decorativo se desactivan con la preferencia del sistema `prefers-reduced-motion: reduce`.
- **Datos estructurados**: `main.js` inyecta `ProfessionalService` (con las ofertas de los planes) y `FAQPage` a partir de `config.js`.
- **Diseño**: paleta de papel `#F0F0EB`, tinta `#0C0C0D` y una sola señal naranja `#FF4A1A`; tipografías Instrument Sans e Instrument Serif; estilos en `assets/css/styles.css`, organizados por secciones e indexados al inicio del archivo.
