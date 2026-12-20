/* Catálogo de animaciones. Los datos salen de datos.js, que crea animaciones-batallas/promo/cat/catalogo_web.py (no editar a mano). */
(function () {
  "use strict";
  var D = window.CATALOGO, ITEMS = D.items, WA = "https://wa.me/51926238603?text=", $ = function (i) { return document.getElementById(i); };
  var URL_CAT = "https://erickjaimecreator.github.io/animaciones/";
  var COLOR = { galaxia: "linear-gradient(135deg,#ff2ec4,#6a2cff 55%,#3ce6ff)", rosa: "#ff8fc0", fuego: "linear-gradient(135deg,#ff3214,#ffb020)", hielo: "#6fd6ff", toxico: "#7dff2e", oro: "linear-gradient(135deg,#1c1408 35%,#ffc83c)", dorado: "#ffb92e", clasico: "linear-gradient(135deg,#e0142a 50%,#0f9a40 50%)", rojo: "#e8142c" };
  var FILTROS = [["Morado", ["galaxia"]], ["Rojo", ["clasico", "rojo"]], ["Dorado", ["dorado", "oro"]], ["Rosa", ["rosa"]], ["Hielo", ["hielo"]], ["Fuego", ["fuego"]], ["Verde", ["toxico"]]];

  /* Temporada (hora de Perú): hasta el 25 dic Navidad va primero; del 26 dic al 6 ene, Año Nuevo; después, el orden normal. ?fecha=2026-12-27 sirve para probar. */
  var m = /[?&]fecha=(\d{4}-\d\d-\d\d)/.exec(location.search), hoy = m ? m[1] : new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10), md = hoy.slice(5);
  var TEMP = md >= "11-15" && md <= "12-25" ? ["Navidad", "Año Nuevo"] : md >= "12-26" || md <= "01-06" ? ["Año Nuevo"] : [];
  var peso = function (c) { var k = TEMP.indexOf(c); return k >= 0 ? k : c === "Navidad" || c === "Año Nuevo" ? 99 : c === "Culturas" ? 40 : 50; };
  var ordena = function (l, f) { return l.map(function (x, n) { return [peso(f(x)), n, x]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }); };
  var SEC = ordena(D.secciones, function (s) { return s.cat; }), PACKS = ordena(D.packs, function (p) { return p.grupo; });

  /* Un diseño = una tarjeta con todos sus colores */
  var POR_COD = {}, DIS = {};
  ITEMS.forEach(function (i) { POR_COD[i.codigo] = i; (DIS[i.titulo] = DIS[i.titulo] || []).push(i); });
  PACKS.forEach(function (p) { POR_COD[p.codigo] = p; });
  var foto = function (c) { return "muestras/" + c + ".webp"; };
  var elem = function (h) { var t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
  var plano = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  /* ---------- Pedido ---------- */
  var sel = [];
  try { sel = JSON.parse(sessionStorage.getItem("pedido") || "[]").filter(function (c) { return POR_COD[c]; }); } catch (e) { sel = []; }
  function alternar(c) { var k = sel.indexOf(c); if (k < 0) sel.push(c); else sel.splice(k, 1); pintar(); }
  function linea(c) { var x = POR_COD[c]; return "• " + c + " · " + x.titulo + (x.items ? " [" + x.items.join(", ") + "]" : " (" + x.estilo + ")"); }
  function conNombre(c) { var x = POR_COD[c]; return x.items ? x.items.some(conNombre) : x.nombre; }
  function mensaje(l) { return WA + encodeURIComponent("Hola Erick, quiero esto de tu catálogo:\n" + l.map(linea).join("\n") + (l.some(conNombre) ? "\n\nNombre que debe aparecer: " : "")); }
  function boton(b, c) { var s = sel.indexOf(c) >= 0; b.dataset.elige = c; b.setAttribute("aria-pressed", String(s)); b.textContent = s ? "✓ Elegida" : b.dataset.txt || "La quiero"; }
  function pintar() {
    try { sessionStorage.setItem("pedido", JSON.stringify(sel)); } catch (e) { /* sin almacenamiento */ }
    document.querySelectorAll("[data-elige]").forEach(function (b) { boton(b, b.dataset.elige); });
    $("pedido").hidden = !sel.length; document.body.classList.toggle("con-pedido", !!sel.length);
    $("ptotal").textContent = sel.length + (sel.length === 1 ? " elegida" : " elegidas"); $("pcod").textContent = sel.join(", "); $("pedir").href = mensaje(sel);
  }

  /* ---------- Tarjetas ---------- */
  function puntos(l, act) {
    return l.length < 2 ? '<span class="color1"><i style="--p:' + COLOR[l[0].clave] + '"></i>' + l[0].estilo + "</span>" :
      l.map(function (i) { return '<button type="button" class="punto" data-v="' + i.codigo + '" aria-pressed="' + (i.codigo === act) + '" aria-label="Color ' + i.estilo + ", código " + i.codigo + '" title="' + i.estilo + '"><i style="--p:' + COLOR[i.clave] + '"></i></button>'; }).join("");
  }
  function tarjeta(titulo, cod, sello) {
    var l = DIS[titulo], i = POR_COD[cod || l[0].codigo], d = D.disenos[titulo];
    var c = elem('<article class="card"><button type="button" class="foto"><img width="540" height="960" loading="lazy"><span class="play"></span>' + (sello ? '<span class="sello">' + sello + "</span>" : "") + '</button><div class="txt"><div class="linea"><span class="cod"></span>' + (i.nombre ? '<span class="tag">✏️ Con tu nombre</span>' : "") + "</div><h3>" + titulo + '</h3><p class="desc">' + d.desc + '</p><div class="puntos" role="group" aria-label="Colores">' + puntos(l, i.codigo) + '</div><button type="button" class="elige"></button></div></article>');
    function pon(x) {
      i = x; var im = c.querySelector("img"); im.src = foto(x.codigo); im.alt = titulo + ", " + x.estilo; c.querySelector(".cod").textContent = x.codigo; c.querySelector(".foto").setAttribute("aria-label", "Ver video de " + titulo + ", código " + x.codigo);
      c.querySelectorAll(".punto").forEach(function (p) { p.setAttribute("aria-pressed", String(p.dataset.v === x.codigo)); }); boton(c.querySelector(".elige"), x.codigo);
    }
    c.addEventListener("click", function (e) { var p = e.target.closest(".punto"); if (p) return pon(POR_COD[p.dataset.v]); if (e.target.closest(".foto")) abrir(i.codigo); });
    pon(i); return c;
  }
  function pack(p) {
    var c = elem('<article class="pack" style="--p:' + COLOR[p.clave] + '"><button type="button" class="abanico" aria-label="Ver ' + p.titulo + '">' + p.items.slice(0, 4).map(function (x) { return '<img src="' + foto(x) + '" alt="" width="540" height="960" loading="lazy">'; }).join("") + '</button><div class="txt"><div class="linea"><span class="cod">' + p.codigo + '</span><span class="tag">' + p.items.length + " animaciones</span></div><h3>" + p.titulo + '</h3><ul class="lista">' + p.items.map(function (x) { return '<li><button type="button" data-ver="' + x + '"><b>' + x + "</b> " + POR_COD[x].titulo + "</button></li>"; }).join("") + '</ul><button type="button" class="elige" data-txt="Quiero este pack"></button></div></article>');
    boton(c.querySelector(".elige"), p.codigo); c.addEventListener("click", function (e) { var v = e.target.closest("[data-ver]"); if (v) abrir(v.dataset.ver); else if (e.target.closest(".abanico")) abrir(p.items[0], p); }); return c;
  }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-elige]"); if (b) alternar(b.dataset.elige); });
  document.addEventListener("contextmenu", function (e) { if (e.target.closest(".foto,.abanico,.visor,.muro")) e.preventDefault(); });

  /* ---------- Ficha con video ---------- */
  var dlg = $("ficha"), vid = $("fvideo"), lista = [], act = "";
  function abrir(cod, p) {
    var i = POR_COD[cod]; if (i.items) { p = i; i = POR_COD[i.items[0]]; } act = i.codigo;
    var l = DIS[i.titulo], d = D.disenos[i.titulo], sec = D.secciones.find(function (s) { return s.cat === i.cat; });
    lista = p ? p.items : l.map(function (x) { return x.codigo; });
    vid.poster = foto(i.codigo); vid.src = "muestras/" + i.codigo + ".mp4"; vid.setAttribute("aria-label", "Video de " + i.titulo);
    $("fsec").textContent = p ? p.codigo + " · " + p.titulo : sec.icono + " " + i.cat + (i.cultura ? " · " + i.cultura : ""); $("ftit").textContent = i.titulo; $("fcod").textContent = i.codigo; $("fdesc").textContent = d.desc + (i.nota ? " " + i.nota + "." : "");
    $("fcol").innerHTML = p ? p.items.map(function (x) { return '<button type="button" class="mini" data-v="' + x + '" aria-pressed="' + (x === i.codigo) + '" aria-label="' + POR_COD[x].titulo + '"><img src="' + foto(x) + '" alt="" width="54" height="96"></button>'; }).join("") : puntos(l, i.codigo);
    $("fcolt").textContent = p ? "En este pack" : l.length > 1 ? "Color: " + i.estilo : "Color";
    $("finc").innerHTML = ["Video sin fondo, en alta calidad (1080×1920, 60 fps)" , "Dura " + String(d.seg).replace(".", ",") + " segundos, con sonido", i.nombre ? "Lleva el nombre que me indiques" : "Lista para usar: no necesita nombre", "Video que te enseña a ponerla en TikTok LIVE Studio"].map(function (x) { return "<li>" + x + "</li>"; }).join("");
    if (i.cat === "Batalla" && i.codigo.indexOf("BO") === 0) $("finc").firstChild.textContent = "Video con su propio fondo, en alta calidad (1080×1920, 60 fps)";
    var pk = p ? [] : PACKS.filter(function (x) { return x.items.indexOf(i.codigo) >= 0; });
    $("fpk").innerHTML = pk.length ? "También viene en: " + pk.map(function (x) { return '<button type="button" data-pk="' + x.codigo + '">' + x.titulo + "</button>"; }).join(" ") : "";
    var b = $("felige"); b.dataset.txt = p ? "Quiero este pack" : "La quiero"; boton(b, p ? p.codigo : i.codigo); $("fwa").href = mensaje([p ? p.codigo : i.codigo]); dlg.dataset.pack = p ? p.codigo : "";
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; var r = vid.play(); if (r) r.catch(function () { /* el navegador pide tocar ▶ */ });
  }
  function enlace() { return URL_CAT + "?c=" + (dlg.dataset.pack || act); }
  dlg.addEventListener("click", function (e) {
    var v = e.target.closest("[data-v]"), k = e.target.closest("[data-pk]"); if (v) abrir(v.dataset.v, POR_COD[dlg.dataset.pack]); else if (k) abrir(k.dataset.pk); else if (e.target === dlg || e.target.closest("#fcerrar")) dlg.close();
  });
  dlg.addEventListener("close", function () { vid.pause(); vid.removeAttribute("src"); vid.load(); });
  $("fcomp").onclick = function () {
    var b = this, ok = function () { b.textContent = "✓ Enlace copiado"; setTimeout(function () { b.textContent = "Copiar enlace"; }, 1800); };
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) navigator.share({ title: $("ftit").textContent, url: enlace() }).catch(function () { /* cancelado */ }); else if (navigator.clipboard) navigator.clipboard.writeText(enlace()).then(ok, function () { prompt("Copia el enlace:", enlace()); }); else prompt("Copia el enlace:", enlace());
  };

  /* ---------- Secciones ---------- */
  function seccion(id, titulo, desc, hijos, clase) { var s = elem('<section class="sec wrap" id="' + id + '"><div class="cab"><h2>' + titulo + "</h2><p>" + desc + '</p></div><div class="' + clase + '"></div></section>'); hijos.forEach(function (h) { s.lastChild.append(h); }); return s; }
  var id = function (c) { return "s-" + plano(c).replace(/[^a-z0-9]+/g, "-"); }, casa = $("casa"), tit = function (c) { return SEC.find(function (s) { return s.cat === c; }).icono + " " + c; };
  if (TEMP.length) {
    var nav = TEMP[0] === "Navidad", tmp = []; for (var q = 0; q < 4; q++) TEMP.forEach(function (c) { tmp.push(tarjeta(D.temporada[c][q], null, c === "Navidad" ? "🎄 Navidad" : "🎆 Año Nuevo")); });
    $("temporada").hidden = false; $("temporada").classList.toggle("anio", !nav); $("tt").textContent = nav ? "Navidad y Año Nuevo ya llegaron a tu live" : "Recibe el 2027 en tu live"; $("tp").textContent = nav ? "Saluda, agradece regalos y haz la cuenta regresiva con tu gente." : "Cuenta regresiva, fuegos artificiales y «Feliz Año Nuevo» a toda la pantalla.";
    TEMP.forEach(function (c) { $("tb").append(elem('<a class="btn oro" href="#' + id(c) + '">Ver ' + c + "</a>")); });
    casa.append(seccion("destacadas", "🔥 Destacadas ahora", "Lo mejor de la temporada para tu live.", tmp, "fila"));
  }
  casa.append(seccion("llamativas", "✨ Las más llamativas", "Diseños que tu público no va a olvidar.", D.llamativas.map(function (t) { return tarjeta(t, null, D.nuevos.indexOf(t) >= 0 ? "Nuevo" : null); }), "fila"));
  var sp = seccion("packs", "📦 Packs", "Varias animaciones que combinan entre sí. También puedes pedirlas por separado.", [], "grupos");
  PACKS.map(function (p) { return p.grupo; }).filter(function (g, n, a) { return a.indexOf(g) === n; }).forEach(function (g) { var b = elem('<div class="grupo"><h3 class="sub">' + (g === "Por color" ? "🎨 Por color" : g === "Para tu live" ? "🎮 Para tu live" : tit(g)) + '</h3><div class="packs"></div></div>'); PACKS.forEach(function (p) { if (p.grupo === g) b.lastChild.append(pack(p)); }); sp.lastChild.append(b); });
  casa.append(sp);
  casa.append(elem('<div class="wrap sep"><h2>Todas las animaciones, por sección</h2><p>Cada una se vende individual.</p></div>'));
  SEC.forEach(function (s) { var t = Object.keys(DIS).filter(function (k) { return DIS[k][0].cat === s.cat; }); casa.append(seccion(id(s.cat), s.icono + " " + s.cat, s.desc, t.map(function (k) { return tarjeta(k, null, D.nuevos.indexOf(k) >= 0 ? "Nuevo" : null); }), "grid")); });

  /* Accesos con portada */
  [{ h: "packs", t: "Packs", i: "📦", f: TEMP[0] === "Navidad" ? "NV-11" : "AN-07" }].concat(SEC.map(function (s) { return { h: id(s.cat), t: s.cat, i: s.icono, f: ITEMS.find(function (x) { return x.cat === s.cat; }).codigo }; })).forEach(function (x) { $("accesos").append(elem('<a href="#' + x.h + '"><img src="' + foto(x.f) + '" alt="" width="540" height="960"><span>' + x.i + " " + x.t + "</span></a>")); });
  (TEMP.length ? TEMP[0] === "Navidad" ? ["NV-08", "AN-01", "NV-01", "BV-07", "NV-05", "AN-09"] : ["AN-01", "AN-09", "AN-07", "BV-07", "AN-12", "MV-01"] : ["BV-07", "MV-01", "QU-01", "BV-04", "LL-01", "BV-13"]).forEach(function (c) { $("muro").append(elem('<img src="' + foto(c) + '" alt="" width="540" height="960">')); });

  /* ---------- Buscador y colores ---------- */
  var color = -1;
  function buscar() {
    var t = plano($("q").value).trim(), cod = t.replace(/[^a-z0-9]/g, "").toUpperCase().replace(/^([A-Z]{2})(\d)$/, "$10$2"), hay = t || color >= 0, r = $("rgrid"); $("casa").hidden = !!hay; $("res").hidden = !hay; $("accesos").hidden = !!hay; $("limpiar").hidden = !hay; if (!hay) return;
    var esCod = /^[A-Z]{2}\d{0,2}$/.test(cod) && Object.keys(POR_COD).some(function (c) { return c.replace("-", "").indexOf(cod) === 0; });
    var cas = function (c, texto) { return esCod ? c.replace("-", "").indexOf(cod) === 0 : t.split(/\s+/).every(function (w) { return plano(texto).indexOf(w) >= 0; }); };
    var ks = color >= 0 ? FILTROS[color][1] : null, its = ordena(ITEMS, function (i) { return i.cat; }).filter(function (i) { return (!ks || ks.indexOf(i.clave) >= 0) && (!t || cas(i.codigo, i.titulo + " " + i.cat + " " + (i.cultura || "") + " " + i.estilo + " " + D.disenos[i.titulo].desc)); }), pks = PACKS.filter(function (p) { return (!ks || ks.indexOf(p.clave) >= 0) && (!t || cas(p.codigo, p.titulo)); });
    r.textContent = ""; its.forEach(function (i) { r.append(tarjeta(i.titulo, i.codigo)); }); $("rpacks").textContent = ""; pks.forEach(function (p) { $("rpacks").append(pack(p)); });
    var n = its.length, np = pks.length; $("cuenta").textContent = n || np ? [n ? n + (n === 1 ? " animación" : " animaciones") : "", np ? np + (np === 1 ? " pack" : " packs") : ""].filter(Boolean).join(" y ") : "No encontré nada con «" + $("q").value.trim() + "». Revisa el código o pídemela como diseño personalizado.";
  }
  FILTROS.forEach(function (f, n) { var b = elem('<button type="button" class="chip" aria-pressed="false"><i style="--p:' + COLOR[f[1][0]] + '"></i>' + f[0] + "</button>"); b.onclick = function () { color = color === n ? -1 : n; Array.from($("colores").children).forEach(function (x, k) { x.setAttribute("aria-pressed", String(k === color)); }); buscar(); subir(); }; $("colores").append(b); });
  function subir() { var h = document.querySelector(".hero"), y = h.offsetTop + h.offsetHeight; if (window.scrollY > y) window.scrollTo(0, y); }
  function limpiar() { color = -1; $("q").value = ""; Array.from($("colores").children).forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); buscar(); }
  $("q").addEventListener("input", function () { buscar(); subir(); });
  $("buscador").addEventListener("submit", function (e) { e.preventDefault(); var c = plano($("q").value).replace(/[^a-z0-9]/g, "").toUpperCase().replace(/^([A-Z]{2})(\d)$/, "$10$2").replace(/^([A-Z]{2})(\d\d)$/, "$1-$2"); if (POR_COD[c]) abrir(c); $("q").blur(); });
  $("limpiar").onclick = limpiar;
  document.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#s-"],a[href="#packs"],a[href="#destacadas"]'); if (a && $("casa").hidden) limpiar(); });

  $("vaciar").onclick = function () { sel = []; pintar(); };
  $("custom").href = WA + encodeURIComponent("Hola Erick, quiero un diseño personalizado para mi live. Mi idea es: ");
  $("total").textContent = ITEMS.length + " animaciones · " + PACKS.length + " packs";
  pintar();
  var pc = /[?&]c=([A-Za-z]{2}-?\d\d)/.exec(location.search); if (pc) { var k = pc[1].toUpperCase().replace(/^([A-Z]{2})(\d)/, "$1-$2"); if (POR_COD[k]) abrir(k); }
})();
