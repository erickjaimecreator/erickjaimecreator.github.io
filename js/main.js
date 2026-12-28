(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var main = document.getElementById("contenido");

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var ICONS = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.2h2.6l.4-3.1h-3V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21z" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.3 3c.3 2.3 1.7 3.8 3.9 4v3a7 7 0 0 1-3.8-1.2v6.1A5.9 5.9 0 1 1 10.5 9v3.1a2.8 2.8 0 1 0 2.8 2.8V3z" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.3 1.7 2.2 2.2.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.3.6-.1.9-.9 1.7-1.9 1.7-2.8-.1-6.2-3.4-6.3-6.2 0-.6.3-1.1.6-1.5z" fill="currentColor"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6.5" width="13" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m15.5 10.5 5-3v9l-5-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="10" r="1.3" fill="currentColor"/></svg>',
    social: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="5.5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18.5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8.4 10.8 7.2-4m-7.2 6.4 7.2 4" stroke="currentColor" stroke-width="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19 15.5c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3z" fill="currentColor"/></svg>',
    formats: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="12" height="9" rx="1.8" fill="none" stroke="currentColor" stroke-width="2"/><rect x="16.5" y="3.5" width="5" height="17" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    brand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 20 8v8l-8 4.5L4 16V8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/></svg>',
    flow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h11m0 0-3-3m3 3-3 3M20 17H9m0 0 3-3m-3 3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    open: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m0-6-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function waLink(msg) { return D.person.whatsappUrl; }
  function waButton(msg, label, srExtra, cls) {
    return '<a class="btn btn-wa ' + (cls || "btn-sm") + '" href="' + esc(waLink(msg)) + '" target="_blank" rel="noopener noreferrer">' +
      ICONS.whatsapp + "<span>" + esc(label) + "</span>" +
      '<span class="sr-only">' + (srExtra ? " " + esc(srExtra) : "") + " (WhatsApp, se abre en otra pestaña)</span></a>";
  }
  var SOCIAL_LABEL = { youtube: "YouTube", facebook: "Facebook", tiktok: "TikTok" };

  function clip(v, headingLevel) {
    var h = headingLevel || "h4";
    return (
      '<figure class="clip' + (v.format === "h" ? " clip-h" : "") + '">' +
        '<div class="clip-frame">' +
          (v.youtube ? '<button type="button" class="yt" data-yt="' + esc(v.youtube) + '" data-yt-t="' + esc(v.title) + '" aria-label="' + esc("Reproducir: " + v.title) + '"><img src="' + esc(v.poster) + '" alt="" width="1280" height="720" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>' :
          '<video controls playsinline preload="none" ' + (v.format === "h" ? 'width="1280" height="720" ' : 'width="720" height="1280" ') +
            'data-poster="' + esc(v.poster) + '" ' +
            'aria-label="' + esc("Video: " + v.title) + '">' +
            '<source src="' + esc(v.src) + '" type="video/mp4">' +
            'Tu navegador no puede reproducir este video. <a href="' + esc(v.src) + '">Abrir el archivo</a>.' +
          "</video>") +
        "</div>" +
        '<figcaption class="clip-cap">' +
          '<span class="clip-meta">' + esc(v.duration) + (v.lang === "en" ? " · en inglés" : "") + "</span>" +
          "<" + h + ' class="clip-title"' + (v.lang === "en" ? ' lang="en"' : "") + ">" + esc(v.title) + "</" + h + ">" +
          '<p class="clip-desc">' + esc(v.desc) + "</p>" +
        "</figcaption>" +
      "</figure>"
    );
  }

  function socialLinks(p) {
    return Object.keys(p.social).map(function (k) {
      return '<a class="btn btn-social" href="' + esc(p.social[k]) + '" target="_blank" rel="noopener noreferrer">' +
        ICONS[k] + "<span>" + SOCIAL_LABEL[k] + '</span><span class="sr-only"> de ' + esc(p.name) + " (se abre en otra pestaña)</span></a>";
    }).join("");
  }

  function shareBlock(id, name) {
    return '<div class="share">' +
      '<a class="share-anchor" href="#' + id + '">' + ICONS.link + "<span>#" + id + "</span></a>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-copy="' + id + '">Copiar enlace<span class="sr-only"> del apartado ' + esc(name) + "</span></button>" +
    "</div>";
  }

  /* ---------- decoraciones por tema (siempre fuera de los videos) ---------- */
  var DECOR = {
    fst: '<div class="decor decor-fst" aria-hidden="true"><span class="speed"></span><span class="tone tone-a"></span><span class="tone tone-b"></span></div>',
    mv: '<div class="decor decor-mv" aria-hidden="true"><span class="glow glow-a"></span><span class="glow glow-b"></span><span class="stars"></span><span class="slash"></span></div>',
    fan: '<div class="decor decor-fan" aria-hidden="true"><span class="dots"></span><span class="beam"></span></div>',
    dcs: '<div class="decor decor-dcs" aria-hidden="true"><span class="fog"></span><span class="drip"></span></div>',
    cso: '<div class="decor decor-cso" aria-hidden="true"><span class="burst"></span><span class="dots"></span></div>'
  };

  /* ---------- secciones ---------- */
  function renderHero() {
    var p = D.person;
    var tiles = D.projects.map(function (pr, i) {
      return '<a class="tile tile-' + pr.theme + '" href="#' + pr.id + '" style="--i:' + i + '">' +
        '<img src="' + esc(pr.logo) + '" alt="" width="512" height="512" class="tile-logo tile-logo-' + pr.theme + '">' +
        '<span class="tile-text"><span class="tile-name">' + esc(pr.name) + "</span>" +
        '<span class="tile-kicker">' + esc(pr.kicker) + "</span></span>" +
        '<span class="tile-arrow">' + ICONS.arrow + "</span></a>";
    }).join("");
    tiles += '<a class="tile tile-ads" href="#publicidad" style="--i:' + D.projects.length + '">' +
      '<span class="tile-ads-marks" aria-hidden="true"><span class="m-nova">NOVA <em>Audio</em></span><span class="m-renueva">RENUEVA HOGAR</span></span>' +
      '<span class="tile-text"><span class="tile-name">Publicidad creativa</span><span class="tile-kicker">Conceptos para marcas ficticias</span></span>' +
      '<span class="tile-arrow">' + ICONS.arrow + "</span></a>";

    // "¿Qué quieres ver?": tarjetas que llevan directo a cada tipo de trabajo.
    var choose = D.choose ? '<nav class="choose" aria-labelledby="choose-title">' +
      '<h2 class="choose-title" id="choose-title">' + esc(D.choose.title) + "</h2>" +
      '<ul class="choose-list">' + D.choose.items.map(function (c) {
        var media = c.logos
          ? '<span class="choose-logos">' + c.logos.map(function (l) { return '<img src="' + esc(l) + '" alt="" width="48" height="48">'; }).join("") + "</span>"
          : '<img class="choose-img" src="' + esc(c.img) + '" alt="" width="72" height="96" decoding="async">';
        return '<li><a class="choose-card choose-' + esc(c.theme) + '" href="' + esc(c.href) + '">' +
          '<span class="choose-media">' + media + "</span>" +
          '<span class="choose-text"><span class="choose-name">' + esc(c.title) + '</span><span class="choose-desc">' + esc(c.desc) + "</span></span>" +
          '<span class="choose-arrow">' + ICONS.arrow + "</span></a></li>";
      }).join("") + "</ul></nav>" : "";

    return '<section class="hero" id="inicio" aria-labelledby="hero-title">' +
      '<div class="wrap hero-inner">' +
        '<div class="hero-copy reveal">' +
          '<p class="eyebrow">' + esc(p.location) + "</p>" +
          '<h1 id="hero-title">' + esc(p.name) + "</h1>" +
          '<p class="hero-title">' + esc(p.title) + "</p>" +
          '<p class="hero-sub">' + esc(p.subtitle) + "</p>" +
          choose +
          '<p class="hero-intro">' + esc(p.intro) + "</p>" +
          (D.stats ? '<ul class="hero-stats">' + D.stats.map(function (s) {
            return '<li' + (s.wide ? ' class="stat-wide"' : "") + '><span class="stat-value">' + esc(s.value) + '</span><span class="stat-label">' + esc(s.label) + "</span></li>";
          }).join("") + "</ul>" : "") +
          '<div class="btn-row">' +
            (D.choose
              ? waButton("Hola Erick, vi tu portafolio y quiero cotizar un trabajo.", "Escríbeme por WhatsApp", "", "btn-md") +
                '<a class="btn btn-outline" href="#contacto">Más formas de contacto</a>'
              : '<a class="btn btn-primary" href="#proyectos">Ver proyectos</a>' +
                (D.designs ? '<a class="btn btn-outline" href="#disenos">Ver diseños y webs</a>' : "") +
                '<a class="btn btn-outline" href="#contacto">Contactar</a>') +
          "</div>" +
        "</div>" +
        '<nav class="hero-tiles" id="proyectos" aria-label="Proyectos">' +
          '<h2 class="tiles-title">Proyectos</h2>' + tiles +
        "</nav>" +
      "</div>" +
    "</section>";
  }

  function renderProject(pr) {
    var hid = pr.id + "-title";
    return '<section class="project theme-' + pr.theme + '" id="' + pr.id + '" aria-labelledby="' + hid + '">' +
      (DECOR[pr.theme] || "") +
      '<div class="wrap project-grid' + (pr.videos.length ? "" : " no-clips") + (pr.videos.some(function (v) { return v.format === "h"; }) ? " has-h" : "") + (pr.videos.length === 1 ? " one-clip" : "") + '">' +
        '<header class="p-head reveal">' +
          '<div class="p-logo-wrap"><img class="p-logo p-logo-' + pr.theme + '" src="' + esc(pr.logo) + '" alt="' + esc(pr.logoAlt) + '" width="512" height="512" loading="lazy"></div>' +
          '<div class="p-titles">' +
            '<p class="p-kicker">' + esc(pr.kicker) + "</p>" +
            '<h2 id="' + hid + '">' + esc(pr.name) + "</h2>" +
            '<p class="p-tagline">' + esc(pr.tagline) + "</p>" +
          "</div>" +
        "</header>" +
        '<div class="p-about card reveal">' +
          "<h3>De qué trata</h3><p>" + esc(pr.about) + "</p>" +
          "<h3>Para quién</h3><p>" + esc(pr.audience) + "</p>" +
        "</div>" +
        (pr.videos.length ? '<div class="p-clips">' + pr.videos.map(function (v) { return clip(v, "h3"); }).join("") + "</div>" : "") +
        '<div class="p-role card reveal">' +
          "<h3>Mi participación</h3><ul>" + pr.role.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div class="p-links reveal">' +
          '<div class="social-row">' + socialLinks(pr) + "</div>" +
          shareBlock(pr.id, pr.name) +
          '<p class="p-note">' + esc(pr.note) + "</p>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  function renderAds() {
    var A = D.ads;
    var items = A.items.map(function (ad) {
      var hid = ad.id + "-title";
      return '<article class="ad ad-' + ad.theme + '" id="' + ad.id + '" aria-labelledby="' + hid + '">' +
        '<div class="wrap ad-grid">' +
          '<div class="ad-copy reveal">' +
            '<p class="ad-type">' + esc(ad.type) + "</p>" +
            '<h3 id="' + hid + '" class="ad-brand">' + esc(ad.brand) + "</h3>" +
            '<p class="ad-flag">' + esc(ad.disclaimer) + "</p>" +
            "<h4>Objetivo</h4><p>" + esc(ad.goal) + "</p>" +
            "<h4>Mi participación</h4><ul>" + ad.role.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
            shareBlock(ad.id, ad.brand) +
          "</div>" +
          '<div class="ad-media">' + clip(ad.video, "h4") + "</div>" +
        "</div>" +
      "</article>";
    }).join("");
    return '<section class="ads" id="publicidad" aria-labelledby="ads-title">' +
      '<div class="wrap ads-head reveal">' +
        '<p class="eyebrow">Conceptos publicitarios</p>' +
        '<h2 id="ads-title">Publicidad creativa</h2>' +
        '<p class="ads-intro">' + esc(A.intro) + "</p>" +
      "</div>" + items +
    "</section>";
  }

  /* ---------- Diseños: galería con visor ---------- */
  var gallery = []; // todas las piezas visibles, en orden, para el visor
  function renderDesigns() {
    var G = D.designs;
    if (!G) return "";
    var cats = G.categories.filter(function (c) { return c.items && c.items.length; });
    var groups = cats.map(function (c) {
      var cards = c.items.map(function (it) {
        var i = gallery.push(it) - 1;
        return '<li class="g-item reveal">' +
          '<a class="g-thumb" href="' + esc(it.full) + '" data-g="' + i + '">' +
            '<img src="' + esc(it.thumb) + '" alt="' + esc(it.alt) + '" width="540" height="' + Math.round(540 * it.height / it.width) + '" loading="lazy" decoding="async">' +
            '<span class="g-zoom" aria-hidden="true">' + ICONS.expand + "</span>" +
            '<span class="sr-only">Ver en grande: ' + esc(it.title) + "</span>" +
          "</a>" +
          '<div class="g-cap">' +
            "<h4>" + esc(it.title) + "</h4>" +
            "<p>" + esc(it.desc) + "</p>" +
            waButton(it.wa, "Quiero algo así", "· " + it.title) +
          "</div>" +
        "</li>";
      }).join("");
      return '<div class="g-group"><h3 class="g-group-title">' + esc(c.name) + '</h3><ul class="g-grid">' + cards + "</ul></div>";
    }).join("");

    var P = G.pricing, pricing = "";
    if (P) {
      pricing = '<div class="pricing reveal" aria-labelledby="pricing-title">' +
        '<div class="pricing-head"><h3 id="pricing-title">' + esc(P.title) + "</h3><p>" + esc(P.subtitle) + "</p></div>" +
        '<ul class="plans">' + P.plans.map(function (pl) {
          return '<li class="plan' + (pl.best ? " plan-best" : "") + '">' +
            (pl.badge ? '<span class="plan-badge">' + esc(pl.badge) + "</span>" : "") +
            '<span class="plan-name">' + esc(pl.name) + '</span><span class="plan-detail">' + esc(pl.detail) + "</span>" +
            '<span class="plan-price"><small>desde</small> ' + esc(pl.price) + "</span></li>";
        }).join("") + "</ul>" +
        '<p class="pricing-extra">' + esc(P.extra) + " " + esc(P.delivery) + "</p>" +
        waButton(P.wa, "Cotizar por WhatsApp", "", "btn-md") +
      "</div>";
    }

    return '<section class="designs" id="disenos" aria-labelledby="designs-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Diseño gráfico con IA</p>' +
          '<h2 id="designs-title">Diseños</h2>' +
          "<p>" + esc(G.intro) + "</p>" +
          '<p class="designs-flag">' + esc(G.disclaimer) + "</p>" +
        "</div>" +
        groups + pricing +
      "</div>" +
    "</section>";
  }

  /* ---------- Páginas web y automatización ---------- */
  function renderWeb() {
    var W = D.webDemos;
    if (!W) return "";
    var cards = W.items.map(function (d) {
      var hid = "demo-" + d.id + "-title";
      return '<li class="demo reveal">' +
        '<div class="phone" aria-hidden="true">' +
          '<span class="phone-notch"></span>' +
          '<div class="phone-screen">' +
            '<iframe src="' + esc(d.path) + '" title="" tabindex="-1" loading="lazy" width="390" height="844"></iframe>' +
          "</div>" +
        "</div>" +
        '<div class="demo-copy">' +
          '<p class="demo-type"><span class="demo-tag">Proyecto demo</span> ' + esc(d.type) + "</p>" +
          '<h3 id="' + hid + '">' + esc(d.name) + "</h3>" +
          "<p>" + esc(d.desc) + "</p>" +
          '<ul class="demo-feats">' + d.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
          (d.qr ? '<div class="demo-qr"><img src="' + esc(d.qr) + '" alt="Código QR que abre la demo de ' + esc(d.name) + '" width="96" height="96" loading="lazy"><span>Escanéalo con tu celular para abrir la carta.</span></div>' : "") +
          '<p class="demo-price">' + esc(W.price) + "</p>" +
          '<div class="demo-actions">' +
            '<a class="btn btn-primary btn-sm" href="' + esc(d.path) + '" target="_blank" rel="noopener">' + ICONS.open + '<span>Abrir demo</span><span class="sr-only"> de ' + esc(d.name) + " (se abre en otra pestaña)</span></a>" +
            waButton(d.wa, "Quiero una así", "· " + d.name) +
          "</div>" +
        "</div>" +
      "</li>";
    }).join("");
    return '<section class="webdemos" id="web" aria-labelledby="web-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Páginas web y automatización</p>' +
          '<h2 id="web-title">Webs que trabajan por tu negocio</h2>' +
          "<p>" + esc(W.intro) + "</p>" +
          '<p class="designs-flag">' + esc(W.note) + "</p>" +
        "</div>" +
        '<ul class="demo-grid">' + cards + "</ul>" +
      "</div>" +
    "</section>";
  }

  /* ---------- Mi tienda ---------- */
  function renderStore() {
    var T = D.store, p = D.person;
    if (!T) return "";
    return '<section class="store" id="tienda" aria-labelledby="store-title">' +
      '<div class="wrap store-grid">' +
        '<div class="store-copy reveal">' +
          '<p class="eyebrow">Mi tienda</p>' +
          '<h2 id="store-title">' + esc(T.title) + "</h2>" +
          "<p>" + esc(T.intro) + "</p>" +
          '<h3>' + esc(T.listTitle) + '</h3><ul class="store-list">' + T.list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
          '<div class="btn-row">' +
            '<a class="btn btn-primary btn-md" href="' + esc(T.url) + '" target="_blank" rel="noopener noreferrer">' + ICONS.open + "<span>Visitar mi tienda</span>" + '<span class="sr-only"> (se abre en otra pestaña)</span></a>' +
            '<a class="btn btn-outline btn-md" href="' + esc(p.tiktokUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.tiktok + "<span>Sígueme en TikTok</span>" + '<span class="sr-only"> (se abre en otra pestaña)</span></a>' +
          "</div>" +
        "</div>" +
        '<a class="store-img reveal" href="' + esc(T.url) + '" target="_blank" rel="noopener noreferrer" aria-hidden="true" tabindex="-1"><img src="' + esc(T.img) + '" alt="' + esc(T.imgAlt) + '" width="1200" height="630" loading="lazy"></a>' +
      "</div>" +
    "</section>";
  }

  /* ---------- Animación audiovisual con IA ---------- */
  function renderAiFilm() {
    var A = D.aiFilm;
    if (!A) return "";
    return '<section class="aifilm" id="animacion-ia" aria-labelledby="aifilm-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Cine con IA</p>' +
          '<h2 id="aifilm-title">' + esc(A.title) + "</h2>" +
          "<p>" + esc(A.intro) + "</p>" +
        "</div>" +
        '<div class="aifilm-main"><div class="carru" id="carru" role="group" aria-label="Animaciones del canal">' + clip(A.videos[0], "h3") +
            '<button type="button" class="carru-f carru-a" aria-label="Animación anterior">' + ICONS.prev + '</button><button type="button" class="carru-f carru-s" aria-label="Animación siguiente">' + ICONS.next + "</button>" +
            '<ul class="carru-l">' + A.videos.map(function (v, i) { return '<li><button type="button" data-v="' + i + '"' + (i ? "" : ' aria-current="true"') + '><img src="' + esc(v.thumb) + '" alt="" width="320" height="180" loading="lazy"><span>' + esc(v.tab) + "</span></button></li>"; }).join("") + "</ul></div>" +
          '<div class="aifilm-info"><h3>' + esc(A.roleTitle) + "</h3><ul>" + A.role.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
            "<h3>" + esc(A.toolsTitle) + '</h3><ul class="aifilm-tools">' + A.tools.map(function (t) {
              return '<li><img src="' + esc(t.logo) + '" alt="" width="52" height="52" loading="lazy"><span><strong>' + esc(t.name) + "</strong>" + esc(t.use) + "</span></li>";
            }).join("") + "</ul></div>" +
        "</div>" +
        '<h3 class="aifilm-sub">' + esc(A.scenesTitle) + '</h3><ul class="aifilm-scenes">' + A.scenes.map(function (it) {
          var i = gallery.push(it) - 1;
          return '<li class="reveal"><a class="g-thumb" href="' + esc(it.full) + '" data-g="' + i + '"><img src="' + esc(it.thumb) + '" alt="' + esc(it.alt) + '" width="640" height="360" loading="lazy" decoding="async">' +
            '<span class="g-zoom" aria-hidden="true">' + ICONS.expand + '</span><span class="sr-only">Ver en grande: ' + esc(it.title) + "</span></a><h4>" + esc(it.title) + "</h4><p>" + esc(it.desc) + "</p></li>";
        }).join("") + "</ul>" +
        '<div class="aifilm-order reveal"><h3>' + esc(A.plansTitle) + "</h3><p>" + esc(A.plansIntro) + '</p><ul class="plans">' + A.plans.map(function (pl) {
          return '<li class="plan"><span class="plan-name">' + esc(pl.name) + '</span><span class="plan-detail">' + esc(pl.detail) + '</span><span class="plan-price"><small>desde</small> ' + esc(pl.price) + '<small class="plan-usd">' + esc(pl.usd) + "</small></span></li>";
        }).join("") + "</ul>" +
          '<a class="btn btn-primary btn-md" href="' + esc(A.order) + '" target="_blank" rel="noopener noreferrer">' + ICONS.open + '<span>Pedir mi intro</span><span class="sr-only"> (se abre en otra pestaña)</span></a>' +
          '<p class="aifilm-note">' + esc(A.note) + "</p></div>" +
      "</div>" +
    "</section>";
  }

  /* ---------- Animaciones para TikTok LIVE ---------- */
  function renderLives() {
    var L = D.lives;
    if (!L) return "";
    return '<section class="lives" id="lives" aria-labelledby="lives-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Para streamers</p>' +
          '<h2 id="lives-title">Animaciones para lives</h2>' +
          "<p>" + esc(L.intro) + "</p>" +
          '<p class="designs-flag">' + esc(L.note) + "</p>" +
        "</div>" +
        '<div class="lives-clips">' + L.videos.map(function (v) { return clip(v, "h3"); }).join("") + "</div>" +
        '<div class="lives-info reveal">' +
          "<div><h3>" + esc(L.listTitle) + '</h3><ul class="lives-list">' + L.list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>" +
          "<div><h3>" + esc(L.stepsTitle) + '</h3><ol class="lives-steps">' + L.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
            '<p class="demo-price">' + esc(L.price) + "</p>" +
            '<div class="btn-row"><a class="btn btn-outline" href="' + esc(L.catalog) + '">Ver el catálogo completo</a>' + waButton(L.wa, "Quiero mis animaciones", "", "btn-md") + "</div></div>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  function renderStrengths() {
    var S = D.strengths;
    if (!S) return "";
    var cards = S.items.map(function (it) {
      return '<li class="strength reveal"><span class="strength-icon">' + (ICONS[it.icon] || "") + "</span>" +
        "<h3>" + esc(it.name) + "</h3><p>" + esc(it.text) + "</p></li>";
    }).join("");
    return '<section class="strengths" id="aporto" aria-labelledby="strengths-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Perfil profesional</p>' +
          '<h2 id="strengths-title">' + esc(S.title) + "</h2>" +
          "<p>" + esc(S.intro) + "</p>" +
        "</div>" +
        '<ul class="strength-grid">' + cards + "</ul>" +
      "</div>" +
    "</section>";
  }

  function renderAbout() {
    var a = D.about, p = D.person;
    function list(rows) {
      return rows.map(function (r) {
        return '<li><span class="tl-years">' + esc(r.years) + '</span><span class="tl-org">' + esc(r.org) + '</span><span class="tl-role">' + esc(r.role) + "</span></li>";
      }).join("");
    }
    return '<section class="about" id="sobre-mi" aria-labelledby="about-title">' +
      '<div class="wrap about-grid">' +
        '<div class="about-photo reveal"><img src="' + esc(p.photo) + '" alt="' + esc(p.photoAlt) + '" width="720" height="960" loading="lazy"></div>' +
        '<div class="about-copy reveal">' +
          '<p class="eyebrow">Sobre mí</p>' +
          '<h2 id="about-title">Creatividad, IA y trato con las personas</h2>' +
          a.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
          '<div class="about-cols">' +
            '<div><h3>Experiencia</h3><ul class="timeline">' + list(a.experience) + "</ul></div>" +
            '<div><h3>Formación</h3><ul class="timeline">' + list(a.education) + "</ul>" +
              "<h3>Idiomas</h3><p>" + esc(a.languages) + "</p>" +
              '<p class="muted">' + esc(a.selfTaught) + "</p></div>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  function renderProcess() {
    var steps = D.process.map(function (s, i) {
      return '<li class="step reveal"><span class="step-n" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" +
        "<h3>" + esc(s.name) + "</h3><p>" + esc(s.text) + "</p></li>";
    }).join("");
    return '<section class="process" id="proceso" aria-labelledby="process-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Capacidades y proceso</p>' +
          '<h2 id="process-title">Del guion al video final</h2>' +
          "<p>Así trabajo cada pieza. Uso herramientas de IA en la animación, las imágenes y la voz; mi trabajo está en el guion, las decisiones visuales, el montaje y la revisión.</p>" +
        "</div>" +
        '<ol class="steps">' + steps + "</ol>" +
      "</div>" +
    "</section>";
  }

  function renderTools() {
    var groups = D.tools.map(function (g) {
      var items = g.items.map(function (t) {
        var logos = t.logos.map(function (l) {
          return '<img' + (/\.png$/.test(l) ? ' class="tool-app"' : "") + ' src="assets/tools/' + esc(l) + (/\.png$/.test(l) ? "" : ".svg") + '" alt="" width="40" height="40" loading="lazy">';
        }).join("");
        return '<li class="tool"><span class="tool-logos' + (t.logos.length > 1 ? " multi" : "") + '" aria-hidden="true">' + logos + "</span>" +
          '<span class="tool-text"><span class="tool-name">' + esc(t.name) + '</span><span class="tool-use">' + esc(t.use) + "</span></span></li>";
      }).join("");
      return '<div class="tool-group reveal"><h3>' + esc(g.group) + '</h3><ul class="tool-grid">' + items + "</ul></div>";
    }).join("");
    return '<section class="tools-section" id="herramientas" aria-labelledby="tools-title">' +
      '<div class="wrap">' +
        '<div class="process-head reveal">' +
          '<p class="eyebrow">Herramientas</p>' +
          '<h2 id="tools-title">Las apps con las que trabajo</h2>' +
          "<p>Combino herramientas de inteligencia artificial, edición y publicación para llevar cada idea del guion al video final.</p>" +
        "</div>" +
        groups +
      "</div>" +
    "</section>";
  }

  function renderContact() {
    var p = D.person;
    return '<section class="contact" id="contacto" aria-labelledby="contact-title">' +
      '<div class="wrap contact-inner reveal">' +
        '<p class="eyebrow">Contacto</p>' +
        '<h2 id="contact-title">¿Tienes un proyecto en mente?</h2>' +
        "<p>Escríbeme por WhatsApp o por correo. Estoy disponible para empleos y proyectos de creación de contenido, edición de video, diseño de flyers y piezas para redes, páginas web para negocios, animaciones para lives, automatización con IA, manejo de redes sociales y presentación frente a cámara.</p>" +
        '<div class="contact-actions">' +
          '<a class="btn btn-primary btn-lg" href="' + esc(p.whatsappUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.whatsapp + "<span>WhatsApp</span>" + '<span class="sr-only"> (se abre en otra pestaña)</span></a>' +
          '<a class="btn btn-outline btn-lg" href="mailto:' + esc(p.email) + '">' + ICONS.mail + "<span>" + esc(p.email) + "</span></a>" +
          '<a class="btn btn-outline btn-lg" href="' + esc(p.tiktokUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.tiktok + "<span>TikTok " + esc(p.tiktokLabel) + "</span>" + '<span class="sr-only"> (se abre en otra pestaña)</span></a>' +
          '<a class="btn btn-outline btn-lg" href="' + esc(D.store.url) + '" target="_blank" rel="noopener noreferrer">' + ICONS.open + "<span>Mi tienda</span>" + '<span class="sr-only"> (se abre en otra pestaña)</span></a>' +
          '<a class="btn btn-outline btn-lg" href="' + esc(p.cv) + '" download="' + esc(p.cvDownloadName) + '">' + ICONS.download + "<span>Descargar CV (PDF)</span></a>" +
        "</div>" +
        '<p class="contact-loc">' + esc(p.location) + "</p>" +
      "</div>" +
    "</section>";
  }

  function renderNav() {
    document.getElementById("nav-list").innerHTML = D.nav.map(function (n) {
      return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>";
    }).join("");
    document.getElementById("footer").innerHTML =
      "<p>© " + new Date().getFullYear() + " " + esc(D.person.name) + " · " + esc(D.person.location) + "</p>" +
      '<p class="muted">' + D.projects.map(function (pr) { return esc(pr.name); }).join(", ").replace(/, ([^,]*)$/, " y $1") + " son proyectos personales que utilizan material de terceros; los derechos de personajes y viñetas pertenecen a sus autores. NOVA Audio y Renueva Hogar son marcas ficticias, y los negocios de las demos web también son ficticios.</p>" +
      '<p><a href="' + esc(D.store.url) + '" target="_blank" rel="noopener noreferrer">Mi tienda</a> · <a href="' + esc(D.person.tiktokUrl) + '" target="_blank" rel="noopener noreferrer">TikTok ' + esc(D.person.tiktokLabel) + '</a> · <a href="#inicio">Volver arriba</a></p>';
  }

  /* ---------- montaje ---------- */
  main.innerHTML = renderHero() + renderStore() + D.projects.map(renderProject).join("") + renderAiFilm() + renderDesigns() + renderWeb() + renderLives() + renderAds() + renderStrengths() + renderAbout() + renderProcess() + renderTools() + renderContact();
  renderNav();

  /* ---------- comportamiento ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var videos = Array.prototype.slice.call(document.querySelectorAll("video"));

  // Portadas diferidas: se asignan al acercarse al viewport.
  function setPoster(v) { if (!v.poster && v.dataset.poster) v.poster = v.dataset.poster; }
  if ("IntersectionObserver" in window) {
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { setPoster(e.target); pio.unobserve(e.target); } });
    }, { rootMargin: "800px 0px" });
    videos.forEach(function (v) { pio.observe(v); });

    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); rio.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { reduceMotion ? el.classList.add("is-in") : rio.observe(el); });
  } else {
    videos.forEach(setPoster);
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  // Un solo video a la vez.
  document.addEventListener("play", function (e) {
    if (e.target.tagName !== "VIDEO") return;
    videos.forEach(function (v) { if (v !== e.target && !v.paused) v.pause(); });
  }, true);

  // Videos de YouTube: se cargan solo cuando la persona toca reproducir.
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-yt]"); if (!b) return;
    videos.forEach(function (v) { if (!v.paused) v.pause(); });
    var f = document.createElement("iframe"); f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.yt + "?autoplay=1&rel=0&playsinline=1&hl=es"; f.title = b.dataset.ytT;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; b.replaceWith(f); f.focus();
  });

  // Carrusel de animaciones con IA: cada una se reproduce sola y al terminar sigue la próxima.
  var carru = document.getElementById("carru");
  if (carru) {
    var cl = D.aiFilm.videos, cv = carru.querySelector("video"), cb = carru.querySelectorAll("[data-v]"), ci = 0;
    var pon = function (i) {
      ci = (i + cl.length) % cl.length; var v = cl[ci], tira = carru.querySelector(".carru-l"), b = cb[ci];
      cv.pause(); cv.poster = cv.dataset.poster = v.poster; cv.src = v.src; cv.setAttribute("aria-label", "Video: " + v.title);
      carru.querySelector(".clip-meta").textContent = v.duration; carru.querySelector(".clip-title").textContent = v.title; carru.querySelector(".clip-desc").textContent = v.desc;
      cb.forEach(function (x, k) { if (k === ci) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
      tira.scrollTo({ left: b.parentElement.offsetLeft - (tira.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      var p = cv.play(); if (p) p.catch(function () {});
    };
    carru.addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]");
      if (b) pon(Number(b.dataset.v)); else if (e.target.closest(".carru-a")) pon(ci - 1); else if (e.target.closest(".carru-s")) pon(ci + 1);
    });
    cv.addEventListener("ended", function () { if (ci < cl.length - 1) pon(ci + 1); });
  }

  // Visor de diseños: al tocar una miniatura se abre en grande.
  // Sin soporte de <dialog>, el enlace abre la imagen directamente.
  if (gallery.length && window.HTMLDialogElement) {
    var lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.setAttribute("aria-label", "Diseño ampliado");
    lb.innerHTML =
      '<figure class="lb-fig"><img class="lb-img" alt=""><figcaption class="lb-cap"></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-close">' + ICONS.close + '<span class="sr-only">Cerrar</span></button>' +
      (gallery.length > 1 ?
        '<button type="button" class="lb-btn lb-prev">' + ICONS.prev + '<span class="sr-only">Diseño anterior</span></button>' +
        '<button type="button" class="lb-btn lb-next">' + ICONS.next + '<span class="sr-only">Diseño siguiente</span></button>' : "");
    document.body.appendChild(lb);
    var lbImg = lb.querySelector(".lb-img"), lbCap = lb.querySelector(".lb-cap"), lbIndex = 0, lbOpener = null;
    var showItem = function (i) {
      lbIndex = (i + gallery.length) % gallery.length;
      var it = gallery[lbIndex];
      lbImg.src = it.full; lbImg.alt = it.alt; lbImg.width = it.width; lbImg.height = it.height;
      lbCap.innerHTML = "<strong>" + esc(it.title) + "</strong> " +
        '<span class="lb-count">' + (lbIndex + 1) + " / " + gallery.length + "</span>" +
        waButton(it.wa, "Quiero algo así", "· " + it.title);
    };
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-g]");
      if (!a) return;
      e.preventDefault();
      lbOpener = a;
      showItem(Number(a.dataset.g));
      lb.showModal();
    });
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".lb-close") || e.target === lb) lb.close();
      else if (e.target.closest(".lb-prev")) showItem(lbIndex - 1);
      else if (e.target.closest(".lb-next")) showItem(lbIndex + 1);
    });
    lb.addEventListener("keydown", function (e) {
      if (gallery.length < 2) return;
      if (e.key === "ArrowLeft") showItem(lbIndex - 1);
      if (e.key === "ArrowRight") showItem(lbIndex + 1);
    });
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null || gallery.length < 2) return;
      var dx = e.changedTouches[0].clientX - touchX; touchX = null;
      if (Math.abs(dx) > 50) showItem(lbIndex + (dx < 0 ? 1 : -1));
    });
    lb.addEventListener("close", function () { if (lbOpener) lbOpener.focus(); });
  }

  // Menú móvil.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { closeNav(); toggle.focus(); }
  });

  // Copiar enlace de un apartado.
  var toast = document.getElementById("toast");
  var toastTimer;
  function say(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta); return ok;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    var url = location.href.split("#")[0] + "#" + b.dataset.copy;
    var done = function () { say("Enlace copiado: #" + b.dataset.copy); };
    var fail = function () {
      if (fallbackCopy(url)) return done();
      try { history.replaceState(null, "", "#" + b.dataset.copy); } catch (err) { /* sin historial */ }
      say("Copia la dirección del navegador: ya apunta a #" + b.dataset.copy);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fail);
    else fail();
  });

  // Si se abre con un #ancla, desplazar tras generar el contenido.
  // Se repite al cargar fuentes e imágenes porque pueden mover la posición.
  function goToHash() {
    var id = location.hash.slice(1);
    var target = id && document.getElementById(decodeURIComponent(id));
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
  }
  if (location.hash) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    goToHash();
    window.addEventListener("load", goToHash);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(goToHash);
  }
})();
