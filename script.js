/* ijam-intro — "Hai, saya ijam."
   Ringan: Lenis smooth scroll + reveal fade-up sahaja. */

(function () {
  "use strict";

  // 1) Lenis smooth scroll (satu-satunya library, diluluskan Boss)
  if (typeof Lenis !== "undefined") {
    var lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    var lenisRaf = function (time) {
      lenis.raf(time);
      window.requestAnimationFrame(lenisRaf);
    };
    window.requestAnimationFrame(lenisRaf);
  }

  // 2) Reveal fade-up — hanya bila tiada prefers-reduced-motion.
  //    Kalau user pilih reduce motion, CSS kekal statik dan semua nampak terus.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) { observer.observe(el); });
  }

  // 3) Smooth scroll untuk anchor navbar (fallback selain CSS scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
