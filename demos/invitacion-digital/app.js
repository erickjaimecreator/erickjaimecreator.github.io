/* Invitación digital (proyecto demo). Evento y nombres de ejemplo. */
(function () {
  "use strict";
  // Fecha del evento en hora de Lima (UTC−5).
  var EVENT = new Date("2027-03-20T17:00:00-05:00");

  var els = { d: document.getElementById("d"), h: document.getElementById("h"), m: document.getElementById("m"), s: document.getElementById("s") };
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var diff = Math.max(0, EVENT - new Date());
    var s = Math.floor(diff / 1000);
    els.d.textContent = Math.floor(s / 86400);
    els.h.textContent = pad(Math.floor(s % 86400 / 3600));
    els.m.textContent = pad(Math.floor(s % 3600 / 60));
    els.s.textContent = pad(s % 60);
    if (diff === 0) { document.getElementById("count").innerHTML = '<p style="grid-column:1/-1;margin:0">¡Hoy es el gran día!</p>'; clearInterval(timer); }
  }
  var timer = setInterval(tick, 1000);
  tick();

  var form = document.getElementById("form");
  var guestsWrap = document.getElementById("guests-wrap");
  form.addEventListener("change", function () {
    guestsWrap.hidden = form.go.value === "no";
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var err = document.getElementById("error");
    if (!name) { err.hidden = false; document.getElementById("name").focus(); return; }
    err.hidden = true;
    var yes = form.go.value === "si";
    var guests = document.getElementById("guests").value;
    var note = document.getElementById("note").value.trim();
    var msg = "Hola Lucía y Mateo, soy " + name + ". " +
      (yes ? "¡Confirmo mi asistencia a su boda! Seremos " + guests + (guests === "1" ? " persona." : " personas.") : "Lamentablemente no podré asistir a su boda.") +
      (note ? "\nMensaje: " + note : "");
    // Demo: sin número fijo. En la versión real va el número de los novios.
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
    form.hidden = true;
    document.getElementById("thanks-name").textContent = name.split(" ")[0];
    var t = document.getElementById("thanks");
    t.hidden = false; t.focus();
  });
})();
