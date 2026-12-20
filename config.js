/* ==========================================================================
   CONFIGURACIÓN DEL SITIO — Portafolio de publicidad UGC con IA
   --------------------------------------------------------------------------
   Este es el único archivo que necesitas editar para personalizar el sitio:
   nombre comercial, WhatsApp, textos, precios, preguntas frecuentes,
   categorías y videos del portafolio.

   · Guarda los cambios y recarga la página (Ctrl + F5).
   · No borres comas ni llaves. Si algo deja de aparecer, abre la consola del
     navegador (F12 → Console): casi siempre es un error de sintaxis aquí.
   · Los textos van entre comillas dobles "..." y pueden llevar tildes.
   · Para sumar un video al portafolio, copia un objeto de `portfolio.items`,
     cámbiale el id y apunta `src` y `poster` a tus archivos.
   ========================================================================== */

window.SITE_CONFIG = {

  /* ---------- Marca ---------- */
  brand: {
    name: "UGC Estudio",                                   // ← Reemplaza por tu nombre comercial
    descriptor: "Publicidad UGC con inteligencia artificial"
  },

  /* ---------- SEO ---------- */
  seo: {
    title: "UGC Estudio — Videos publicitarios UGC con inteligencia artificial",
    description: "Creamos videos publicitarios estilo UGC con inteligencia artificial para tu negocio: anuncios verticales con presentadores virtuales y edición profesional. Planes desde $15.000 CLP.",
    locale: "es_CL",
    // URL pública del sitio, con barra final. Si usas dominio propio, cámbiala aquí.
    // Con este valor el sitio genera la etiqueta canonical, og:url y la URL absoluta de la imagen social.
    siteUrl: "https://jorgevalencia22.github.io/Portafolio-UGC/"
  },

  /* ---------- WhatsApp ---------- */
  whatsapp: {
    // Número de contacto en formato internacional, solo dígitos, sin "+",
    // espacios ni guiones. Chile: 56 + 9 dígitos. Ejemplo: "56912345678".
    number: "56991087645",

    // Mensaje automático del botón principal de contacto.
    message: "Hola, quiero cotizar videos publicitarios UGC con IA para mi negocio.",

    // Mensajes automáticos según el botón que se apriete.
    // {plan}, {price} y {category} se reemplazan automáticamente.
    messages: {
      general: "Hola, quiero cotizar videos publicitarios UGC con IA para mi negocio.",
      hero: "Hola, quiero solicitar un presupuesto de videos publicitarios UGC con IA.",
      plan: "Hola, quiero contratar el plan {plan} ({price}).",
      project: "Hola, quiero un video estilo UGC como la pieza de {category} que vi en su portafolio.",
      faq: "Hola, tengo una consulta sobre sus servicios de videos UGC con IA."
    }
  },

  /* ---------- Navegación ---------- */
  nav: [
    { label: "Portafolio", href: "#portafolio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Proceso", href: "#proceso" },
    { label: "Precios", href: "#precios" },
    { label: "Preguntas", href: "#preguntas" }
  ],
  navCta: "Hablemos",

  /* ---------- Hero (portada) ---------- */
  hero: {
    line1: "Tu producto es real.",
    line2: "Tu creador no tiene por qué serlo.",
    subtitle: "Creamos videos publicitarios estilo UGC utilizando inteligencia artificial, para que tu negocio tenga contenido profesional sin necesitar actores ni sesiones de grabación tradicionales.",
    primaryCta: "Ver nuestros trabajos",          // baja al portafolio
    secondaryCta: "Solicitar presupuesto",        // abre WhatsApp
    caption: "Anuncios reales en formato 9:16.",
    // ids de los videos de `portfolio.items` que se ven en la portada (máx. 3).
    // Se reproducen en bucle y sin sonido: elige piezas que puedas mostrar sin problemas.
    featured: ["huellita-anuncio", "domovision-01", "domovision-19"]
  },

  /* ---------- Portafolio ---------- */
  portfolio: {
    heading: "Portafolio",
    lede: "Anuncios verticales 9:16, pensados para redes sociales y pauta. Explora por categoría y abre cada pieza para verla en detalle.",
    allLabel: "Todos",
    emptyMessage: "Todavía no hay piezas en esta categoría.",
    // Aviso que aparece bajo los filtros solo si hay piezas marcadas con demo: true.
    demoNotice: "Las piezas marcadas como Demo son demostraciones del formato y se reemplazan por anuncios reales a medida que se producen.",
    labels: {
      play: "Ver video",                          // texto del botón de cada tarjeta y de su aria-label
      cta: "Quiero un video así",                 // botón dentro del visor del video
      hint: "Se abre WhatsApp con un mensaje listo para enviar. Puedes editarlo antes."
    },

    // Categorías del portafolio. El "id" se usa en cada video (`category`).
    categories: [
      { id: "mascotas", name: "Mascotas" },
      { id: "tecnologia", name: "Tecnología" },
      { id: "hogar", name: "Hogar" }
    ],

    // Videos del portafolio.
    // · title: nombre visible de la pieza (marca, producto o campaña). Opcional.
    // · shortTitle: versión corta para las piezas destacadas del hero (opcional).
    // · description: texto que aparece bajo el título y en el visor.
    // · src: archivo MP4 vertical (9:16, H.264). · poster: imagen de portada.
    // · duration: se actualiza sola al cargar el video; puedes dejarla como referencia.
    // · demo: true muestra la etiqueta "Demo". Omítelo en videos reales.
    items: [
      /* --- Huellita · anuncio final editado (Mascotas) --- */
      // Sus subtítulos incluyen lenguaje coloquial.
      {
        id: "huellita-anuncio",
        category: "mascotas",
        title: "Huellita — Anuncio final",
        shortTitle: "Huellita",
        description: "Anuncio final para las placas de identificación con QR de Huellita: perros con su placa, subtítulos y cierre con el producto.",
        duration: "00:13",
        src: "assets/videos/huellita-anuncio.mp4",
        poster: "assets/posters/huellita-anuncio.webp"
      },

      /* --- Domovisión · cámara de seguridad con panel solar (Tecnología) --- */
      {
        id: "domovision-01",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living sostiene la cámara de seguridad con su panel solar.",
        duration: "00:08",
        src: "assets/videos/domovision-01.mp4",
        poster: "assets/posters/domovision-01.webp"
      },
      {
        id: "domovision-02",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living conversa a cámara con la cámara de seguridad en el regazo.",
        duration: "00:08",
        src: "assets/videos/domovision-02.mp4",
        poster: "assets/posters/domovision-02.webp"
      },
      {
        id: "domovision-03",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living habla a cámara en plano cercano.",
        duration: "00:08",
        src: "assets/videos/domovision-03.mp4",
        poster: "assets/posters/domovision-03.webp"
      },
      {
        id: "domovision-04",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en el auto muestra la cámara de seguridad y el panel solar.",
        duration: "00:08",
        src: "assets/videos/domovision-04.mp4",
        poster: "assets/posters/domovision-04.webp"
      },
      {
        id: "domovision-05",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living habla a cámara con la cámara y el panel solar en primer plano.",
        duration: "00:08",
        src: "assets/videos/domovision-05.mp4",
        poster: "assets/posters/domovision-05.webp"
      },
      {
        id: "domovision-06",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en el auto conversa a cámara con la cámara y el panel solar en mano.",
        duration: "00:06",
        src: "assets/videos/domovision-06.mp4",
        poster: "assets/posters/domovision-06.webp"
      },
      {
        id: "domovision-07",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living acerca la cámara de seguridad a su rostro mientras habla a cámara.",
        duration: "00:08",
        src: "assets/videos/domovision-07.mp4",
        poster: "assets/posters/domovision-07.webp"
      },
      {
        id: "domovision-08",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en el auto sostiene la cámara y señala el panel solar.",
        duration: "00:08",
        src: "assets/videos/domovision-08.mp4",
        poster: "assets/posters/domovision-08.webp"
      },
      {
        id: "domovision-09",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en el auto presenta la cámara de seguridad y su panel solar.",
        duration: "00:08",
        src: "assets/videos/domovision-09.mp4",
        poster: "assets/posters/domovision-09.webp"
      },
      {
        id: "domovision-10",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living habla a cámara con la cámara de seguridad en primer plano.",
        duration: "00:08",
        src: "assets/videos/domovision-10.mp4",
        poster: "assets/posters/domovision-10.webp"
      },
      {
        id: "domovision-11",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living levanta la cámara de seguridad para mostrarla.",
        duration: "00:08",
        src: "assets/videos/domovision-11.mp4",
        poster: "assets/posters/domovision-11.webp"
      },
      {
        id: "domovision-12",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en el auto señala la cámara de seguridad mientras habla.",
        duration: "00:08",
        src: "assets/videos/domovision-12.mp4",
        poster: "assets/posters/domovision-12.webp"
      },
      {
        id: "domovision-13",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentadora en un living sonríe a cámara con la cámara y el panel solar.",
        duration: "00:08",
        src: "assets/videos/domovision-13.mp4",
        poster: "assets/posters/domovision-13.webp"
      },
      {
        id: "domovision-14",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en un bosque, estilo selfie, con la cámara instalada en un poste detrás.",
        duration: "00:08",
        src: "assets/videos/domovision-14.mp4",
        poster: "assets/posters/domovision-14.webp"
      },
      {
        id: "domovision-15",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en un bosque muestra el celular con la cámara instalada al fondo.",
        duration: "00:08",
        src: "assets/videos/domovision-15.mp4",
        poster: "assets/posters/domovision-15.webp"
      },
      {
        id: "domovision-16",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en un bosque habla a cámara con la cámara de seguridad instalada detrás.",
        duration: "00:08",
        src: "assets/videos/domovision-16.mp4",
        poster: "assets/posters/domovision-16.webp"
      },
      {
        id: "domovision-17",
        category: "tecnologia",
        title: "Domovisión",
        description: "Hombre con gorra y overol sostiene la cámara de seguridad en un campo.",
        duration: "00:08",
        src: "assets/videos/domovision-17.mp4",
        poster: "assets/posters/domovision-17.webp"
      },
      {
        id: "domovision-18",
        category: "tecnologia",
        title: "Domovisión",
        description: "Primer plano de la cámara de seguridad con panel solar instalada en un poste de madera.",
        duration: "00:04",
        src: "assets/videos/domovision-18.mp4",
        poster: "assets/posters/domovision-18.webp"
      },
      {
        id: "domovision-19",
        category: "tecnologia",
        title: "Domovisión",
        description: "La cámara de seguridad con panel solar instalada en un cerco, de noche y con la luz encendida.",
        duration: "00:04",
        src: "assets/videos/domovision-19.mp4",
        poster: "assets/posters/domovision-19.webp"
      },
      {
        id: "domovision-20",
        category: "tecnologia",
        title: "Domovisión",
        description: "Hombre con gorra y overol muestra la cámara de seguridad en un campo.",
        duration: "00:08",
        src: "assets/videos/domovision-20.mp4",
        poster: "assets/posters/domovision-20.webp"
      },
      {
        id: "domovision-21",
        category: "tecnologia",
        title: "Domovisión",
        description: "Trabajador con casco blanco sostiene la cámara de seguridad en una construcción de madera.",
        duration: "00:08",
        src: "assets/videos/domovision-21.mp4",
        poster: "assets/posters/domovision-21.webp"
      },
      {
        id: "domovision-22",
        category: "tecnologia",
        title: "Domovisión",
        description: "Trabajador con casco blanco muestra la cámara de seguridad a cámara.",
        duration: "00:08",
        src: "assets/videos/domovision-22.mp4",
        poster: "assets/posters/domovision-22.webp"
      },
      {
        id: "domovision-23",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en una terraza al atardecer, con el valle de fondo, habla a cámara.",
        duration: "00:08",
        src: "assets/videos/domovision-23.mp4",
        poster: "assets/posters/domovision-23.webp"
      },
      {
        id: "domovision-24",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador con chaqueta de jean muestra la cámara de seguridad en un campo.",
        duration: "00:08",
        src: "assets/videos/domovision-24.mp4",
        poster: "assets/posters/domovision-24.webp"
      },
      {
        id: "domovision-25",
        category: "tecnologia",
        title: "Domovisión",
        description: "Presentador en un campo, junto a la cámara de seguridad instalada en un poste.",
        duration: "00:08",
        src: "assets/videos/domovision-25.mp4",
        poster: "assets/posters/domovision-25.webp"
      },

      /* --- Huellita · placas con QR para mascotas (Mascotas) --- */
      {
        id: "huellita-01",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre agachado en una calle lluviosa de noche junto a un perro, revisa su celular.",
        duration: "00:08",
        src: "assets/videos/huellita-01.mp4",
        poster: "assets/posters/huellita-01.webp"
      },
      {
        id: "huellita-02",
        category: "mascotas",
        title: "Huellita",
        description: "Primer plano del hombre con su perro en la calle, de noche, mirando el celular.",
        duration: "00:10",
        src: "assets/videos/huellita-02.mp4",
        poster: "assets/posters/huellita-02.webp"
      },
      {
        id: "huellita-03",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre abraza a su perro en la calle de noche, con una mujer al fondo.",
        duration: "00:08",
        src: "assets/videos/huellita-03.mp4",
        poster: "assets/posters/huellita-03.webp"
      },
      {
        id: "huellita-04",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer sostiene un cartel de «Se busca» con la foto de su perro en una calle de noche.",
        duration: "00:10",
        src: "assets/videos/huellita-04.mp4",
        poster: "assets/posters/huellita-04.webp"
      },
      {
        id: "huellita-05",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer llora en un living mientras sostiene el collar rojo de su perro.",
        duration: "00:10",
        src: "assets/videos/huellita-05.mp4",
        poster: "assets/posters/huellita-05.webp"
      },
      {
        id: "huellita-06",
        category: "mascotas",
        title: "Huellita",
        description: "Perro caminando solo por la calle de noche, con fuegos artificiales de fondo.",
        duration: "00:06",
        src: "assets/videos/huellita-06.mp4",
        poster: "assets/posters/huellita-06.webp"
      },
      {
        id: "huellita-07",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre mayor se agacha en la calle a darle un premio a un perro con collar rojo.",
        duration: "00:08",
        src: "assets/videos/huellita-07.mp4",
        poster: "assets/posters/huellita-07.webp"
      },
      {
        id: "huellita-08",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer abraza a su perro blanco en la cama.",
        duration: "00:10",
        src: "assets/videos/huellita-08.mp4",
        poster: "assets/posters/huellita-08.webp"
      },
      {
        id: "huellita-09",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer en la cama conversa a cámara junto a su perro blanco.",
        duration: "00:10",
        src: "assets/videos/huellita-09.mp4",
        poster: "assets/posters/huellita-09.webp"
      },
      {
        id: "huellita-10",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre pasea a su perro negro con correa en un parque.",
        duration: "00:08",
        src: "assets/videos/huellita-10.mp4",
        poster: "assets/posters/huellita-10.webp"
      },
      {
        id: "huellita-11",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre pasea a su perro negro por un parque en otoño.",
        duration: "00:10",
        src: "assets/videos/huellita-11.mp4",
        poster: "assets/posters/huellita-11.webp"
      },
      {
        id: "huellita-12",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre camina hacia cámara llevando a su perro negro de la correa.",
        duration: "00:10",
        src: "assets/videos/huellita-12.mp4",
        poster: "assets/posters/huellita-12.webp"
      },
      {
        id: "huellita-13",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre agachado abraza a su perro negro en el parque.",
        duration: "00:10",
        src: "assets/videos/huellita-13.mp4",
        poster: "assets/posters/huellita-13.webp"
      },
      {
        id: "huellita-14",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer en un sillón mira su celular junto a su perro blanco.",
        duration: "00:10",
        src: "assets/videos/huellita-14.mp4",
        poster: "assets/posters/huellita-14.webp"
      },
      {
        id: "huellita-15",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer muestra entre sus dedos la placa azul de Huellita junto a su perro blanco.",
        duration: "00:10",
        src: "assets/videos/huellita-15.mp4",
        poster: "assets/posters/huellita-15.webp"
      },
      {
        id: "huellita-16",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer sostiene a su perro blanco y sonríe a cámara.",
        duration: "00:08",
        src: "assets/videos/huellita-16.mp4",
        poster: "assets/posters/huellita-16.webp"
      },
      {
        id: "huellita-17",
        category: "mascotas",
        title: "Huellita",
        description: "Mujer abraza a su perro café en un living.",
        duration: "00:10",
        src: "assets/videos/huellita-17.mp4",
        poster: "assets/posters/huellita-17.webp"
      },
      {
        id: "huellita-18",
        category: "mascotas",
        title: "Huellita",
        description: "Escena de búsqueda: cartel de «Se busca Canelo», un rostro en la oscuridad y una cama de perro vacía.",
        duration: "00:08",
        src: "assets/videos/huellita-18.mp4",
        poster: "assets/posters/huellita-18.webp"
      },
      {
        id: "huellita-19",
        category: "mascotas",
        title: "Huellita",
        description: "Hombre mayor pasea a su perro café con correa roja al atardecer.",
        duration: "00:08",
        src: "assets/videos/huellita-19.mp4",
        poster: "assets/posters/huellita-19.webp"
      },

      /* --- Porta-Monster · anuncio final editado (Hogar) --- */
      // Muestra la marca Monster Energy y un fotograma con el parecido de una persona real.
      // Si prefieres no publicarlo, borra este objeto.
      {
        id: "porta-monster-anuncio",
        category: "hogar",
        title: "Porta-Monster — Anuncio final",
        shortTitle: "Porta-Monster",
        description: "Anuncio final del porta-lata Porta-Monster: personaje animado, impresión 3D y tomas de producto con su llavero.",
        duration: "00:16",
        src: "assets/videos/porta-monster-anuncio.mp4",
        poster: "assets/posters/porta-monster-anuncio.webp"
      }
    ]
  },

  /* ---------- Servicios ---------- */
  services: {
    heading: "Servicios",
    lede: "Todo lo necesario para llenar tu pauta con anuncios de estética natural, sin coordinar actores, locaciones ni rodajes tradicionales.",
    items: [
      {
        title: "Videos publicitarios UGC",
        text: "Anuncios con estética de contenido real: alguien muestra, prueba y recomienda tu producto frente a la cámara, con un lenguaje cercano y natural."
      },
      {
        title: "Anuncios con presentadores virtuales",
        text: "Creamos presentadores con inteligencia artificial: rostro, voz y tono coherentes con tu marca y con el público al que quieres llegar."
      },
      {
        title: "Videos para Instagram Reels",
        text: "Piezas verticales pensadas para el ritmo de Reels: un gancho claro al inicio, subtítulos y un cierre que invita a actuar."
      },
      {
        title: "Creatividades para TikTok",
        text: "Contenido con lenguaje nativo de TikTok, sin apariencia de comercial. Directo, cercano y diseñado para detener el scroll."
      },
      {
        title: "Variaciones de anuncios publicitarios",
        text: "Un mismo producto con distintos ganchos, enfoques y llamados a la acción, para descubrir qué versión conecta mejor con tu público."
      }
    ]
  },

  /* ---------- Proceso ---------- */
  process: {
    heading: "Así trabajamos",
    lede: "Cuatro pasos simples: desde la información de tu producto hasta tus anuncios listos para publicar.",
    steps: [
      {
        title: "Nos envías la información del producto.",
        text: "Fotos, características, beneficios y público objetivo. Todo por WhatsApp."
      },
      {
        title: "Creamos el concepto y el guion.",
        text: "Definimos el ángulo, el gancho y el texto que dirá el presentador en cada video."
      },
      {
        title: "Generamos el presentador y las escenas.",
        text: "Producimos con inteligencia artificial al presentador y las tomas que dan vida al anuncio."
      },
      {
        title: "Editamos y entregamos.",
        text: "Montamos, subtitulamos y revisamos contigo. Recibes tus videos listos para publicar."
      }
    ]
  },

  /* ---------- Precios ---------- */
  pricing: {
    heading: "Precios",
    lede: "Elige el plan según cuántos anuncios necesitas para tu campaña.",
    note: "Precios en pesos chilenos (CLP).",
    ctaLabel: "Contratar {plan}",                 // texto del botón de cada plan
    closing: "¿No sabes cuál elegir? Escríbenos y te orientamos.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        tagline: "Para tus primeros anuncios",
        price: 15000,
        currency: "CLP",
        featured: false,
        features: [
          "3 videos",
          "20–30 segundos",
          "Sin subtítulos"
        ]
      },
      {
        id: "business",
        name: "Business",
        tagline: "Para testear y encontrar tu mejor ángulo",
        price: 45000,
        currency: "CLP",
        featured: true,
        badge: "Recomendado",
        features: [
          "8 videos",
          "30 segundos",
          "Subtítulos"
        ]
      },
      {
        id: "pro",
        name: "Pro",
        tagline: "Para una campaña con varias piezas",
        price: 60000,
        currency: "CLP",
        featured: false,
        features: [
          "10 videos",
          "30–45 segundos",
          "Subtítulos"
        ]
      }
    ]
  },

  /* ---------- Preguntas frecuentes ---------- */
  faq: {
    heading: "Preguntas frecuentes",
    lede: "Lo esencial antes de pedir tu primer video.",
    asideText: "¿Tienes otra duda?",
    asideCta: "Pregúntanos por WhatsApp",
    items: [
      {
        q: "¿Los presentadores son personas reales?",
        a: "No. Los presentadores de nuestros videos son figuras creadas con inteligencia artificial: no existen físicamente ni son actores contratados. Los diseñamos para que se vean y suenen como una persona real recomendando tu producto."
      },
      {
        q: "¿Cómo funciona el servicio?",
        a: "Nos envías la información de tu producto, definimos el concepto y el guion, generamos al presentador y las escenas con IA, y luego editamos y te entregamos los videos listos para publicar. Todo el proceso lo coordinas por WhatsApp."
      },
      {
        q: "¿Necesito enviar el producto?",
        a: "No hace falta enviarnos el producto. Con fotos, videos que ya tengas, la descripción y los puntos clave nos alcanza para producir tu anuncio."
      },
      {
        // TODO: ajusta esta respuesta con tus plazos reales de entrega.
        q: "¿Cuánto demora la entrega?",
        a: "El plazo depende del plan y de la complejidad de cada proyecto. Antes de comenzar te confirmamos la fecha de entrega según el alcance que elijas."
      },
      {
        q: "¿Puedo utilizar los videos en anuncios pagados?",
        a: "Sí. Los entregamos en formato vertical 9:16, listos para usarlos como creatividades en campañas pagadas de Meta y TikTok, además de tus redes orgánicas."
      },
      {
        // TODO: define aquí cuántas rondas de ajustes incluye cada plan.
        q: "¿Incluye modificaciones?",
        a: "Sí. Antes de la entrega final puedes pedir ajustes de edición sobre lo acordado. Si los cambios implican un nuevo concepto, un guion distinto o piezas adicionales, se presupuestan aparte."
      }
    ]
  },

  /* ---------- Contacto ---------- */
  contact: {
    line1: "Tu próximo anuncio",
    line2: "comienza aquí.",
    cta: "Escribir por WhatsApp",
    previewLabel: "Mensaje automático",
    hint: "Se abre WhatsApp con un mensaje listo para enviar. Puedes editarlo antes."
  },

  /* ---------- Pie de página ---------- */
  footer: {
    blurb: "Videos publicitarios estilo UGC creados con inteligencia artificial.",
    columns: {
      explore: "Explorar",
      categories: "Categorías",
      contact: "Contacto"
    },
    contactCta: "Escríbenos por WhatsApp",
    backToTop: "Volver arriba",
    rights: "Todos los derechos reservados."
  },

  /* ---------- Textos de interfaz ---------- */
  ui: {
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    whatsappMissing: "El número de WhatsApp aún no está configurado. Edítalo en config.js (whatsapp.number)."
  }
};
