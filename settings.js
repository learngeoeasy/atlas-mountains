(function () {
  var s = document.getElementById("settings"), bd = document.getElementById("settingsBackdrop"),
      openBtn = document.getElementById("settingsBtn");
  function set(open) {
    s.hidden = bd.hidden = !open;
    document.body.classList.toggle("sheet-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) document.getElementById("settingsClose").focus(); else openBtn.focus();
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 50);
  }
  openBtn.addEventListener("click", function () { set(s.hidden); });
  document.getElementById("settingsClose").addEventListener("click", function () { set(false); });
  bd.addEventListener("click", function () { set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !s.hidden) { e.stopImmediatePropagation(); set(false); } }, true);
})();
