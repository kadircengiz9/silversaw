/* ==========================================================================
   Silver Saw — main.js
   Plain JavaScript, no libraries, no build step.

   1. SVG icon sprite (injected once, used via <svg><use href="#i-name"></use></svg>)
   2. Header: mobile menu + shadow on scroll + current-page highlight
   3. Scroll-in animations
   4. Gallery: filters + lightbox
   5. Before / after sliders
   6. Quote form: service pre-select, validation, Formspree submit
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. SVG ICON SPRITE
     Simple line icons drawn on a 24x24 grid. Add new icons here and use them
     anywhere with: <svg class="icon" aria-hidden="true"><use href="#i-NAME"></use></svg>
     ------------------------------------------------------------------------ */
  var ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    family: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    quote: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    zoom: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    hammer: '<path d="m15 12-8.37 8.37a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.91-1.91A2 2 0 0 1 19 8.17V7l-2.26-1.13a6 6 0 0 0-2.66-.63H13.5l.97.97a2 2 0 0 1 .03 2.83L12 11.5l3.5 3.5 2.03-2.03a2 2 0 0 1 2.83.03z"/>',
    // Services
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M17 19v2"/>',
    cabinet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M12 10v11"/><path d="M9 14v3"/><path d="M15 14v3"/><path d="M10 6.5h4"/>',
    deck: '<path d="M2 9h20"/><path d="M2 13h20"/><path d="M2 17h20"/><path d="M5 17v4"/><path d="M19 17v4"/><path d="M5 9V4"/><path d="M19 9V4"/><path d="M5 5h14"/>',
    floor: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><path d="M3 13h18"/><path d="M3 18h18"/><path d="M10 3v5"/><path d="M15 8v5"/><path d="M8 13v5"/><path d="M14 18v3"/>',
    roller: '<rect x="2" y="2" width="16" height="6" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="8" y="16" width="4" height="6" rx="1"/>',
    wall: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M12 3v6"/><path d="M7 9v6"/><path d="M17 9v6"/><path d="M12 15v6"/>',
    door: '<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/>'
  };

  function injectSprite() {
    var symbols = Object.keys(ICONS).map(function (name) {
      return '<symbol id="i-' + name + '" viewBox="0 0 24 24">' + ICONS[name] + "</symbol>";
    }).join("");
    var holder = document.createElement("div");
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    holder.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + symbols + "</svg>";
    document.body.insertBefore(holder, document.body.firstChild);
  }

  /* ------------------------------------------------------------------------
     2. HEADER
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("main-nav");

    // Highlight the current page in the nav (fallback if aria-current is missing)
    var page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      if (a.getAttribute("href") === page && !a.hasAttribute("aria-current")) {
        a.setAttribute("aria-current", "page");
      }
    });

    // Mobile menu open/close
    if (toggle && nav) {
      var setOpen = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        nav.classList.toggle("is-open", open);
      };
      toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
      });
      window.addEventListener("resize", function () { if (window.innerWidth > 960) setOpen(false); });
    }

    // Add a shadow once the page is scrolled. On phones, also slide the header
    // away while scrolling down (more screen for the page, like a full-screen
    // view) and bring it back as soon as the visitor scrolls up.
    if (header) {
      var phone = window.matchMedia("(max-width: 720px)");
      var lastY = window.scrollY;
      var onScroll = function () {
        var y = window.scrollY;
        header.classList.toggle("is-scrolled", y > 10);
        var menuOpen = nav && nav.classList.contains("is-open");
        if (!phone.matches || menuOpen || y <= header.offsetHeight || header.contains(document.activeElement)) {
          header.classList.remove("is-hidden");
        } else if (y > lastY + 6) {
          header.classList.add("is-hidden");
        } else if (y < lastY - 6) {
          header.classList.remove("is-hidden");
        }
        if (Math.abs(y - lastY) > 6) lastY = y;
      };
      header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     3. SCROLL-IN ANIMATIONS
     Add data-reveal (optionally ="left"/"right") to any element.
     Use style="--delay:.1s" to stagger.
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------------
     4. GALLERY — filters + lightbox
     Markup: .filter-btn[data-filter] buttons and .g-item[data-category] figures.
     ------------------------------------------------------------------------ */
  function initGallery() {
    var grid = document.querySelector(".masonry");
    if (!grid) return;
    var items = Array.prototype.slice.call(grid.querySelectorAll(".g-item"));
    var buttons = document.querySelectorAll(".filter-btn");
    var status = document.getElementById("gallery-status");

    function applyFilter(filter) {
      var shown = 0;
      items.forEach(function (item) {
        var match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
        item.classList.remove("is-entering");
        if (match) {
          shown++;
          void item.offsetWidth; // restart the fade-in animation
          item.classList.add("is-entering");
        }
      });
      if (status) status.textContent = "Showing " + shown + " project photo" + (shown === 1 ? "" : "s");
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        applyFilter(btn.dataset.filter);
      });
    });

    // Allow deep links like gallery.html#kitchens
    var hash = location.hash.replace("#", "");
    var hashBtn = hash && document.querySelector('.filter-btn[data-filter="' + hash + '"]');
    if (hashBtn) hashBtn.click();

    /* ---- Lightbox ---- */
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var lbImg = lb.querySelector(".lightbox__img");
    var lbTitle = lb.querySelector(".lightbox__title");
    var lbCat = lb.querySelector(".lightbox__cat");
    var lbCounter = lb.querySelector(".lb-counter");
    var lbClose = lb.querySelector(".lb-close");
    var visible = [];
    var index = 0;
    var lastFocus = null;

    function show(i) {
      index = (i + visible.length) % visible.length;
      var link = visible[index].querySelector(".g-link");
      var img = link.querySelector("img");
      lbImg.classList.add("is-loading");
      lbImg.onload = function () { lbImg.classList.remove("is-loading"); };
      lbImg.src = link.getAttribute("href");
      lbImg.alt = img.alt;
      lbTitle.textContent = link.dataset.title || "";
      lbCat.textContent = link.dataset.cat || "";
      lbCounter.textContent = (index + 1) + " / " + visible.length;
      // Preload the next image for snappy navigation
      var next = visible[(index + 1) % visible.length];
      if (next) { var pre = new Image(); pre.src = next.querySelector(".g-link").getAttribute("href"); }
    }

    function open(item) {
      visible = items.filter(function (it) { return !it.hidden; });
      lastFocus = document.activeElement;
      show(visible.indexOf(item));
      lb.hidden = false;
      document.body.classList.add("no-scroll");
      requestAnimationFrame(function () {
        lb.classList.add("is-open");
        // Focus once the dialog is visible (hidden elements can't take focus)
        setTimeout(function () { lbClose.focus(); }, 50);
      });
    }

    function close() {
      lb.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      setTimeout(function () { lb.hidden = true; }, 300);
      if (lastFocus) lastFocus.focus();
    }

    grid.addEventListener("click", function (e) {
      var link = e.target.closest(".g-link");
      if (!link) return;
      e.preventDefault();
      open(link.closest(".g-item"));
    });

    lb.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
    lbClose.addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "ArrowRight") show(index + 1);
      else if (e.key === "Tab") {
        // Keep keyboard focus inside the lightbox
        var f = lb.querySelectorAll("button");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Swipe left/right on touch screens
    var startX = null;
    lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ------------------------------------------------------------------------
     5. BEFORE / AFTER SLIDERS
     A transparent <input type="range"> sits on top of the images, so the
     slider works with mouse, touch and keyboard (arrow keys) out of the box.
     ------------------------------------------------------------------------ */
  function initBeforeAfter() {
    document.querySelectorAll(".ba").forEach(function (ba) {
      var range = ba.querySelector(".ba__range");
      if (!range) return;
      var update = function () { ba.style.setProperty("--pos", range.value + "%"); };
      range.addEventListener("input", update);
      update();
    });
  }

  /* ------------------------------------------------------------------------
     6. QUOTE FORM
     ------------------------------------------------------------------------ */
  function initQuoteForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;

    var success = document.getElementById("form-success");
    var statusBox = document.getElementById("form-status");
    var submitBtn = form.querySelector('button[type="submit"]');
    var MAX_FILE_MB = 10;

    // Pre-select a service from the URL, e.g. quote.html?service=Deck%20Building%20%26%20Repair
    var params = new URLSearchParams(location.search);
    var preset = params.get("service");
    var select = form.querySelector("#service");
    if (preset && select) {
      Array.prototype.forEach.call(select.options, function (opt) {
        if (opt.value === preset) select.value = preset;
      });
    }

    // Show the chosen photo file names in the upload box
    var fileInput = form.querySelector("#photos");
    var uploadBox = form.querySelector(".upload");
    var uploadText = form.querySelector(".upload__text strong");
    if (fileInput && uploadBox) {
      fileInput.addEventListener("change", function () {
        var n = fileInput.files.length;
        uploadText.textContent = n ? (n === 1 ? fileInput.files[0].name : n + " photos selected") : "Add photos of your project";
        validateField(fileInput);
      });
      ["dragenter", "dragover"].forEach(function (ev) {
        uploadBox.addEventListener(ev, function () { uploadBox.classList.add("is-dragover"); });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        uploadBox.addEventListener(ev, function () { uploadBox.classList.remove("is-dragover"); });
      });
    }

    // --- Validation rules -------------------------------------------------
    function validateField(el) {
      var field = el.closest(".field");
      if (!field) return true;
      var value = (el.value || "").trim();
      var msg = "";

      if (el.required && !value) {
        msg = el.dataset.msg || "This field is required.";
      } else if (el.type === "tel" && value) {
        var digits = value.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 11) msg = "Please enter a valid 10-digit phone number.";
      } else if (el.type === "email" && value) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) msg = "Please enter a valid email address.";
      } else if (el.id === "details" && value && value.length < 10) {
        msg = "Please add a few more details (at least 10 characters).";
      } else if (el.type === "file" && el.files.length) {
        for (var i = 0; i < el.files.length; i++) {
          var f = el.files[i];
          if (!/^image\//.test(f.type)) { msg = "Please upload image files only (JPG, PNG, HEIC…)."; break; }
          if (f.size > MAX_FILE_MB * 1024 * 1024) { msg = "Each photo must be under " + MAX_FILE_MB + " MB."; break; }
        }
      }

      // Email is required if the customer picks "Email" as contact method
      if (el.id === "email" && !msg && !value) {
        var pref = form.querySelector('input[name="preferred_contact"]:checked');
        if (pref && pref.value === "Email") msg = "Please add your email so we can reply by email.";
      }

      var errorEl = field.querySelector(".field-error");
      field.classList.toggle("has-error", !!msg);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errorEl) errorEl.textContent = msg;
      return !msg;
    }

    var fields = form.querySelectorAll("input:not([type=radio]):not([type=hidden]):not([name=_gotcha]), select, textarea");

    // Validate on blur, and re-validate live once a field has shown an error
    fields.forEach(function (el) {
      el.addEventListener("blur", function () { if (el.value) validateField(el); });
      el.addEventListener("input", function () {
        if (el.closest(".field") && el.closest(".field").classList.contains("has-error")) validateField(el);
      });
    });
    form.querySelectorAll('input[name="preferred_contact"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var email = form.querySelector("#email");
        if (email.closest(".field").classList.contains("has-error") || r.value === "Email") validateField(email);
      });
    });

    // Simple phone formatting: (973) 914-5922
    var phone = form.querySelector("#phone");
    if (phone) {
      phone.addEventListener("input", function () {
        var d = phone.value.replace(/\D/g, "");
        if (d.length === 11 && d[0] === "1") d = d.slice(1);
        if (d.length > 10 || d.length < 4) return;
        phone.value = d.length < 7
          ? "(" + d.slice(0, 3) + ") " + d.slice(3)
          : "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
      });
    }

    // --- Submit -----------------------------------------------------------
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusBox.className = "form-status";
      statusBox.textContent = "";

      var firstInvalid = null;
      fields.forEach(function (el) {
        if (!validateField(el) && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Not connected yet? Tell the visitor to call instead of silently losing the lead.
      if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
        console.warn("[Silver Saw] Formspree form ID not set. Edit the form action in quote.html.");
        showError("This form isn't connected yet. Please call or text us at (973) 914-5922 — we'd love to help!");
        return;
      }

      submitBtn.disabled = true;
      var originalLabel = submitBtn.innerHTML;
      submitBtn.textContent = "Sending…";

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            form.hidden = true;
            success.classList.add("is-visible");
            success.setAttribute("tabindex", "-1");
            success.focus();
            success.scrollIntoView({ behavior: "smooth", block: "center" });
          } else {
            return res.json().then(function (data) {
              var msg = data && data.errors ? data.errors.map(function (x) { return x.message; }).join(", ") : "";
              throw new Error(msg);
            });
          }
        })
        .catch(function (err) {
          showError("Sorry, something went wrong sending your request" + (err && err.message ? " (" + err.message + ")" : "") + ". Please call or text (973) 914-5922.");
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        });
    });

    function showError(msg) {
      statusBox.textContent = msg;
      statusBox.className = "form-status is-error";
      statusBox.setAttribute("role", "alert");
    }
  }

  /* ------------------------------------------------------------------------
     7. GOOGLE REVIEWS BADGE
     data/reviews.json is refreshed weekly by .github/workflows/update-reviews.yml.
     Until it has numbers, the badge just reads "Google reviews".
     ------------------------------------------------------------------------ */
  function initReviewsBadge() {
    var badge = document.querySelector(".reviews-badge");
    if (!badge || !window.fetch) return;
    fetch("data/reviews.json", { cache: "no-cache" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || typeof data.count !== "number" || data.count < 1) return;
        var count = data.count.toLocaleString("en-US");
        var label = data.count === 1 ? " Google review" : " Google reviews";
        badge.querySelector(".reviews-badge__count").textContent = count + label;
        if (typeof data.rating === "number") {
          var score = badge.querySelector(".reviews-badge__score");
          score.textContent = data.rating.toFixed(1);
          score.hidden = false;
          badge.setAttribute("aria-label", "Rated " + data.rating.toFixed(1) + " out of 5 from " + count + label + " (opens in a new tab)");
        }
      })
      .catch(function () { /* keep the plain "Google reviews" badge */ });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  injectSprite();
  initHeader();
  initReveal();
  initGallery();
  initBeforeAfter();
  initQuoteForm();
  initReviewsBadge();
})();
