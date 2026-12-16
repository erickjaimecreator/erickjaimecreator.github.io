/* Carta digital (proyecto demo). Datos y precios de ejemplo. */
(function () {
  "use strict";
  var MENU = [
    { cat: "Entradas", items: [
      { id: "cev", e: "🐟", name: "Ceviche clásico", desc: "Pescado del día, limón, ají limo y camote.", price: 32 },
      { id: "cau", e: "🥔", name: "Causa limeña", desc: "Papa amarilla, pollo, palta y mayonesa casera.", price: 18 },
      { id: "ant", e: "🍢", name: "Anticuchos", desc: "Corazón a la parrilla con papa y choclo.", price: 22 }
    ]},
    { cat: "Fondos", items: [
      { id: "lom", e: "🥩", name: "Lomo saltado", desc: "Lomo fino, tomate, cebolla, papas fritas y arroz.", price: 38 },
      { id: "aji", e: "🍛", name: "Ají de gallina", desc: "Crema de ají amarillo, arroz y huevo.", price: 26 },
      { id: "arr", e: "🍚", name: "Arroz con pollo", desc: "Arroz verde al culantro con salsa criolla.", price: 25 },
      { id: "tac", e: "🍳", name: "Tacu tacu con bistec", desc: "Frejoles y arroz dorados, bistec y plátano.", price: 34 }
    ]},
    { cat: "Bebidas", items: [
      { id: "chi", e: "🍇", name: "Chicha morada (jarra)", desc: "Maíz morado, piña y canela.", price: 15 },
      { id: "lim", e: "🍋", name: "Limonada frozen", desc: "Limón, hielo y hierba buena.", price: 12 },
      { id: "inc", e: "🥤", name: "Gaseosa personal", desc: "Bebida helada de 500 ml.", price: 6 }
    ]},
    { cat: "Postres", items: [
      { id: "sus", e: "🍮", name: "Suspiro limeño", desc: "Manjar blanco y merengue al oporto.", price: 14 },
      { id: "maz", e: "🍠", name: "Mazamorra morada", desc: "Con arroz con leche, el clásico combinado.", price: 12 }
    ]}
  ];

  var qty = {};
  var byId = {};
  MENU.forEach(function (c) { c.items.forEach(function (it) { byId[it.id] = it; }); });

  function slug(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-"); }
  function plain(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function money(n) { return "S/ " + n.toFixed(2).replace(".00", ""); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var menuEl = document.getElementById("menu");
  var catsEl = document.getElementById("cats");
  var emptyEl = document.getElementById("empty");

  catsEl.innerHTML = MENU.map(function (c) { return '<a href="#cat-' + slug(c.cat) + '">' + esc(c.cat) + "</a>"; }).join("");

  function render(filter) {
    var f = plain(filter || "").trim();
    var html = "", shown = 0;
    MENU.forEach(function (c) {
      var list = c.items.filter(function (it) { return !f || plain(it.name + " " + it.desc).indexOf(f) !== -1; });
      if (!list.length) return;
      shown += list.length;
      html += '<section class="cat" id="cat-' + slug(c.cat) + '"><h2>' + esc(c.cat) + '</h2><ul class="items">' +
        list.map(function (it) {
          var n = qty[it.id] || 0;
          return '<li class="item"><span class="emoji" aria-hidden="true">' + it.e + "</span>" +
            "<div><h3>" + esc(it.name) + "</h3><p>" + esc(it.desc) + '</p><span class="price">' + money(it.price) + "</span></div>" +
            '<div class="qty">' +
              (n ? '<button type="button" class="minus" data-minus="' + it.id + '" aria-label="Quitar uno de ' + esc(it.name) + '">−</button><output aria-label="Cantidad">' + n + "</output>" : "") +
              '<button type="button" data-plus="' + it.id + '" aria-label="Agregar ' + esc(it.name) + '">+</button>' +
            "</div></li>";
        }).join("") + "</ul></section>";
    });
    menuEl.innerHTML = html;
    emptyEl.hidden = shown > 0;
  }

  var orderEl = document.getElementById("order");
  var btn = document.getElementById("order-btn");
  var mesa = document.getElementById("mesa");
  function updateOrder() {
    var ids = Object.keys(qty).filter(function (k) { return qty[k] > 0; });
    var count = 0, total = 0;
    var lines = ids.map(function (k) { count += qty[k]; total += qty[k] * byId[k].price; return "• " + qty[k] + " × " + byId[k].name; });
    orderEl.hidden = count === 0;
    document.getElementById("order-count").textContent = count + (count === 1 ? " plato" : " platos");
    document.getElementById("order-total").textContent = money(total);
    var msg = "Hola, quiero hacer este pedido en Fogón Limeño" + (mesa.value ? " (mesa " + mesa.value + ")" : "") + ":\n" + lines.join("\n") + "\nTotal: " + money(total);
    // Demo: sin número fijo, WhatsApp deja elegir el chat. En la versión real va el número del restaurante.
    btn.href = "https://wa.me/?text=" + encodeURIComponent(msg);
  }

  document.addEventListener("click", function (e) {
    var p = e.target.closest("[data-plus]"), m = e.target.closest("[data-minus]");
    if (!p && !m) return;
    var id = (p || m).getAttribute(p ? "data-plus" : "data-minus");
    qty[id] = Math.max(0, (qty[id] || 0) + (p ? 1 : -1));
    render(document.getElementById("q").value);
    updateOrder();
    var again = document.querySelector('[data-plus="' + id + '"]');
    if (again) again.focus();
  });
  document.getElementById("q").addEventListener("input", function (e) { render(e.target.value); });
  mesa.addEventListener("input", updateOrder);

  var modal = document.getElementById("qr-modal");
  document.getElementById("qr-open").addEventListener("click", function () {
    if (modal.showModal) modal.showModal(); else window.open("qr.svg", "_blank");
  });

  render("");
  updateOrder();
})();
