(function () {
  var t = document.getElementById("mob-toggle"), d = document.getElementById("mob-drawer"),
      o = document.getElementById("mob-overlay"), c = document.getElementById("drawer-close");
  function setOpen(on) {
    if (!t || !d) return;
    d.classList.toggle("open", on);
    if (o) o.classList.toggle("visible", on);
    d.setAttribute("aria-hidden", on ? "false" : "true");
    t.setAttribute("aria-expanded", on ? "true" : "false");
    t.setAttribute("aria-label", on ? "Close navigation menu" : "Open navigation menu");
    document.documentElement.style.overflow = on ? "hidden" : "";
    if (on && c) c.focus();
  }
  if (t) t.addEventListener("click", function () { setOpen(!d.classList.contains("open")); });
  if (c) c.addEventListener("click", function () { setOpen(false); if (t) t.focus(); });
  if (o) o.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && d && d.classList.contains("open")) { setOpen(false); if (t) t.focus(); }
  });
  if (window.matchMedia) {
    var mq = window.matchMedia("(min-width: 769px)");
    var h = function (e) { if (e.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", h); else if (mq.addListener) mq.addListener(h);
  }
  var qs = document.querySelectorAll(".faq-q");
  Array.prototype.forEach.call(qs, function (b) {
    b.addEventListener("click", function () {
      var item = b.parentNode, open = item.classList.contains("open");
      item.classList.toggle("open", !open);
      b.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });
})();
