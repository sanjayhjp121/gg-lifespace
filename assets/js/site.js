(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ── active nav ── */
  var page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
    });
  }

  /* ── mobile panel ── */
  var burger = document.querySelector(".burger");
  var panel = document.querySelector(".panel");
  var restoreFocus = null;

  function panelFocusables() {
    return Array.prototype.slice.call(panel.querySelectorAll("a[href]"));
  }

  function setPanel(open) {
    if (!burger || !panel) return;
    burger.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("open", open);
    panel.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("locked", open);
    if (open) {
      restoreFocus = document.activeElement;
      var first = panelFocusables()[0];
      if (first) first.focus();
    } else if (restoreFocus) {
      restoreFocus.focus();
    }
  }

  if (burger && panel) {
    panel.setAttribute("aria-hidden", "true");
    burger.addEventListener("click", function () {
      setPanel(burger.getAttribute("aria-expanded") !== "true");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setPanel(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (burger.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") {
        setPanel(false);
        return;
      }
      if (e.key !== "Tab") return;
      var items = panelFocusables().concat([burger]);
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ── scroll reveals ── */
  var reveals = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ── cursor-following project preview ── */
  var preview = document.querySelector(".preview");
  var previewImg = preview && preview.querySelector("img");
  var rows = document.querySelectorAll("[data-preview]");

  if (preview && previewImg && rows.length && canHover && !reduced) {
    var px = 0;
    var py = 0;
    var cx = 0;
    var cy = 0;
    var raf = null;

    function loop() {
      cx += (px - cx) * 0.14;
      cy += (py - cy) * 0.14;
      preview.style.transform = "translate3d(" + (cx - 150) + "px," + (cy - 200) + "px,0)";
      raf = requestAnimationFrame(loop);
    }

    rows.forEach(function (row) {
      row.addEventListener("pointerenter", function () {
        var src = row.dataset.preview;
        if (previewImg.getAttribute("src") !== src) previewImg.setAttribute("src", src);
        preview.classList.add("on");
        if (!raf) loop();
      });
      row.addEventListener("pointerleave", function () {
        preview.classList.remove("on");
      });
    });

    window.addEventListener(
      "pointermove",
      function (e) {
        px = e.clientX;
        py = e.clientY;
      },
      { passive: true }
    );
  }

  /* ── project filter ── */
  var filter = document.querySelector(".filter");
  if (filter) {
    var works = document.querySelectorAll(".work[data-category]");
    filter.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var want = btn.dataset.filter;
      filter.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("on", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      works.forEach(function (w) {
        w.classList.toggle("hide", want !== "all" && w.dataset.category !== want);
      });
    });
  }

  /* ── lightbox ── */
  var lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCount = lightbox.querySelector(".lb-count");
    var shots = Array.prototype.slice.call(document.querySelectorAll(".shot[data-full]"));
    var at = 0;

    function render() {
      var shot = shots[at];
      if (!shot) return;
      lbImg.src = shot.dataset.full;
      lbImg.alt = shot.dataset.caption || "";
      if (lbCount) lbCount.textContent = String(at + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0");
    }

    function open(index) {
      at = index;
      render();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("locked");
      lightbox.querySelector(".lb-close").focus();
    }

    function close() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("locked");
      if (shots[at]) shots[at].focus();
    }

    function step(dir) {
      at = (at + dir + shots.length) % shots.length;
      render();
    }

    lightbox.setAttribute("aria-hidden", "true");
    shots.forEach(function (shot, i) {
      shot.addEventListener("click", function () {
        open(i);
      });
    });

    lightbox.querySelector(".lb-close").addEventListener("click", close);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () {
      step(-1);
    });
    lightbox.querySelector(".lb-next").addEventListener("click", function () {
      step(1);
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Tab") e.preventDefault();
    });
  }

  /* ── contact form ── */
  var form = document.getElementById("enquiry");
  if (form) {
    var sent = document.querySelector(".sent");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var endpoint = form.getAttribute("action");
      if (!endpoint || endpoint.indexOf("YOUR_FORM_ID") > -1) {
        window.alert("Set your Formspree form ID in contact.html (replace YOUR_FORM_ID).");
        return;
      }
      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (!res.ok) throw new Error("failed");
          form.hidden = true;
          if (sent) sent.classList.add("on");
        })
        .catch(function () {
          window.alert("Something went wrong. Please reach us on WhatsApp or email instead.");
        });
    });
  }

  /* ── year ── */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
