/* =====================================================================
   main.js  ·  Jewelry by Laura
   Vanilla JS: nav drawer, scrolled header, case-light sweep observer,
   hours highlight, collections rendering, inquiry form handling.
   No dependencies. Every block guards for its elements being absent.
   ===================================================================== */
(function () {
  "use strict";

  var PHONE_DISPLAY = "(239) 389-0190";
  var EMAIL = "lauralbi1@comcast.com";

  /* ---------- 1. Scrolled header ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 2. Mobile nav drawer ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.querySelector(".nav-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 3. Case-light sweep: fire once per card when scrolled in ----
     Desktop hover is pure CSS. This adds the one-shot sweep on touch/scroll. */
  var media = document.querySelectorAll(".case-card__media");
  if (media.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in-view");
          io.unobserve(en.target); // once only
        }
      });
    }, { threshold: 0.35 });
    media.forEach(function (m) { io.observe(m); });
  }

  /* ---------- 4. Render collections from collections.js ---------- */
  function cardHTML(item) {
    return (
      '<a class="case-card" href="find-my-piece.html?collection=' +
      encodeURIComponent(item.collectionLabel) +
      '">' +
      '<span class="case-card__media">' +
      '<img loading="lazy" decoding="async" src="' + item.img + '" alt="' + item.alt + '">' +
      "</span>" +
      '<span class="case-card__label"><span class="name">' + item.name + "</span>" +
      '<span class="meta">Ask about this piece</span></span>' +
      "</a>"
    );
  }

  // Full grids on the Collections page
  var sections = document.querySelectorAll("[data-collection]");
  if (sections.length && window.COLLECTIONS) {
    sections.forEach(function (sec) {
      var id = sec.getAttribute("data-collection");
      var col = window.COLLECTIONS.filter(function (c) { return c.id === id; })[0];
      var grid = sec.querySelector(".card-grid");
      if (!col || !grid) return;
      grid.innerHTML = col.items
        .map(function (it) { it.collectionLabel = col.label; return cardHTML(it); })
        .join("");
    });
  }

  // Home preview: one feature card per collection
  var preview = document.querySelector("[data-collections-preview]");
  if (preview && window.COLLECTIONS) {
    preview.innerHTML = window.COLLECTIONS.map(function (col) {
      var it = col.items[0];
      return (
        '<a class="case-card case-card--feature" href="collections.html#' + col.id + '">' +
        '<span class="case-card__media">' +
        '<img loading="lazy" decoding="async" src="' + it.img + '" alt="' + it.alt + '">' +
        "</span>" +
        '<span class="case-card__label"><span class="name">' + col.label + "</span>" +
        '<span class="meta">View collection</span></span>' +
        "</a>"
      );
    }).join("");
  }

  /* ---------- 5. Hours highlight (Visit page) ----------
     One data object; highlight today's row. No "Open now" badge, so no
     timezone claims (Section 7). */
  var HOURS = [
    { day: "Sunday",    text: "10:00 AM to 6:30 PM" },
    { day: "Monday",    text: "10:00 AM to 6:30 PM" },
    { day: "Tuesday",   text: "10:00 AM to 6:30 PM" },
    { day: "Wednesday", text: "10:00 AM to 6:30 PM" },
    { day: "Thursday",  text: "10:00 AM to 6:30 PM" },
    { day: "Friday",    text: "10:00 AM to 10:00 PM" },
    { day: "Saturday",  text: "10:00 AM to 10:00 PM" }
  ];
  var hoursBody = document.querySelector("[data-hours]");
  if (hoursBody) {
    var todayIdx = new Date().getDay(); // 0 = Sunday, matches HOURS order
    hoursBody.innerHTML = HOURS.map(function (h, i) {
      return (
        '<tr' + (i === todayIdx ? ' class="today"' : "") + ">" +
        "<th scope=\"row\">" + h.day + "</th><td>" + h.text + "</td></tr>"
      );
    }).join("");
  }

  /* ---------- 6. Inquiry form ---------- */
  // CLIENT TODO 10: set this to the real Formspree (or Netlify) endpoint.
  var FORM_ENDPOINT = "REPLACE_WITH_FORM_ENDPOINT";
  var MAX_BYTES = 8 * 1024 * 1024; // 8MB
  var OK_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif"];

  var form = document.querySelector("#inquiry-form");
  if (form) {
    // Prefill collection from ?collection= (set by "Ask about this piece" links)
    var params = new URLSearchParams(window.location.search);
    var col = params.get("collection");
    var msg = form.querySelector("#f-message");
    if (col && msg && !msg.value) {
      msg.value = "I am interested in the " + col + " collection. ";
    }

    // Status banners live just outside the <form>, so query the document.
    var statusOK = document.querySelector("#form-ok");
    var statusErr = document.querySelector("#form-err");

    var setError = function (name, on) {
      var field = form.querySelector('[data-field="' + name + '"]');
      if (field) field.classList.toggle("has-error", on);
    };

    var emailOrPhoneValid = function (v) {
      v = v.trim();
      var email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phone = /[0-9()+\-.\s]{7,}/; // lenient: accepts either format
      return email.test(v) || phone.test(v);
    };

    var validate = function () {
      var ok = true;
      var name = form.querySelector("#f-name");
      var contact = form.querySelector("#f-contact");
      var message = form.querySelector("#f-message");
      var photo = form.querySelector("#f-photo");

      var checks = [
        ["name", name.value.trim().length > 0],
        ["contact", contact.value.trim().length > 0 && emailOrPhoneValid(contact.value)],
        ["message", message.value.trim().length > 0]
      ];
      checks.forEach(function (c) { setError(c[0], !c[1]); if (!c[1]) ok = false; });

      // photo optional, but if present enforce type + size
      if (photo && photo.files && photo.files.length) {
        var f = photo.files[0];
        var typeOk = OK_TYPES.indexOf(f.type) !== -1 || /\.(jpe?g|png|heic|heif)$/i.test(f.name);
        var sizeOk = f.size <= MAX_BYTES;
        var photoOk = typeOk && sizeOk;
        setError("photo", !photoOk);
        var phint = form.querySelector('[data-field="photo"] .error-msg');
        if (phint) {
          phint.textContent = !sizeOk
            ? "That photo is over 8MB. Please choose a smaller image."
            : "Please use a JPG, PNG, or HEIC image.";
        }
        if (!photoOk) ok = false;
      }
      return ok;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (statusOK) statusOK.hidden = true;
      if (statusErr) statusErr.hidden = true;

      if (!validate()) {
        var firstErr = form.querySelector(".has-error input, .has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      // Endpoint not wired yet, or wiring failed: never dead-end. Show the
      // fallback so the visitor can still reach the shop.
      var showFallback = function () {
        if (statusErr) {
          statusErr.hidden = false;
          statusErr.focus();
        }
      };

      if (FORM_ENDPOINT === "REPLACE_WITH_FORM_ENDPOINT") {
        showFallback();
        return;
      }

      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("bad status");
          form.reset();
          if (statusOK) { statusOK.hidden = false; statusOK.focus(); }
        })
        .catch(showFallback)
        .then(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send my inquiry"; }
        });
    });
  }

  /* ---------- 7. Year in footer (harmless) ---------- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
