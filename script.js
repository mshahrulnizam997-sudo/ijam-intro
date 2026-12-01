/* ijam-intro — animasi ringan tanpa library */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  // 1) Fade-in + slide-up bila masuk viewport
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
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
        behavior: reduceMotion ? "auto" : "smooth",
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
})();
