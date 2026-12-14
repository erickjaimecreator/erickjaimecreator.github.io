/*
  CONTENIDO DEL PORTAFOLIO
  ------------------------
  Todo el texto, los enlaces y las rutas de archivos están aquí.
  Para cambiar un video: reemplaza el archivo en assets/video/ (y su portada en
  assets/posters/) o cambia aquí las rutas "src" y "poster".
  Videos horizontales (16:9): añade  format: "h"  al video.
  Las rutas son relativas a index.html: nunca uses rutas tipo C:\...
*/
window.PORTFOLIO = {
  person: {
    name: "Erick Jaime",
    title: "Creador de contenido, editor de video y presentador",
    subtitle: "Videos cortos y largos para YouTube, TikTok y Facebook, producidos con inteligencia artificial",
    location: "Lima, Perú",
    intro:
      "Dirijo cinco canales propios en español latino sobre cómics, manga, anime y cultura geek. Escribo el guion, edito con herramientas de IA a nivel profesional, sincronizo voz y subtítulos, diseño la identidad de cada canal y gestiono su publicación en redes. También puedo salir frente a cámara con mi rostro real.",
    email: "erickaldojaime@gmail.com",
    whatsappLabel: "+51 926 238 603",
    whatsappUrl: "https://wa.me/51926238603",
    cv: "assets/docs/CV_Erick_Jaime.pdf",
    cvDownloadName: "CV_Erick_Jaime.pdf",
    photo: "assets/img/erick-jaime.webp",
    photoAlt: "Erick Jaime de pie en una calle en pendiente, con polo marrón, pantalón claro y lentes oscuros, brazos cruzados."
  },

  /* Cifras del inicio (contadores públicos de YouTube, diciembre de 2026). */
  stats: [
    { value: "5", label: "canales propios" },
    { value: "+130", label: "videos publicados en YouTube" },
    { value: "9:16 y 16:9", label: "shorts y videos largos" }
  ],

  projects: [
    {
      id: "fandomia-tv",
      theme: "fan",
      name: "Fandomia TV",
      logo: "assets/logos/fandomiatv.webp",
      logoAlt: "Logotipo de Fandomia TV: un televisor retro amarillo con una F rosada",
      kicker: "Videos largos · Cultura geek · Español latino",
      tagline: "Cómics, manga, cine, series y estrenos contados de principio a fin.",
      about:
        "Canal de videos largos en formato horizontal (de 10 a 40 minutos) sobre cultura geek y pop: historias completas de cómics, manga, películas, series y estrenos. El primer video cuenta DCeased completo en 21 minutos, dividido en capítulos. Aquí se muestra la introducción como muestra del formato.",
      audience:
        "Público hispanohablante que quiere conocer una historia completa en un solo video, con ritmo de documental, desde la computadora o el televisor.",
      role: [
        "Creación del canal desde cero: nombre, logo, banner, marca de agua y descripción.",
        "Investigación y guion de 20 minutos dividido en capítulos.",
        "Narración con voz generada por IA y revisión de pronunciación.",
        "Montaje horizontal 1920×1080 con las viñetas a pantalla completa.",
        "Música con atenuación automática bajo la voz y mezcla a −14 LUFS.",
        "Miniatura, título, descripción, capítulos y programación en YouTube."
      ],
      note:
        "Proyecto personal. Los personajes y las viñetas pertenecen a sus autores y editoriales; no son ilustraciones propias.",
      social: {
        youtube: "https://www.youtube.com/@fandomiatv"
      },
      videos: [
        {
          title: "DCeased: la historia completa (introducción)",
          desc: "Muestra horizontal del video de 21 minutos: el día que una pantalla convirtió al mundo de DC en monstruos.",
          src: "assets/video/fandomia-dceased.mp4",
          poster: "assets/posters/fandomia-dceased.webp",
          duration: "0:49 · 16:9",
          format: "h"
        }
      ]
    },
    {
      id: "dark-comic-stories",
      theme: "dcs",
      name: "Dark Comic Stories",
      logo: "assets/logos/darkcomicstories.webp",
      logoAlt: "Logotipo de Dark Comic Stories: la palabra DARK en rojo sobre fondo negro",
      kicker: "Cómics de terror · Español latino",
      tagline: "Las historias más oscuras del cómic, narradas en shorts.",
      about:
        "Shorts verticales de terror basados en cómics: DCeased, 30 Días de Noche y Batman: El Espejo Negro. Cada video tiene un gancho inicial, narración con tono de suspenso, viñetas a pantalla completa, música y efectos de sonido, y una placa final con la marca del canal.",
      audience:
        "Lectores de cómics y fans del terror que consumen historias cortas en YouTube Shorts y TikTok.",
      role: [
        "Identidad del canal: logo, foto de perfil y placa final.",
        "Guion con gancho de apertura y narración de suspenso.",
        "Voz generada por IA y diccionario de pronunciación propio.",
        "Montaje vertical con viñetas, música y efectos de sonido.",
        "Subtítulos sincronizados palabra a palabra.",
        "Publicación en YouTube y TikTok."
      ],
      note:
        "Proyecto personal. Los personajes y las viñetas pertenecen a sus autores y editoriales; no son ilustraciones propias.",
      social: {
        youtube: "https://www.youtube.com/@DarkComicStories1001",
        tiktok: "https://www.tiktok.com/@geonvix?lang=es"
      },
      videos: [
        {
          title: "DCeased: ni Batman pudo escapar",
          desc: "Bastó con mirar una pantalla para que el mundo se convirtiera en monstruo.",
          src: "assets/video/dcs-dceased001.mp4",
          poster: "assets/posters/dcs-dceased001.webp",
          duration: "2:49"
        },
        {
          title: "Batman: El Espejo Negro",
          desc: "Un niño de doce años entra a una piscina y sale convertido en un monstruo.",
          src: "assets/video/dcs-batman011.mp4",
          poster: "assets/posters/dcs-batman011.webp",
          duration: "2:03"
        }
      ]
    },
    {
      id: "comic-story-show",
      theme: "cso",
      name: "Comic Story Show",
      logo: "assets/logos/comicstoryshow.webp",
      logoAlt: "Logotipo de Comic Story Show: letras de cómic sobre un libro abierto con estrellas",
      kicker: "Cómics de Marvel · Español latino",
      tagline: "Sagas completas del cómic, número a número.",
      about:
        "Shorts verticales que narran sagas de cómics en orden, número a número. La serie actual sigue Infamous Iron Man, con Doctor Doom como protagonista. Cada video tiene su narración, sus subtítulos y un texto de publicación con hashtags.",
      audience:
        "Fans de Marvel y de los cómics que quieren seguir una saga completa en capítulos cortos desde el móvil.",
      role: [
        "Lectura del cómic y selección de las viñetas clave.",
        "Guion de la narración en español latino.",
        "Narración con voz generada por IA.",
        "Montaje vertical, rótulos y subtítulos sincronizados.",
        "Títulos, descripciones y hashtags para cada plataforma.",
        "Publicación en YouTube y TikTok."
      ],
      note:
        "Proyecto personal. Los personajes y las viñetas pertenecen a sus autores y editoriales; no son ilustraciones propias.",
      social: {
        youtube: "https://www.youtube.com/@comicstoryshow1",
        tiktok: "https://www.tiktok.com/@hellogoodfriend12"
      },
      videos: [
        {
          title: "La Mole caza a Doctor Doom",
          desc: "Infamous Iron Man #2: Ben Grimm busca a Doom mientras él estrena su nueva armadura.",
          src: "assets/video/cso-iim024.mp4",
          poster: "assets/posters/cso-iim024.webp",
          duration: "2:50"
        }
      ]
    },
    {
      id: "full-show-tv",
      theme: "fst",
      name: "Full Show TV",
      logo: "assets/logos/fullshowtv.webp",
      logoAlt: "Logotipo de Full Show TV",
      kicker: "Manga narrado · Español",
      tagline: "Las grandes peleas del manga, contadas viñeta a viñeta.",
      about:
        "Resúmenes narrados de manga en formato vertical. Cada video recorre las viñetas originales de un capítulo con voz en off, subtítulos y movimientos de cámara para seguir la acción como si fuera un episodio. Las muestras actuales se centran en Dragon Ball Z. Es el canal con más publicaciones: casi 100 videos y más de 600 suscriptores.",
      audience:
        "Público hispanohablante que sigue el anime y el manga, y que quiere revivir o descubrir momentos clave en uno o dos minutos desde el móvil.",
      role: [
        "Selección del capítulo y de las viñetas que cuentan la escena.",
        "Guion de la narración en español.",
        "Narración con voz generada por IA y revisión de pronunciación y ritmo.",
        "Montaje vertical: encuadres, zooms y transiciones sobre las viñetas del manga.",
        "Subtítulos sincronizados y marca del canal.",
        "Revisión final de audio, legibilidad y duración."
      ],
      note:
        "Proyecto personal. Los personajes y las viñetas pertenecen a sus autores y editoriales; no son ilustraciones propias.",
      social: {
        youtube: "https://www.youtube.com/@fullshowtv1",
        facebook: "https://www.facebook.com/fullshowtv1",
        tiktok: "https://www.tiktok.com/@fullshowtv1"
      },
      videos: [
        {
          title: "La criatura conoce a Piccolo",
          desc: "Piccolo descubre una energía imposible en el ser que oculta su poder.",
          src: "assets/video/fst-179.mp4",
          poster: "assets/posters/fst-179.webp",
          duration: "1:51"
        },
        {
          title: "La misteriosa técnica Kaio-ken",
          desc: "Goku enfrenta a Nappa y activa el Kaio-ken mientras Vegeta observa el combate.",
          src: "assets/video/fst-kaioken.mp4",
          poster: "assets/posters/fst-kaioken.webp",
          duration: "1:34"
        }
      ]
    },
    {
      id: "mangaverse",
      theme: "mv",
      name: "MangaVerse",
      logo: "assets/logos/mangaverse.webp",
      logoAlt: "Logotipo de MangaVerse",
      kicker: "Anime y manga · Español latino",
      tagline: "Death Note, Dragon Ball Super, teorías y explicaciones del mundo del anime.",
      about:
        "Shorts verticales en español latino sobre anime y manga: Death Note a color narrado capítulo a capítulo, Dragon Ball Super, teorías y explicaciones del mundo del anime, con voz en off y subtítulos en español.",
      audience:
        "Seguidores hispanohablantes de anime y manga que consumen videos cortos en YouTube Shorts, Facebook y TikTok.",
      role: [
        "Elección de temas, capítulos y viñetas.",
        "Guion de la narración en español latino.",
        "Narración con voz generada por IA.",
        "Montaje vertical y movimientos de cámara sobre las viñetas.",
        "Subtítulos en español sincronizados con la voz.",
        "Revisión final de audio, ritmo y legibilidad."
      ],
      note:
        "Proyecto personal. Los personajes y las viñetas pertenecen a sus autores y editoriales; no son ilustraciones propias.",
      social: {
        youtube: "https://www.youtube.com/@mangaverse16",
        facebook: "https://www.facebook.com/mangaverse1",
        tiktok: "https://www.tiktok.com/@thecatrockoff"
      },
      videos: [
        {
          title: "El día que Kira conoció el nombre de L",
          desc: "Death Note #4: un hombre aparece en televisión y se presenta como L, el detective que busca a Kira.",
          src: "assets/video/mv-deathnote004.mp4",
          poster: "assets/posters/mv-deathnote004.webp",
          duration: "2:18"
        },
        {
          title: "Light quiere que la policía desconfíe de L",
          desc: "Death Note #8: mientras varios agentes renuncian, L encuentra una pista en lo que más les preocupa.",
          src: "assets/video/mv-deathnote008.mp4",
          poster: "assets/posters/mv-deathnote008.webp",
          duration: "2:00"
        }
      ]
    }
  ],

  ads: {
    intro:
      "Dos conceptos publicitarios de 20 segundos para marcas ficticias, creados como muestra de cómo adapto el tono, la paleta y el mensaje a un producto o a un servicio. No son campañas de clientes reales.",
    items: [
      {
        id: "nova-audio",
        theme: "nova",
        brand: "NOVA Audio",
        type: "Producto · Audífonos inalámbricos",
        goal:
          "Presentar unos audífonos con una estética oscura y tecnológica, y dejar una idea simple: la música acompaña tu día. Cierra con la marca y el llamado “Dale play”.",
        role: [
          "Concepto y textos en pantalla.",
          "Imágenes de producto generadas con IA.",
          "Montaje, ritmo y animación de textos.",
          "Música, sonido y revisión final."
        ],
        disclaimer: "Concepto publicitario para una marca ficticia.",
        video: {
          title: "NOVA Audio — Dale play",
          desc: "Anuncio vertical de 20 segundos.",
          src: "assets/video/nova-audio.mp4",
          poster: "assets/posters/nova-audio.webp",
          duration: "0:20"
        }
      },
      {
        id: "renueva-hogar",
        theme: "renueva",
        brand: "Renueva Hogar",
        type: "Servicio · Limpieza de muebles a domicilio",
        goal:
          "Mostrar el beneficio de un servicio de limpieza con un antes y después fácil de entender, y terminar con una invitación a consultar.",
        role: [
          "Concepto, guion y textos en pantalla.",
          "Escenas generadas con IA.",
          "Montaje y transición antes/después.",
          "Revisión de legibilidad y resultado final."
        ],
        disclaimer:
          "Concepto para una marca ficticia. El antes y después es ilustrativo y fue generado con IA; no muestra un trabajo de limpieza real.",
        video: {
          title: "Renueva Hogar — Dale una nueva vida a tus muebles",
          desc: "Anuncio vertical de 20 segundos.",
          src: "assets/video/renueva-hogar.mp4",
          poster: "assets/posters/renueva-hogar.webp",
          duration: "0:20"
        }
      }
    ]
  },

  /* Lo que aporto: se muestra antes de "Sobre mí". */
  strengths: {
    title: "Lo que puedo aportar a tu equipo",
    intro:
      "Además de producir, sé publicar, presentar y cuidar la imagen de una marca en redes. Estas son las capacidades que llevo a cualquier proyecto.",
    items: [
      {
        icon: "camera",
        name: "Frente a cámara",
        text: "Puedo salir en cámara con mi rostro real sin ningún problema: presentaciones, reseñas, reacciones, tutoriales, testimonios y contenido para marcas. Hablo con naturalidad y sé dirigirme al público."
      },
      {
        icon: "social",
        name: "Manejo de redes sociales",
        text: "Gestiono canales en YouTube, TikTok y Facebook: calendario de publicación, títulos, descripciones, hashtags, miniaturas, capítulos y programación. Reviso qué funciona para mejorar el siguiente video."
      },
      {
        icon: "spark",
        name: "Edición profesional con IA",
        text: "Con la ayuda de la inteligencia artificial hago ediciones a nivel profesional: voz en off, subtítulos palabra a palabra, movimientos de cámara, música que baja sola bajo la voz y mezcla al volumen estándar de YouTube (−14 LUFS)."
      },
      {
        icon: "formats",
        name: "Vertical y horizontal",
        text: "Shorts, Reels y TikTok en 9:16 de 1 a 3 minutos, y videos largos en 16:9 de 10 a 40 minutos con capítulos. Adapto el ritmo y el encuadre a cada plataforma."
      },
      {
        icon: "brand",
        name: "Identidad de marca",
        text: "Creo la imagen de un canal desde cero: nombre, logo, foto de perfil, banner, marca de agua, placa final y descripción optimizada para búsquedas."
      },
      {
        icon: "flow",
        name: "Producción constante",
        text: "Organizo flujos de trabajo con scripts y asistentes de IA (Claude, Codex) que me permiten publicar a diario en varios canales sin perder calidad ni plazos."
      }
    ]
  },

  about: {
    paragraphs: [
      "Soy Erick Jaime, vivo en Lima y produzco contenido audiovisual con herramientas de inteligencia artificial. Me interesa todo el proceso: encontrar el tema, ordenarlo en un guion claro y llevarlo a un video que se entienda desde el primer segundo. Hoy dirijo cinco canales propios y puedo aparecer frente a cámara cuando el proyecto lo necesita.",
      "Vengo de la atención al cliente y las ventas. Esa experiencia me enseñó a escuchar qué necesita la otra persona, a comunicar con claridad y a trabajar con procedimientos y plazos. Hoy la aplico a la creación de contenido: pienso en quién va a ver el video y en qué debe llevarse."
    ],
    experience: [
      { org: "Creador de contenido independiente", role: "Fandomia TV, Dark Comic Stories, Comic Story Show, Full Show TV y MangaVerse", years: "2025–hoy" },
      { org: "PIA Home", role: "Asesor de ventas", years: "2025–2026" },
      { org: "Cablevisión Perú", role: "Asesor de atención al cliente y ventas", years: "2024–2025" },
      { org: "Banco de Crédito del Perú (BCP)", role: "Auxiliar de recuento", years: "2022–2024" }
    ],
    education: [
      { org: "Instituto IDATEC", role: "Asistente de Gerencia · Cajero Bancario Comercial", years: "2015–2017" }
    ],
    languages: "Español: nativo · Inglés: básico",
    selfTaught: "Aprendizaje autodidacta de herramientas de IA aplicado a proyectos propios."
  },

  process: [
    { name: "Guion", text: "Defino la idea central, el orden de la información y el texto que se dirá en voz." },
    { name: "Planificación visual", text: "Decido qué se ve en cada frase: viñetas, diagramas, escenas o textos." },
    { name: "Animación", text: "Genero el movimiento con herramientas de IA y animación por código, o con encuadres sobre material existente." },
    { name: "Montaje", text: "Ordeno escenas, ritmo, transiciones y música en formato vertical u horizontal." },
    { name: "Subtítulos", text: "Sincronizo los subtítulos con la voz y cuido su lectura en el móvil." },
    { name: "Narración asistida por IA", text: "Produzco la voz en off con IA y reviso pronunciación, pausas y entonación." },
    { name: "Revisión final", text: "Escucho el audio completo, mido el volumen, compruebo textos y detalles, y exporto la versión final." },
    { name: "Publicación", text: "Preparo miniatura, título, descripción y etiquetas, y programo el video en cada red." }
  ],

  /* Herramientas: logos oficiales en assets/tools/ (Simple Icons y LobeHub Icons). */
  tools: [
    {
      group: "Inteligencia artificial",
      items: [
        { name: "Claude", use: "Guiones, investigación y automatización con Claude Code.", logos: ["claude"] },
        { name: "ChatGPT", use: "Ideas, textos y apoyo creativo.", logos: ["openai"] },
        { name: "Codex", use: "Automatización de la producción de videos.", logos: ["codex"] },
        { name: "Google Gemini", use: "Investigación y apoyo creativo.", logos: ["gemini"] },
        { name: "Google Antigravity", use: "Desarrollo asistido por IA.", logos: ["antigravity"] },
        { name: "ElevenLabs", use: "Voces generadas con IA.", logos: ["elevenlabs"] }
      ]
    },
    {
      group: "Edición y producción",
      items: [
        { name: "CapCut", use: "Edición y montaje de videos.", logos: ["capcut"] },
        { name: "Canva", use: "Diseño de logos, miniaturas y piezas gráficas.", logos: ["canva"] },
        { name: "FFmpeg", use: "Render, cortes, mezcla de audio y exportación.", logos: ["ffmpeg"] },
        { name: "Python", use: "Scripts que automatizan cada paso.", logos: ["python"] }
      ]
    },
    {
      group: "Nube y organización",
      items: [
        { name: "Google One", use: "Almacenamiento en Google Drive para respaldar, ordenar y compartir los proyectos, con Gemini integrado.", logos: ["google", "googledrive"] },
        { name: "Microsoft Office", use: "Planificación en Excel, Word y PowerPoint.", logos: ["microsoftexcel", "microsoftword", "microsoftpowerpoint"] },
        { name: "GitHub", use: "Publicación de este portafolio.", logos: ["github"] }
      ]
    },
    {
      group: "Publicación y comunidad",
      items: [
        { name: "YouTube", use: "Shorts y videos largos, con miniaturas y programación.", logos: ["youtube"] },
        { name: "TikTok", use: "Publicación de videos cortos.", logos: ["tiktok"] },
        { name: "Facebook", use: "Publicación de Reels.", logos: ["facebook"] },
        { name: "Discord", use: "Comunidad y comunicación.", logos: ["discord"] }
      ]
    }
  ],

  nav: [
    { label: "Proyectos", href: "#proyectos" },
    { label: "Publicidad", href: "#publicidad" },
    { label: "Aporto", href: "#aporto" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Proceso", href: "#proceso" },
    { label: "Herramientas", href: "#herramientas" },
    { label: "Contacto", href: "#contacto" }
  ]
};
