/* Portix — shared behaviour. Loaded with `defer` from layout/theme.liquid. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveal: only opt in when we know we can reveal the content again. */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    root.classList.add('px-js');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });

    var observeAll = function (scope) {
      (scope || document).querySelectorAll('.px-reveal:not(.is-visible)').forEach(function (el) {
        observer.observe(el);
      });
    };

    observeAll();

    /* Sections added or re-rendered in the Theme Editor. */
    document.addEventListener('shopify:section:load', function (event) {
      observeAll(event.target);
    });
  }
})();
