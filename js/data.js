/*
  CONTENIDO DEL PORTAFOLIO
  ------------------------
  Todo el texto, los enlaces y las rutas de archivos están aquí.
  Para cambiar un video: reemplaza el archivo en assets/video/ (y su portada en
  assets/posters/) o cambia aquí las rutas "src" y "poster".
  Las rutas son relativas a index.html: nunca uses rutas tipo C:\...
*/
window.PORTFOLIO = {
  person: {
    name: "Erick Jaime",
    title: "Creador de contenido digital y videos animados",
    subtitle: "Guiones, animación, edición y producción audiovisual con inteligencia artificial",
    location: "Lima, Perú",
    intro:
      "Produzco videos cortos de principio a fin: escribo el guion, planifico lo que se verá en pantalla, animo y edito con herramientas de IA, sincronizo subtítulos y reviso el audio antes de publicar. Hoy desarrollo dos proyectos propios en español latino y conceptos publicitarios para marcas.",
    email: "erickjaime0317@gmail.com",
    whatsappLabel: "+51 926 238 603",
    whatsappUrl: "https://wa.me/51926238603",
    cv: "assets/docs/CV_Erick_Jaime.pdf",
    cvDownloadName: "CV_Erick_Jaime.pdf",
    photo: "assets/img/erick-jaime.webp",
    photoAlt: "Erick Jaime de pie en una calle en pendiente, con polo marrón, pantalón claro y lentes oscuros, brazos cruzados."
  },

  projects: [
    {
      id: "full-show-tv",
      theme: "fst",
      name: "Full Show TV",
      logo: "assets/logos/fullshowtv.webp",
      logoAlt: "Logotipo de Full Show TV",
      kicker: "Manga narrado · Español",
      tagline: "Las grandes peleas del manga, contadas viñeta a viñeta.",
      about:
        "Resúmenes narrados de manga en formato vertical. Cada video recorre las viñetas originales de un capítulo con voz en off, subtítulos y movimientos de cámara para seguir la acción como si fuera un episodio. Las muestras actuales se centran en Dragon Ball Z.",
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
          title: "La misteriosa técnica Kaio-ken",
          desc: "Goku enfrenta a Nappa y activa el Kaio-ken mientras Vegeta observa el combate.",
          src: "assets/video/fst-kaioken.mp4",
          poster: "assets/posters/fst-kaioken.webp",
          duration: "1:34"
        },
        {
          title: "La furia de Goku: ¡más de 8000!",
          desc: "Goku entra en la pelea contra Nappa y Vegeta reacciona al leer su nivel de poder en el rastreador.",
          src: "assets/video/fst-8000.mp4",
          poster: "assets/posters/fst-8000.webp",
          duration: "1:10"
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
      tagline: "Dragon Ball Super, teorías y explicaciones del mundo del anime.",
      about:
        "Shorts verticales en español latino sobre anime y manga: Dragon Ball Super a color narrado capítulo a capítulo, teorías, explicaciones y más contenido del mundo del anime, con voz en off y subtítulos en español.",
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
      videos: []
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

  about: {
    paragraphs: [
      "Soy Erick Jaime, vivo en Lima y produzco contenido audiovisual corto con herramientas de inteligencia artificial. Me interesa todo el proceso: encontrar el tema, ordenarlo en un guion claro y llevarlo a un video que se entienda desde el primer segundo.",
      "Vengo de la atención al cliente y las ventas. Esa experiencia me enseñó a escuchar qué necesita la otra persona, a comunicar con claridad y a trabajar con procedimientos y plazos. Hoy la aplico a la creación de contenido: pienso en quién va a ver el video y en qué debe llevarse."
    ],
    experience: [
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
    { name: "Montaje", text: "Ordeno escenas, ritmo, transiciones y música en formato vertical." },
    { name: "Subtítulos", text: "Sincronizo los subtítulos con la voz y cuido su lectura en el móvil." },
    { name: "Narración asistida por IA", text: "Produzco la voz en off con IA y reviso pronunciación, pausas y entonación." },
    { name: "Revisión final", text: "Escucho el audio completo, compruebo textos y detalles, y exporto la versión final." }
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
        { name: "Canva", use: "Diseño de imágenes y piezas gráficas.", logos: ["canva"] },
        { name: "FFmpeg", use: "Render, cortes y exportación de video.", logos: ["ffmpeg"] },
        { name: "Python", use: "Scripts que automatizan cada paso.", logos: ["python"] },
        { name: "Microsoft Office", use: "Planificación en Excel, Word y PowerPoint.", logos: ["microsoftexcel", "microsoftword", "microsoftpowerpoint"] }
      ]
    },
    {
      group: "Publicación y comunidad",
      items: [
        { name: "YouTube", use: "Publicación de Shorts.", logos: ["youtube"] },
        { name: "TikTok", use: "Publicación de videos cortos.", logos: ["tiktok"] },
        { name: "Facebook", use: "Publicación de Reels.", logos: ["facebook"] },
        { name: "GitHub", use: "Publicación de este portafolio.", logos: ["github"] },
        { name: "Discord", use: "Comunidad y comunicación.", logos: ["discord"] }
      ]
    }
  ],

  nav: [
    { label: "Proyectos", href: "#proyectos" },
    { label: "Publicidad", href: "#publicidad" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Proceso", href: "#proceso" },
    { label: "Herramientas", href: "#herramientas" },
    { label: "Contacto", href: "#contacto" }
  ]
};
