/* =========================================================
   TM AC & Heating — "LOOK" edition JS
   nav · header scroll · cursor glow · reveal · map · form->text message
   ========================================================= */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* mobile nav */
  var toggle = document.querySelector(".lk-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
    };
    toggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (e.target.closest(".lk-header")) return;
      setNav(false);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && nav.classList.contains("open")) setNav(false);
    });
  }

  /* header scroll state */
  var header = document.querySelector(".lk-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* cursor glow (desktop, motion-friendly) */
  var glow = document.querySelector(".cursor-glow");
  if (glow && !reduce && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", function (e) {
      glow.style.opacity = "1";
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%)";
    });
    document.addEventListener("mouseleave", function () { glow.style.opacity = "0"; });
  }

  /* scroll reveal */
  var els = document.querySelectorAll(".reveal");
  if (els.length && "IntersectionObserver" in window && !reduce) {
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; });
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("revealed"); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("revealed"); });
  }

  /* interactive map */
  var chipBox = document.getElementById("area-chips");
  var map = document.getElementById("area-map");
  if (chipBox && map) {
    chipBox.addEventListener("click", function (e) {
      var chip = e.target.closest(".lk-chip");
      if (!chip) return;
      var q = encodeURIComponent(chip.getAttribute("data-q") || "Fort Mohave, AZ");
      var z = chip.getAttribute("data-zoom") || "11";
      map.src = "https://www.google.com/maps?q=" + q + "&z=" + z + "&output=embed";
      chipBox.querySelectorAll(".lk-chip").forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
      chip.classList.add("is-active"); chip.setAttribute("aria-pressed", "true");
    });
  }

  /* contact form -> text message */
  /* Build an SMS link that works on both iOS and Android */
  function smsLink(number, body) {
    var isIOS = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && "ontouchend" in document;
    return "sms:" + number + (isIOS ? "&" : "?") + "body=" + encodeURIComponent(body);
  }

  var form = document.getElementById("contact-form");
  if (!form) return;
  var success = document.getElementById("form-success");
  function inv(f, bad) { var w = f.closest(".lk-field"); if (w) w.classList.toggle("invalid", bad); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements["name"], phone = form.elements["phone"], email = form.elements["email"], message = form.elements["message"];
    var ok = true;
    [name, phone, message].forEach(function (f) { var empty = !f.value.trim(); inv(f, empty); if (empty) ok = false; });
    if (email.value.trim()) { var good = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()); inv(email, !good); if (!good) ok = false; } else { inv(email, false); }
    if (!ok) { var first = form.querySelector(".lk-field.invalid input, .lk-field.invalid textarea"); if (first) first.focus(); return; }

    var lines = ["Hi TM AC & Heating Solutions, I'd like to request a free quote.", "", "Name: " + name.value.trim(), "Phone: " + phone.value.trim()];
    if (email.value.trim()) lines.push("Email: " + email.value.trim());
    lines.push("", "Message: " + message.value.trim());
    if (success) success.classList.add("show");
    window.location.href = smsLink("+19287681300", lines.join("\n"));
    form.reset();
  });
})();
