/* Catálogo: los datos salen de datos.js (lista maestra: animaciones-batallas/promo/cat/lista.py). */
(function () {
  "use strict";
  var I = window.CATALOGO, WA = "https://wa.me/51926238603?text=", $ = function (i) { return document.getElementById(i); };
  var COLOR = { clasico: "linear-gradient(135deg,#d0101e 50%,#0f8a3a 50%)", dorado: "#ffb92e", galaxia: "linear-gradient(135deg,#ff2ec4,#3ce6ff)", rosa: "#ff8fc0", fuego: "linear-gradient(135deg,#ff3214,#ffb020)", hielo: "#6fd6ff", toxico: "#7dff2e", oro: "linear-gradient(135deg,#1c1408,#ffc83c)" };
  /* Temporada (hora de Perú): hasta el 25 dic Navidad va primero; del 26 dic al 6 ene, Año Nuevo; después, el orden normal. ?fecha=2026-12-27 sirve para probar. */
  var m = /[?&]fecha=(\d{4}-\d\d-\d\d)/.exec(location.search), hoy = m ? m[1] : new Date(Date.now() - 5 * 36e5).toISOString().slice(0, 10), md = hoy.slice(5);
  var TEMP = md >= "11-15" && md <= "12-25" ? ["Navidad", "Año Nuevo"] : md >= "12-26" || md <= "01-06" ? ["Año Nuevo"] : [];
  var FIESTA = ["Navidad", "Año Nuevo"], peso = function (c) { var k = TEMP.indexOf(c); return k >= 0 ? k : FIESTA.indexOf(c) >= 0 ? 99 : 50; };
  I = I.map(function (i, n) { return [peso(i.cat), n, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
  var ICONO = { "Navidad": "🎄 ", "Año Nuevo": "🎆 " };
  var cat = "", est = "", sel = [];
  try { sel = JSON.parse(sessionStorage.getItem("pedido") || "[]").filter(function (c) { return I.some(function (i) { return i.codigo === c; }); }); } catch (e) { sel = []; }
  function unico(k) { return I.map(function (i) { return i[k]; }).filter(function (v, n, a) { return a.indexOf(v) === n; }); }
  function chips(el, vals, todos, alTocar, punto) {
    [""].concat(vals).forEach(function (v) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (!punto && TEMP.indexOf(v) >= 0 ? " fiesta" : ""); b.setAttribute("aria-pressed", String(v === ""));
      if (v && punto) { var p = document.createElement("i"); p.style.setProperty("--p", punto(v)); b.append(p); }
      b.append((ICONO[v] || "") + (v || todos));
      b.onclick = function () { el.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); }); alTocar(v); filtrar(); };
      el.append(b);
    });
  }
  function video(v) { return v.closest(".card").querySelector("video"); }
  function parar(menos) { document.querySelectorAll(".card video").forEach(function (v) { if (v !== menos) { v.pause(); v.closest(".card").classList.remove("sonando"); } }); }
  $("grid").innerHTML = I.map(function (i) {
    var n = i.codigo + " " + i.titulo;
    return '<li class="card" data-c="' + i.codigo + '"><div class="vid"><img src="muestras/' + i.codigo + '.webp" alt="' + n + ", estilo " + i.estilo + '" width="540" height="960" loading="lazy"><button type="button" class="play" aria-label="Reproducir ' + n + '"><span></span></button></div>' +
      '<div class="txt"><span class="cod">' + i.codigo + "</span><h3>" + i.titulo + "</h3><p>" + i.estilo + (i.nota ? " · " + i.nota : "") + "</p>" +
      (i.nombre ? '<p class="tag n">✏️ Va con tu nombre</p>' : '<p class="tag">⚡ Lista para usar</p>') + '<button type="button" class="elige"></button></div></li>';
  }).join("");
  $("grid").addEventListener("click", function (e) {
    var card = e.target.closest(".card"); if (!card) return; var c = card.dataset.c;
    if (e.target.closest(".elige")) { var k = sel.indexOf(c); if (k < 0) sel.push(c); else sel.splice(k, 1); pintar(); return; }
    if (!e.target.closest(".play")) return;
    var v = video(card.firstChild);
    if (!v) {
      v = document.createElement("video"); v.src = "muestras/" + c + ".mp4"; v.poster = "muestras/" + c + ".webp"; v.playsInline = true; v.preload = "auto"; v.setAttribute("aria-hidden", "true"); v.disablePictureInPicture = true;
      v.onended = function () { card.classList.remove("sonando"); }; card.querySelector("img").after(v);
    }
    if (v.paused) { parar(v); card.classList.add("sonando"); var p = v.play(); if (p) p.catch(function () { card.classList.remove("sonando"); }); } else { v.pause(); card.classList.remove("sonando"); }
  });
  $("grid").addEventListener("contextmenu", function (e) { if (e.target.closest(".vid")) e.preventDefault(); });
  function filtrar() {
    var n = 0; parar();
    I.forEach(function (i, k) { var ok = (!cat || i.cat === cat) && (!est || i.estilo === est); $("grid").children[k].hidden = !ok; if (ok) n++; });
    $("cuenta").textContent = n ? n + (n === 1 ? " animación" : " animaciones") : "Todavía no hay esta combinación. Pídemela como diseño personalizado.";
  }
  function pintar() {
    try { sessionStorage.setItem("pedido", JSON.stringify(sel)); } catch (e) { /* sin almacenamiento */ }
    document.querySelectorAll(".card").forEach(function (c) { var s = sel.indexOf(c.dataset.c) >= 0, b = c.querySelector(".elige"); c.classList.toggle("si", s); b.textContent = s ? "✓ Elegida" : "La quiero"; b.setAttribute("aria-pressed", String(s)); });
    $("pedido").hidden = !sel.length; $("ptotal").textContent = sel.length + (sel.length === 1 ? " animación" : " animaciones"); $("pcod").textContent = sel.join(", ");
    var items = sel.map(function (c) { return I.find(function (i) { return i.codigo === c; }); });
    $("pedir").href = WA + encodeURIComponent("Hola Erick, quiero estas animaciones de tu catálogo:\n" + items.map(function (i) { return "• " + i.codigo + " · " + i.titulo + " (" + i.estilo + ")"; }).join("\n") + (items.some(function (i) { return i.nombre; }) ? "\n\nNombre que debe aparecer: " : ""));
  }
  if (TEMP.length) {
    var nav = TEMP[0] === "Navidad"; $("temporada").hidden = false; $("temporada").className = "wrap temporada" + (nav ? "" : " anio");
    $("tt").textContent = nav ? "🎄 Navidad y Año Nuevo ya llegaron a tu live" : "🎆 Recibe el 2027 en tu live"; $("tp").textContent = nav ? "Saluda, agradece regalos y haz la cuenta regresiva con tu gente." : "Cuenta regresiva, fuegos artificiales y «Feliz Año Nuevo» a toda la pantalla.";
    TEMP.forEach(function (c) { var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = "Ver " + c; b.onclick = function () { Array.from($("cats").children).find(function (x) { return x.textContent.indexOf(c) >= 0; }).click(); $("cats").closest(".filtros").scrollIntoView(); }; $("tb").append(b); });
  }
  $("vaciar").onclick = function () { sel = []; pintar(); };
  $("custom").href = WA + encodeURIComponent("Hola Erick, quiero un diseño personalizado para mi live. Mi idea es: ");
  chips($("cats"), unico("cat"), "Todas", function (v) { cat = v; });
  chips($("estilos"), unico("estilo"), "Todos los estilos", function (v) { est = v; }, function (v) { return COLOR[I.find(function (i) { return i.estilo === v; }).clave]; });
  filtrar(); pintar();
})();
