/* =========================================================
   TM AC & Heating Solutions — site JS (vanilla, no deps)
   1) Mobile hamburger menu
   2) Contact form -> builds a WhatsApp message (no backend)
   3) Interactive service-area map (city chips switch the map)
   4) Scroll-reveal animations + sticky-header shadow
   ========================================================= */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "19287681300"; // +1 928-768-1300, digits only for wa.me

  /* ---------- 1) Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- 2) Sticky-header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 3) Scroll-reveal animations ---------- */
  var revealEls = document.querySelectorAll(
    ".section-head, .s-card, .why-item, .t-card, .svc-block, .area-info, .map-frame, .info-block, .contact-form, .stat, .brand-box, .side-card, .prose"
  );
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      // small stagger for items in the same row
      el.style.transitionDelay = (i % 4) * 70 + "ms";
    });
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4) Interactive service-area map ---------- */
  var chipBox = document.getElementById("area-chips");
  var mapFrame = document.getElementById("area-map");
  if (chipBox && mapFrame) {
    chipBox.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var q = encodeURIComponent(chip.getAttribute("data-q") || "Fort Mohave, AZ");
      var z = chip.getAttribute("data-zoom") || "11";
      mapFrame.src = "https://www.google.com/maps?q=" + q + "&z=" + z + "&output=embed";

      chipBox.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
    });
  }

  /* ---------- 5) Contact form -> WhatsApp ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var success = document.getElementById("form-success");

  function setInvalid(field, invalid) {
    var wrap = field.closest(".field");
    if (wrap) wrap.classList.toggle("invalid", invalid);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.elements["name"];
    var phone = form.elements["phone"];
    var email = form.elements["email"];
    var message = form.elements["message"];

    var valid = true;

    [name, phone, message].forEach(function (f) {
      var empty = !f.value.trim();
      setInvalid(f, empty);
      if (empty) valid = false;
    });

    if (email.value.trim()) {
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setInvalid(email, !emailOk);
      if (!emailOk) valid = false;
    } else {
      setInvalid(email, false);
    }

    if (!valid) {
      var firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var lines = [
      "Hi TM AC & Heating Solutions, I'd like to request a free quote.",
      "",
      "Name: " + name.value.trim(),
      "Phone: " + phone.value.trim()
    ];
    if (email.value.trim()) lines.push("Email: " + email.value.trim());
    lines.push("", "Message: " + message.value.trim());

    var text = encodeURIComponent(lines.join("\n"));
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + text;

    if (success) success.classList.add("show");
    window.open(url, "_blank", "noopener");

    form.reset();
  });
})();
