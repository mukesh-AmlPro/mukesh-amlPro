/* Mukesh Kumar — small progressive enhancements. Everything works without JavaScript. */
(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-list');
  if (toggle && list) {
    toggle.addEventListener('click', function () {
      var open = list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) { list.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && list.classList.contains('open')) {
        list.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus();
      }
    });
  }

  // Highlight the section in view (home page only)
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          byId[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Analytics event for CV downloads (existing GA4 property)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-cv-download]');
    if (a && typeof window.gtag === 'function') {
      window.gtag('event', 'resume_download', { event_category: 'engagement', event_label: 'Executive CV (PDF)' });
    }
  });

  // AML Decoded: search and topic filter
  var lib = document.querySelector('[data-library]');
  if (lib) {
    var items = Array.prototype.slice.call(lib.querySelectorAll('[data-topic]'));
    var input = document.getElementById('lib-search');
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    var count = document.getElementById('lib-count');
    var empty = document.getElementById('lib-empty');
    var topic = 'all';
    var controls = document.querySelector('.filters');
    if (controls) controls.hidden = false;

    var apply = function () {
      var q = (input && input.value || '').trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var okTopic = topic === 'all' || li.getAttribute('data-topic') === topic;
        var okText = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !(okTopic && okText);
        if (!li.hidden) shown++;
      });
      if (count) count.textContent = 'Showing ' + shown + ' of ' + items.length + (items.length === 1 ? ' entry' : ' entries');
      if (empty) empty.hidden = shown !== 0;
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        topic = c.getAttribute('data-filter');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
        apply();
      });
    });
    if (input) input.addEventListener('input', apply);
    apply();
  }
})();
