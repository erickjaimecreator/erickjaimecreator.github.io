/* Catálogo: los datos salen de datos.js (lista maestra: animaciones-batallas/promo/cat/lista.py). */
(function () {
  "use strict";
  var I = window.CATALOGO, WA = "https://wa.me/51926238603?text=", $ = function (i) { return document.getElementById(i); };
  var COLOR = { galaxia: "linear-gradient(135deg,#ff2ec4,#3ce6ff)", rosa: "#ff8fc0", fuego: "linear-gradient(135deg,#ff3214,#ffb020)", hielo: "#6fd6ff", toxico: "#7dff2e", oro: "linear-gradient(135deg,#1c1408,#ffc83c)" };
  var cat = "", est = "", sel = [];
  try { sel = JSON.parse(sessionStorage.getItem("pedido") || "[]").filter(function (c) { return I.some(function (i) { return i.codigo === c; }); }); } catch (e) { sel = []; }
  function unico(k) { return I.map(function (i) { return i[k]; }).filter(function (v, n, a) { return a.indexOf(v) === n; }); }
  function chips(el, vals, todos, alTocar, punto) {
    [""].concat(vals).forEach(function (v) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.setAttribute("aria-pressed", String(v === ""));
      if (v && punto) { var p = document.createElement("i"); p.style.setProperty("--p", punto(v)); b.append(p); }
      b.append(v || todos);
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
  $("vaciar").onclick = function () { sel = []; pintar(); };
  $("custom").href = WA + encodeURIComponent("Hola Erick, quiero un diseño personalizado para mi live. Mi idea es: ");
  chips($("cats"), unico("cat"), "Todas", function (v) { cat = v; });
  chips($("estilos"), unico("estilo"), "Todos los estilos", function (v) { est = v; }, function (v) { return COLOR[I.find(function (i) { return i.estilo === v; }).clave]; });
  filtrar(); pintar();
})();
