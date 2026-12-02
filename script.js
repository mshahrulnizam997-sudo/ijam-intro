/* ijam-intro — animasi ringan tanpa library */

(function () {
  "use strict";

  // 0) Lenis smooth scroll (diluluskan Boss — satu-satunya library)
  if (typeof Lenis !== "undefined") {
    var lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    var lenisRaf = function (time) {
      lenis.raf(time);
      window.requestAnimationFrame(lenisRaf);
    };
    window.requestAnimationFrame(lenisRaf);
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  // 0.5) Tagline berputar — random setiap refresh (diluluskan Boss)
  var TAGLINES = [
    "Builder dari Malaysia — network, AI & automation.",
    "Buat benda, pecah benda, baiki benda.",
    "Kopi, terminal, dan benda yang berfungsi.",
    "Satu langkah satu masa.",
    "Kalau boleh automate, kenapa buat manual?"
  ];
  var tagEl = document.getElementById("heroTag");
  if (tagEl) {
    tagEl.textContent = TAGLINES[Math.floor(Math.random() * TAGLINES.length)];
  }

  // 1) Fade-in + slide-up bila masuk viewport (main semula bila scroll balik)
  // Boss pilih: animasi dipaksa walau OS reduce-motion aktif
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            // keluar viewport → reset supaya boleh main semula
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  // 2) Smooth scroll untuk anchor navbar (fallback selain CSS scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  // 3) Pop effect untuk touch device (tap = hover state)
  var canHover = window.matchMedia("(hover: hover)").matches;
  if (!canHover) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("touchstart", function () {
        card.style.transform = "translateY(-6px) scale(1.02)";
        card.style.boxShadow = "0 12px 40px rgba(255,122,24,0.35)";
      }, { passive: true });

      card.addEventListener("touchend", function () {
        window.setTimeout(function () {
          card.style.transform = "";
          card.style.boxShadow = "";
        }, 250);
      }, { passive: true });
    });
  }

  // 4) Hero zoom — CSS scroll-driven di browser moden, JS rAF fallback di browser lama
  var heroTitle = document.querySelector("#hero h1");
  var supportsSDA = typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline: view()");
  if (heroTitle && !supportsSDA) {
    var ZOOM_RANGE = 360;   // px scroll sebelum zoom tamat
    var ZOOM_MAX = 1.3;     // skala maksimum
    var ticking = false;

    var applyZoom = function () {
      var y = window.scrollY || window.pageYOffset || 0;
      var p = Math.min(Math.max(y / ZOOM_RANGE, 0), 1);
      var eased = 1 - Math.pow(1 - p, 2); // ease-out
      var scale = 1 + (ZOOM_MAX - 1) * eased;
      var fade = 1 - eased * 0.35;       // pudar sedikit bila membesar
      heroTitle.style.transform = "scale(" + scale.toFixed(3) + ")";
      heroTitle.style.opacity = fade.toFixed(3);
      ticking = false;
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(applyZoom);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    applyZoom();

    // lepas animasi load habis, buang animation supaya transform scroll berkuasa
    window.setTimeout(function () {
      heroTitle.style.animation = "none";
      heroTitle.style.transform = "scale(1)";
      heroTitle.style.opacity = "1";
    }, 1150);
  }

  // 5) Butang jeda animasi (orbs + chips float) — label berubah, tiada aria-pressed
  var pauseBtn = document.getElementById("pauseBtn");
  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      var paused = document.body.classList.toggle("paused");
      pauseBtn.textContent = paused ? "Main animasi" : "Jeda animasi";
    });
  }
})();
