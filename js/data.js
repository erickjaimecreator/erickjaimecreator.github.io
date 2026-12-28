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
      "Dirijo tres canales propios en español latino sobre cómics, manga, anime y cultura geek. Escribo el guion, edito con herramientas de IA a nivel profesional, sincronizo voz y subtítulos, diseño la identidad de cada canal y gestiono su publicación en redes. También puedo salir frente a cámara con mi rostro real.",
    email: "erickaldojaime@gmail.com",
    whatsappLabel: "",
    whatsappUrl: "https://wa.me/message/2XZXFUOCN2EAD1",
    tiktokLabel: "@erickjaime.creativo",
    tiktokUrl: "https://www.tiktok.com/@erickjaime.creativo",
    cv: "assets/docs/CV_Erick_Jaime.pdf",
    cvDownloadName: "CV_Erick_Jaime.pdf",
    photo: "assets/img/erick-jaime.webp",
    photoAlt: "Erick Jaime de pie en una calle en pendiente, con polo marrón, pantalón claro y lentes oscuros, brazos cruzados."
  },

  /* Cifras del inicio (contadores de YouTube y YouTube Studio, diciembre de 2026). */
  stats: [
    { value: "3", label: "canales propios" },
    { value: "+130", label: "videos publicados en YouTube" },
    { value: "9:16 y 16:9", label: "shorts y videos largos" },
    { value: "241 mil", label: "vistas en 28 días (Full Show TV, según YouTube Studio, dic. 2026)", wide: true }
  ],

  /* Mi tienda (sección #tienda) */
  store: {
    title: "Todo lo que vendo, en un solo lugar",
    intro: "En mi tienda ves cada servicio funcionando, con ejemplos, precios y cómo pedirlo. Tengo opciones para negocios, emprendedores y streamers.",
    url: "https://tienda.erickjaime.workers.dev",
    img: "assets/img/tienda.webp",
    imgAlt: "Muestras de la tienda: animaciones para TikTok LIVE y diseño para negocios, con un flyer, una carta digital y un polo.",
    listTitle: "Qué encuentras",
    list: ["Flyers", "Fotos de producto con IA", "Reels y anuncios", "Intros y escenas con IA", "Cartas digitales con QR", "Tiendas web", "Invitaciones digitales", "Polos y etiquetas", "Automatización con IA", "Animaciones para TikTok LIVE"]
  },

  /* Animación audiovisual con IA. Los precios son los mismos de la tienda (tienda/servicios.html y src/lista-servicios.js) */
  aiFilm: {
    title: "Animación audiovisual con inteligencia artificial",
    intro: "Creo intros y escenas de cine a partir de una idea, un guion y tus propias fotos: ciudades, autos, personajes y ambientes que serían muy caros de grabar.",
    videos: [
      { tab: "Intro", title: "Intro para el canal de Kick CATROCK16", desc: "Proyecto propio. Ocho escenas que cambian al ritmo del beat. Música: World War Outerspace, de Audio Hertz.", src: "assets/video/ia-intro-kick.mp4", poster: "assets/posters/ia-intro-kick.webp", thumb: "assets/posters/ia-intro-kick-sm.webp", duration: "0:44", format: "h" },
      { tab: "Iniciando directo", title: "Pantalla «Iniciando directo»", desc: "Se repite sin cortes mientras llega la gente. Sin sonido.", src: "assets/video/kick-iniciando.mp4", poster: "assets/posters/kick-iniciando.webp", thumb: "assets/posters/kick-iniciando-sm.webp", duration: "0:12", format: "h" },
      { tab: "Pausa", title: "Pantalla «En pausa»", desc: "Para dejar en el stream mientras vuelves. Se repite sin cortes. Sin sonido.", src: "assets/video/kick-pausa.mp4", poster: "assets/posters/kick-pausa.webp", thumb: "assets/posters/kick-pausa-sm.webp", duration: "0:12", format: "h" },
      { tab: "Finalizando", title: "Pantalla «Finalizando directo»", desc: "Para despedir el stream con el mismo estilo. Se repite sin cortes. Sin sonido.", src: "assets/video/kick-finalizando.mp4", poster: "assets/posters/kick-finalizando.webp", thumb: "assets/posters/kick-finalizando-sm.webp", duration: "0:12", format: "h" },
      { tab: "Alertas", title: "Alertas del canal", desc: "Seguidor, suscriptor, suscripción regalada y renovación. Aparecen sobre el juego, sin fondo.", src: "assets/video/kick-alertas.mp4", poster: "assets/posters/kick-alertas.webp", thumb: "assets/posters/kick-alertas-sm.webp", duration: "0:20", format: "h" }
    ],
    roleTitle: "Qué hice",
    role: ["Idea, guion y estilo visual", "Imágenes y movimiento de las escenas con Google Flow", "Billete, pantallas y alertas animadas en código", "Montaje, uniones, color y sonido al ritmo de la música"],
    toolsTitle: "Con qué trabajo",
    tools: [
      { name: "Google Flow", use: "Imágenes y escenas de video con IA.", logo: "assets/tools/google-flow.png" },
      { name: "Google Flow Music", use: "Música independiente, creada desde cero para cada proyecto.", logo: "assets/tools/google-music.png" }
    ],
    scenesTitle: "Las escenas de la intro, una por una",
    scenes: [
      { title: "La ciudad de noche", desc: "Vista de drone sobre una ciudad de lujo con luces de neón verde.", alt: "Ciudad futurista de noche, bajo una luna verde, con una avenida mojada y edificios con neón", thumb: "assets/ia/escena-1-sm.webp", full: "assets/ia/escena-1.webp", width: 1280, height: 720, wa: "" },
      { title: "El auto avanza", desc: "Un auto negro cruza la ciudad mientras vuelan billetes.", alt: "Auto negro de lujo en una avenida mojada con reflejos verdes", thumb: "assets/ia/escena-2-sm.webp", full: "assets/ia/escena-2.webp", width: 1280, height: 720, wa: "" },
      { title: "La llegada", desc: "El auto se estaciona frente a la entrada.", alt: "Auto negro estacionado frente a un edificio moderno con neón verde", thumb: "assets/ia/escena-3-sm.webp", full: "assets/ia/escena-3.webp", width: 1280, height: 720, wa: "" },
      { title: "Aparece el protagonista", desc: "Se convirtió una foto real en un personaje dentro de la escena.", alt: "Persona con lentes negros y polo oscuro bajando de un auto negro", thumb: "assets/ia/escena-4-sm.webp", full: "assets/ia/escena-4.webp", width: 1280, height: 720, wa: "" },
      { title: "El cambio de vestuario", desc: "La misma escena, con otra ropa y una máscara.", alt: "Persona con máscara blanca de zorro y kimono estampado junto a un auto negro", thumb: "assets/ia/escena-5-sm.webp", full: "assets/ia/escena-5.webp", width: 1280, height: 720, wa: "" },
      { title: "La entrada", desc: "Todos los personajes entran juntos: es el cierre de la intro.", alt: "Grupo de personas elegantes entrando a un edificio moderno con neón verde", thumb: "assets/ia/escena-6-sm.webp", full: "assets/ia/escena-6.webp", width: 1280, height: 720, wa: "" }
    ],
    plansTitle: "Pide la tuya",
    plansIntro: "Cada pedido es personalizado: me cuentas tu idea y te confirmo el precio final antes de empezar.",
    plans: [
      { name: "Una escena", detail: "Hasta 8 segundos", price: "S/ 80", usd: "US$ 30" },
      { name: "Intro corta", detail: "3 escenas, hasta 25 segundos", price: "S/ 180", usd: "US$ 70" },
      { name: "Intro completa", detail: "6 escenas, hasta 45 segundos", price: "S/ 320", usd: "US$ 120" }
    ],
    note: "Proyecto independiente: Kick y Google no participan ni lo patrocinan.",
    order: "https://tienda.erickjaime.workers.dev/personalizado?que=intro"
  },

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
        "Canal de videos largos en formato horizontal (de 10 a 40 minutos) sobre cultura geek y pop: historias completas de cómics, manga, películas, series y estrenos. Este cuenta la miniserie completa de Deadpool contra todo Marvel en 16 minutos y medio, dividida en capítulos.",
      audience:
        "Público hispanohablante que quiere conocer una historia completa en un solo video, con ritmo de documental, desde la computadora o el televisor.",
      role: [
        "Creación del canal desde cero: nombre, logo, banner, marca de agua y descripción.",
        "Investigación y guion completo, dividido en capítulos.",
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
          title: "Deadpool contra TODO Marvel: historia completa y final explicado",
          desc: "Deadpool descubre algo sobre su mundo y decide enfrentarse a todo Marvel. Empieza con la introducción; el video completo se reproduce aquí mismo.",
          youtube: "4e1d32IFXgU",
          poster: "assets/posters/fandomia-deadpool.webp",
          duration: "16:35 · 16:9",
          format: "h"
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
        "Resúmenes narrados de manga en formato vertical. Cada video recorre las viñetas originales de un capítulo con voz en off, subtítulos y movimientos de cámara para seguir la acción como si fuera un episodio. Las muestras actuales se centran en Dragon Ball Z. Es el canal con más publicaciones: más de 120 videos y más de 700 suscriptores.",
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
        facebook: "https://www.facebook.com/mangaverse1",
        tiktok: "https://www.tiktok.com/@thecatrockoff" // actualizar cuando cambie el usuario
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

  /*
    DISEÑOS (sección #disenos)
    Para agregar una imagen:
      1. Guarda el JPG o PNG en assets/disenos/ (nombre sin espacios).
      2. Crea sus copias WebP con ffmpeg (ver README) o usa el mismo archivo en "thumb" y "full".
      3. Añade un objeto en "items" de la categoría que corresponda.
    Una categoría sin imágenes (items: []) NO se muestra en la web.
  */
  designs: {
    intro:
      "Flyers, polos, piezas de imprenta, etiquetas e imágenes para negocios. Toca cualquier diseño para verlo en grande y escríbeme si quieres algo así para tu marca.",
    disclaimer:
      "Piezas hechas con inteligencia artificial y herramientas de edición. Los personajes que aparecen en mis canales pertenecen a sus autores.",
    categories: [
      {
        id: "flyers",
        name: "Flyers publicitarios",
        items: [
          {
            title: "Contenido que hace destacar tu negocio",
            desc: "Flyer de mis servicios con ejemplos de producto, reel de comida y menú del día.",
            thumb: "assets/disenos/flyer-servicios-ia-sm.webp",
            full: "assets/disenos/flyer-servicios-ia.webp",
            original: "assets/disenos/flyer-servicios-ia.jpg",
            width: 768, height: 960,
            alt: "Flyer azul oscuro con el título «Contenido que hace destacar tu negocio»: un celular con una hamburguesa al centro, a los lados un sérum facial y un menú del día, y la lista de servicios: imágenes para productos, reels, contenido para redes, flyers, promociones y guiones.",
            wa: "Hola Erick, vi tu flyer «Contenido que hace destacar tu negocio» y quiero algo así para mi negocio."
          }
        ]
      },
      {
        id: "servicios",
        name: "Piezas de servicios",
        items: [
          {
            title: "Precios de lanzamiento",
            desc: "Pieza informativa con tres paquetes de flyers y sus ahorros.",
            thumb: "assets/disenos/precios-lanzamiento-sm.webp",
            full: "assets/disenos/precios-lanzamiento.webp",
            original: "assets/disenos/precios-lanzamiento.jpg",
            width: 1080, height: 1350,
            alt: "Pieza azul con el título «Precios de lanzamiento»: 1 flyer digital desde S/ 30, paquete de 5 flyers desde S/ 130 y paquete de 10 flyers desde S/ 240.",
            wa: "Hola Erick, vi tu pieza de «Precios de lanzamiento» y quiero una tabla de precios así para mi negocio."
          },
          {
            title: "¿Cómo trabajamos?",
            desc: "Los seis pasos del servicio explicados en una sola imagen.",
            thumb: "assets/disenos/como-trabajamos-sm.webp",
            full: "assets/disenos/como-trabajamos.webp",
            original: "assets/disenos/como-trabajamos.jpg",
            width: 1080, height: 1350,
            alt: "Pieza azul con el título «¿Cómo trabajamos?» y seis pasos numerados: me cuentas qué necesitas, me envías textos y fotos, acordamos diseño, precio y plazo, abonas el 50 %, revisas una vista previa y recibes el archivo final.",
            wa: "Hola Erick, vi tu pieza «¿Cómo trabajamos?» y quiero explicar así el proceso de mi negocio."
          },
          {
            title: "¿Qué incluye el flyer?",
            desc: "Lista clara de lo que recibe el cliente, lista para publicar.",
            thumb: "assets/disenos/que-incluye-flyer-sm.webp",
            full: "assets/disenos/que-incluye-flyer.webp",
            original: "assets/disenos/que-incluye-flyer.jpg",
            width: 1080, height: 1350,
            alt: "Pieza azul con el título «¿Qué incluye el flyer de S/ 30?» y cinco puntos marcados: diseño personalizado, formato cuadrado o vertical, logo y datos de contacto, una ronda de cambios menores y entrega digital en JPG o PNG.",
            wa: "Hola Erick, vi tu pieza «¿Qué incluye el flyer?» y quiero una lista de beneficios así para mi negocio."
          }
        ]
      },
      {
        id: "polos",
        name: "Diseños para polos",
        items: [
          {
            title: "Tu marca de ropa",
            desc: "Estampado urbano «Hecho en Lima» en PNG sin fondo, listo para DTF o sublimación.",
            thumb: "assets/disenos/polo-urbano-sm.webp",
            full: "assets/disenos/polo-urbano.webp",
            original: "assets/disenos/polo-urbano.jpg",
            width: 1080, height: 1350,
            alt: "Polo negro con el estampado «Hecho en Lima», un sol naranja y el texto «Barrio 15 · Est. 2026», junto al mismo diseño como archivo sin fondo.",
            wa: "Hola Erick, vi tu diseño de polo «Hecho en Lima» y quiero diseños para mi marca de ropa."
          },
          {
            title: "Polos de promoción",
            desc: "Espalda con «Promo 2026» y los nombres de todo el salón.",
            thumb: "assets/disenos/polo-promocion-sm.webp",
            full: "assets/disenos/polo-promocion.webp",
            original: "assets/disenos/polo-promocion.jpg",
            width: 1080, height: 1350,
            alt: "Espalda de un polo blanco con «5.º B · Promo 2026 · Los últimos en salir» y una lista de 24 nombres en dos columnas.",
            wa: "Hola Erick, vi tu diseño de polo de promoción y quiero uno para mi grupo."
          },
          {
            title: "Uniformes con tu logo",
            desc: "Logo en el pecho para cafeterías, tiendas y delivery.",
            thumb: "assets/disenos/polo-negocio-sm.webp",
            full: "assets/disenos/polo-negocio.webp",
            original: "assets/disenos/polo-negocio.jpg",
            width: 1080, height: 1350,
            alt: "Polo mostaza con el logo circular «Café La Esquina» en el pecho y una ampliación del logo.",
            wa: "Hola Erick, vi tu diseño de uniforme con logo y quiero polos para mi negocio."
          }
        ]
      },
      {
        id: "imprenta",
        name: "Diseño para imprenta",
        items: [
          {
            title: "Tarjetas de presentación",
            desc: "Anverso y reverso en 9 × 5.5 cm, en PDF con sangrado.",
            thumb: "assets/disenos/tarjetas-sm.webp",
            full: "assets/disenos/tarjetas.webp",
            original: "assets/disenos/tarjetas.jpg",
            width: 1080, height: 1350,
            alt: "Dos tarjetas de presentación: el anverso verde con el logo «Ríos & Asociados, estudio contable» y el reverso crema con nombre, cargo, teléfono, correo, dirección y un código QR.",
            wa: "Hola Erick, vi tus tarjetas de presentación y quiero unas para mi negocio."
          },
          {
            title: "Volantes para repartir",
            desc: "Volante A5 a todo color para un gimnasio.",
            thumb: "assets/disenos/volante-sm.webp",
            full: "assets/disenos/volante.webp",
            original: "assets/disenos/volante.jpg",
            width: 1080, height: 1350,
            alt: "Volante negro de «Fuerza Gym» con el título «Empieza hoy mismo», una pesa amarilla y la promoción «Matrícula gratis todo enero».",
            wa: "Hola Erick, vi tu volante y quiero volantes para mi negocio."
          },
          {
            title: "Banners y gigantografías",
            desc: "Banner roll-up de 80 × 200 cm para una pollería.",
            thumb: "assets/disenos/banner-sm.webp",
            full: "assets/disenos/banner.webp",
            original: "assets/disenos/banner.jpg",
            width: 1080, height: 1350,
            alt: "Banner roll-up rojo de la «Pollería El Brasero» con un pollo dorado, el texto «Pollo a la brasa, 1/4 + papas + ensalada» y el precio S/ 15.90.",
            wa: "Hola Erick, vi tu banner y quiero uno para mi local."
          }
        ]
      },
      {
        id: "etiquetas",
        name: "Etiquetas y empaques",
        items: [
          {
            title: "Etiquetas para velas y cosmética",
            desc: "Etiqueta morada para una vela de soya, en el frasco y en plano.",
            thumb: "assets/disenos/vela-sm.webp",
            full: "assets/disenos/vela.webp",
            original: "assets/disenos/vela.jpg",
            width: 1080, height: 1350,
            alt: "Vela en frasco de vidrio con la etiqueta morada «Calma, vela de soya, lavanda y vainilla, 180 g», junto a la etiqueta en plano.",
            wa: "Hola Erick, vi tu etiqueta de vela y quiero etiquetas para mis productos."
          },
          {
            title: "Etiquetas para productos naturales",
            desc: "Etiqueta para un frasco de miel de 500 g.",
            thumb: "assets/disenos/miel-sm.webp",
            full: "assets/disenos/miel.webp",
            original: "assets/disenos/miel.jpg",
            width: 1080, height: 1350,
            alt: "Frasco de miel con la etiqueta crema «Abeja Andina, miel de abeja pura, Oxapampa, Perú, 500 g» y un ícono de abeja.",
            wa: "Hola Erick, vi tu etiqueta de miel y quiero etiquetas para mis productos."
          },
          {
            title: "Etiquetas para salsas y cremas",
            desc: "Etiqueta para una botella de crema de rocoto casera.",
            thumb: "assets/disenos/aji-sm.webp",
            full: "assets/disenos/aji.webp",
            original: "assets/disenos/aji.jpg",
            width: 1080, height: 1350,
            alt: "Botella roja con la etiqueta verde «Doña Tere, crema de rocoto, picante, 250 ml», junto a la etiqueta en plano.",
            wa: "Hola Erick, vi tu etiqueta de salsa y quiero etiquetas para mis productos."
          }
        ]
      },
      /* Categorías ocultas hasta que tengan imágenes: */
      { id: "productos", name: "Imágenes para productos", items: [] },
      { id: "promociones", name: "Promociones y ofertas", items: [] },
      { id: "redes", name: "Contenido para redes", items: [] }
    ],
    pricing: {
      title: "Precios de lanzamiento",
      subtitle: "Flyers publicitarios para tu negocio",
      plans: [
        { name: "1 flyer digital", detail: "Diseño personalizado", price: "S/ 30" },
        { name: "Paquete de 5 flyers", detail: "Para un mismo negocio · S/ 26 c/u", price: "S/ 130", badge: "Ahorras S/ 20" },
        { name: "Paquete de 10 flyers", detail: "Para un mismo negocio · S/ 24 c/u", price: "S/ 240", badge: "Mejor precio · Ahorras S/ 60", best: true }
      ],
      extra: "Polos, imprenta, etiquetas, reels y diseños especiales: cotización según proyecto.",
      delivery: "Entrega digital en JPG o PNG.",
      wa: "Hola Erick, quiero cotizar flyers para mi negocio. ¿Me cuentas cómo empezamos?"
    }
  },

  /*
    PÁGINAS WEB Y AUTOMATIZACIÓN (sección #web)
    Cada demo vive en su carpeta: demos/<nombre>/index.html
  */
  webDemos: {
    intro:
      "Páginas sencillas, pensadas primero para celular, que ayudan a un negocio a vender, recibir pedidos o automatizar tareas. Las creo con ayuda de Claude Code y Codex.",
    note:
      "Proyectos demo con datos de ejemplo: los negocios, nombres y precios que aparecen son ficticios.",
    price: "Cotización según proyecto",
    items: [
      {
        id: "carta-digital",
        name: "Carta digital con QR",
        type: "Restaurantes",
        desc: "El cliente escanea el QR de la mesa, busca un plato y envía su pedido por WhatsApp.",
        features: ["Código QR", "Buscador", "Pedir por WhatsApp"],
        path: "demos/carta-digital/",
        qr: "demos/carta-digital/qr.svg",
        wa: "Hola Erick, vi tu demo de carta digital con QR y quiero una para mi restaurante."
      },
      {
        id: "catalogo-tienda",
        name: "Catálogo con carrito",
        type: "Tiendas",
        desc: "Catálogo por categorías con carrito: el pedido completo llega ordenado por WhatsApp.",
        features: ["Categorías", "Carrito", "Pedido por WhatsApp"],
        path: "demos/catalogo-tienda/",
        wa: "Hola Erick, vi tu demo de catálogo con carrito y quiero uno para mi tienda."
      },
      {
        id: "invitacion-digital",
        name: "Invitación digital",
        type: "Eventos",
        desc: "Invitación con cuenta regresiva, lugar del evento y confirmación de asistencia.",
        features: ["Cuenta regresiva", "Ubicación", "Confirmar asistencia"],
        path: "demos/invitacion-digital/",
        wa: "Hola Erick, vi tu demo de invitación digital y quiero una para mi evento."
      }
    ]
  },

  /*
    ANIMACIONES PARA LIVES (sección #lives)
    Muestras con marca de agua y nombres ficticios. Videos 720×1280 en assets/video/.
  */
  lives: {
    intro:
      "¿Haces batallas en TikTok LIVE? Creo animaciones 3D con tu nombre, tu sonido y sin fondo: aparecen encima de tu transmisión cuando tú quieras.",
    note:
      "Diseños originales. Los nombres que aparecen son ejemplos y la marca «MUESTRA» no sale en tu pedido.",
    videos: [
      {
        title: "Animaciones para tu batalla",
        desc: "Top Donador, Guantes, VS, Victoria y Gracias por el regalo.",
        src: "assets/video/live-catalogo-1.mp4", poster: "assets/posters/live-catalogo-1.webp", duration: "0:36"
      },
      {
        title: "Nuevas animaciones para tu live",
        desc: "Manda el quiéreme, MVP, Tap tap, SuperFan, Llegó el Top 1 y Batalla oficial.",
        src: "assets/video/live-catalogo-2.mp4", poster: "assets/posters/live-catalogo-2.webp", duration: "0:40"
      },
      {
        title: "Manda el quiéreme",
        desc: "Un corazón 3D con corona que anima a tu público a enviar el regalo.",
        src: "assets/video/live-quiereme.mp4", poster: "assets/posters/live-quiereme.webp", duration: "0:18"
      },
      {
        title: "¡Activaron los guantes!",
        desc: "Para que todo el live se entere en el momento más fuerte de la batalla.",
        src: "assets/video/live-guantes.mp4", poster: "assets/posters/live-guantes.webp", duration: "0:18"
      }
    ],
    listTitle: "Animaciones para elegir",
    list: ["Top Donador", "Guantes", "VS", "Victoria", "Gracias por el regalo", "Manda el quiéreme", "MVP de la batalla", "Nuevo MVP", "Tap tap", "Hazte SuperFan", "Nuevo SuperFan", "Llegó el Top 1", "Flyer Batalla oficial"],
    stepsTitle: "Así de fácil",
    steps: [
      "Eliges tus animaciones y me envías tu nombre.",
      "Las recibes por WhatsApp, con sonido y un video que te enseña a usarlas.",
      "Las añades en TikTok LIVE Studio y presionas ▶ cuando quieras."
    ],
    price: "Cotización según proyecto",
    catalog: "animaciones/",
    wa: "Hola Erick, vi tus animaciones para lives y quiero unas con mi nombre."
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
      "Soy Erick Jaime, vivo en Lima y produzco contenido audiovisual con herramientas de inteligencia artificial. Me interesa todo el proceso: encontrar el tema, ordenarlo en un guion claro y llevarlo a un video que se entienda desde el primer segundo. Hoy dirijo tres canales propios y puedo aparecer frente a cámara cuando el proyecto lo necesita.",
      "Vengo de la atención al cliente y las ventas. Esa experiencia me enseñó a escuchar qué necesita la otra persona, a comunicar con claridad y a trabajar con procedimientos y plazos. Hoy la aplico a la creación de contenido: pienso en quién va a ver el video y en qué debe llevarse."
    ],
    experience: [
      { org: "Creador de contenido independiente", role: "Fandomia TV, Full Show TV y MangaVerse", years: "2025–hoy" },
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
        { name: "Claude", use: "Guiones e investigación. Con Claude Code creo páginas web y automatizaciones.", logos: ["claude"] },
        { name: "ChatGPT", use: "Ideas, textos y apoyo creativo.", logos: ["openai"] },
        { name: "Codex", use: "Creación de páginas web y automatización de la producción de videos.", logos: ["codex"] },
        { name: "Google Gemini", use: "Investigación y apoyo creativo.", logos: ["gemini"] },
        { name: "Google Antigravity", use: "Desarrollo asistido por IA.", logos: ["antigravity"] },
        { name: "Google Flow", use: "Imágenes y escenas de video con IA.", logos: ["google-flow.png"] },
        { name: "Google Flow Music", use: "Música independiente creada con IA.", logos: ["google-music.png"] },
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

  /* Bloque "¿Qué quieres ver?" del inicio: cada tarjeta lleva a una sección.
     img: miniatura (o logos: lista de logos de canales). */
  choose: {
    title: "¿Qué quieres ver?",
    items: [
      { href: "#tienda", title: "Mi tienda de servicios", desc: "Todo lo que vendo, con ejemplos y precios.", img: "assets/img/logo.svg", theme: "store" },
      { href: "#publicidad", title: "Reels y anuncios publicitarios", desc: "Videos que venden tu producto o servicio.", img: "assets/img/elige-reels.webp", theme: "reels" },
      { href: "#animacion-ia", title: "Animación audiovisual con IA", desc: "Intros y escenas de cine creadas con tu idea.", img: "assets/ia/escena-1-sm.webp", theme: "ai" },
      { href: "#web", title: "Páginas web para negocios", desc: "Cartas QR, catálogos e invitaciones. Pruébalas.", img: "assets/img/elige-web.webp", theme: "web" },
      { href: "#disenos", title: "Diseños, polos y etiquetas", desc: "Flyers, imprenta, ropa y empaques.", img: "assets/disenos/flyer-servicios-ia-sm.webp", theme: "design" },
      { href: "#proyectos", title: "Mis canales y contenido audiovisual", desc: "3 canales propios y más de 130 videos.", logos: ["assets/logos/fullshowtv.webp", "assets/logos/mangaverse.webp", "assets/logos/fandomiatv.webp"], theme: "channels" },
      { href: "#lives", title: "Animaciones para TikTok LIVE", desc: "Con tu nombre y sin fondo, para tus batallas.", img: "assets/posters/live-quiereme.webp", theme: "lives" }
    ]
  },

  nav: [
    { label: "Tienda", href: "#tienda" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Video IA", href: "#animacion-ia" },
    { label: "Diseños y webs", href: "#disenos" },
    { label: "Lives", href: "#lives" },
    { label: "Publicidad", href: "#publicidad" },
    { label: "Aporto", href: "#aporto" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Proceso", href: "#proceso" },
    { label: "Herramientas", href: "#herramientas" },
    { label: "Contacto", href: "#contacto" }
  ]
};
