/* Catálogo con carrito (proyecto demo). Productos y precios de ejemplo. */
(function () {
  "use strict";
  var PRODUCTS = [
    { id: "t1", cat: "Tazas", e: "☕", bg: "#fde68a", name: "Taza «Buenos días»", desc: "Cerámica pintada a mano, 350 ml.", price: 35 },
    { id: "t2", cat: "Tazas", e: "🫖", bg: "#fbcfe8", name: "Set de 2 tazas", desc: "Para compartir el café en pareja.", price: 60 },
    { id: "v1", cat: "Velas", e: "🕯️", bg: "#ddd6fe", name: "Vela de lavanda", desc: "Cera de soya, 30 horas de aroma.", price: 28 },
    { id: "v2", cat: "Velas", e: "🌸", bg: "#fecdd3", name: "Vela de rosas", desc: "En frasco de vidrio reutilizable.", price: 32 },
    { id: "b1", cat: "Bolsos", e: "👜", bg: "#bbf7d0", name: "Tote bag bordado", desc: "Algodón grueso con bordado andino.", price: 45 },
    { id: "b2", cat: "Bolsos", e: "👝", bg: "#bae6fd", name: "Cartuchera tejida", desc: "Tejido a crochet, con cierre.", price: 25 },
    { id: "r1", cat: "Regalos", e: "🎁", bg: "#fed7aa", name: "Box sorpresa", desc: "Taza, vela y tarjeta personalizada.", price: 89 },
    { id: "r2", cat: "Regalos", e: "💌", bg: "#e9d5ff", name: "Tarjeta personalizada", desc: "Con el mensaje que tú elijas.", price: 10 }
  ];
  var cart = {};
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  var current = "Todo";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function money(n) { return "S/ " + n; }

  var cats = ["Todo"].concat(PRODUCTS.map(function (p) { return p.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var filters = document.getElementById("filters");
  function renderFilters() {
    filters.innerHTML = cats.map(function (c) {
      return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === current) + '">' + esc(c) + "</button>";
    }).join("");
  }
  var grid = document.getElementById("grid");
  function renderGrid() {
    grid.innerHTML = PRODUCTS.filter(function (p) { return current === "Todo" || p.cat === current; }).map(function (p) {
      return '<li class="card"><div class="pic" style="background:' + p.bg + '" aria-hidden="true">' + p.e + "</div>" +
        '<div class="info"><h3>' + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
        '<div class="row"><span class="price">' + money(p.price) + '</span><button type="button" class="add" data-add="' + p.id + '">Agregar<span class="sr-only"> ' + esc(p.name) + "</span></button></div></div></li>";
    }).join("");
  }

  var toast = document.getElementById("toast"), tt;
  function say(m) { toast.textContent = m; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("show"); }, 1800); }

  var lines = document.getElementById("lines");
  var wa = document.getElementById("wa");
  function renderCart() {
    var ids = Object.keys(cart).filter(function (k) { return cart[k] > 0; });
    var count = 0, total = 0;
    lines.innerHTML = ids.map(function (k) {
      var p = byId[k]; count += cart[k]; total += cart[k] * p.price;
      return '<li class="line"><span class="e" aria-hidden="true">' + p.e + "</span><div><b>" + esc(p.name) + "</b><small>" + money(p.price) + " c/u</small></div>" +
        '<div class="stepper"><button type="button" data-dec="' + k + '" aria-label="Quitar uno de ' + esc(p.name) + '">−</button><span>' + cart[k] + '</span><button type="button" data-inc="' + k + '" aria-label="Agregar otro ' + esc(p.name) + '">+</button></div></li>';
    }).join("");
    document.getElementById("badge").textContent = count;
    document.getElementById("total").textContent = money(total);
    document.getElementById("cart-empty").hidden = count > 0;
    document.getElementById("cart-foot").hidden = count === 0;
    var nombre = document.getElementById("nombre").value.trim();
    var distrito = document.getElementById("distrito").value.trim();
    var msg = "Hola Kuyay Regalos" + (nombre ? ", soy " + nombre : "") + ". Quiero pedir:\n" +
      ids.map(function (k) { return "• " + cart[k] + " × " + byId[k].name + " (" + money(cart[k] * byId[k].price) + ")"; }).join("\n") +
      "\nTotal: " + money(total) + (distrito ? "\nEntrega en: " + distrito : "");
    // Demo: sin número fijo. En la versión real va el número de la tienda.
    wa.href = "https://wa.me/?text=" + encodeURIComponent(msg);
    wa.setAttribute("aria-disabled", String(count === 0));
  }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-cat]"))) { current = t.getAttribute("data-cat"); renderFilters(); renderGrid(); return; }
    if ((t = e.target.closest("[data-add]"))) { var id = t.getAttribute("data-add"); cart[id] = (cart[id] || 0) + 1; renderCart(); say("Agregado: " + byId[id].name); return; }
    if ((t = e.target.closest("[data-inc]"))) { cart[t.getAttribute("data-inc")]++; renderCart(); return; }
    if ((t = e.target.closest("[data-dec]"))) { var k = t.getAttribute("data-dec"); cart[k] = Math.max(0, cart[k] - 1); renderCart(); return; }
  });
  document.getElementById("nombre").addEventListener("input", renderCart);
  document.getElementById("distrito").addEventListener("input", renderCart);

  var dlg = document.getElementById("cart");
  document.getElementById("cart-open").addEventListener("click", function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  renderFilters(); renderGrid(); renderCart();
})();
