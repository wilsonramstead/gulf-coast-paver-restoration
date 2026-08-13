/* Gulf Coast Paver Restoration — demo interactions (self-contained, no deps) */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sticky header shadow on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Scroll reveal — one-shot, pre-triggered so elements settle as they rise */
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px 12% 0px" });
    reveals.forEach(function (el) { io.observe(el); });

    /* momentum-scroll safety sweep: reveal anything already in/above viewport */
    var sweep = function () {
      reveals.forEach(function (el) {
        if (el.classList.contains("in")) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.12) el.classList.add("in");
      });
    };
    window.addEventListener("scroll", function () {
      window.requestAnimationFrame(sweep);
    }, { passive: true });
    window.addEventListener("load", sweep);
  }
})();
