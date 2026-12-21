// Tema inicial conforme o sistema; o switch sol/lua assume a partir daí.
  document.documentElement.dataset.theme =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
(function () {
  "use strict";
  var switches = Array.prototype.slice.call(document.querySelectorAll('[role="switch"]'));
  var hero = document.getElementById("hero");
  var heroSwitch = document.getElementById("sw-hero");
  var heroStatus = document.getElementById("hero-status-text");
  var themeSwitch = document.getElementById("sw-theme");
  var themeNote = document.getElementById("theme-note");
  var counter = document.getElementById("counter");
  var counterMsg = document.getElementById("counter-msg");
  var progressBar = document.getElementById("progress-bar");

  function isOn(sw) { return sw.getAttribute("aria-checked") === "true"; }

  function syncCard(sw) {
    var card = sw.closest(".card");
    if (!card) return;
    var on = isOn(sw);
    card.classList.toggle("is-on", on);
    var pill = card.querySelector(".pill");
    if (pill) pill.textContent = on ? "Ligado" : "Desligado";
  }

  function syncTheme() {
    var dark = isOn(themeSwitch);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeNote.textContent = dark ? "tema escuro" : "tema claro";
  }

  function syncHero() {
    var on = isOn(heroSwitch);
    hero.classList.toggle("is-off", !on);
    heroStatus.textContent = on ? "Switch principal ligado" : "Switch principal desligado";
  }

  function syncCounter() {
    var total = switches.length;
    var on = switches.filter(isOn).length;
    counter.textContent = on + " de " + total + " ligados";
    progressBar.style.width = (total ? (on / total) * 100 : 0) + "%";
    if (on === 0) counterMsg.textContent = "Tudo desligado por aqui. Que tal ligar algum?";
    else if (on === total) counterMsg.textContent = "Todos ligados! A vitrine inteira acesa.";
    else if (on >= total - 2) counterMsg.textContent = "Quase lá — faltam só " + (total - on) + ".";
    else counterMsg.textContent = "Toque em qualquer switch para testar.";
  }

  function setSwitch(sw, on) {
    sw.setAttribute("aria-checked", on ? "true" : "false");
    syncCard(sw);
    if (sw === themeSwitch) syncTheme();
    if (sw === heroSwitch) syncHero();
  }

  switches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      setSwitch(sw, !isOn(sw));
      syncCounter();
    });
  });

  document.getElementById("btn-all-on").addEventListener("click", function () {
    switches.forEach(function (sw) { setSwitch(sw, true); });
    syncCounter();
  });
  document.getElementById("btn-all-off").addEventListener("click", function () {
    switches.forEach(function (sw) { setSwitch(sw, false); });
    syncCounter();
  });

  // Estado inicial: o Sol & Lua acompanha o tema do sistema.
  var systemDark = document.documentElement.dataset.theme === "dark";
  themeSwitch.setAttribute("aria-checked", systemDark ? "true" : "false");
  switches.forEach(syncCard);
  syncTheme();
  syncHero();
  syncCounter();
})();
