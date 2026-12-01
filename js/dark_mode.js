/**
 * @file
 * Dark mode for the front pages (templates/layout/dark-mode-toggle.html.twig).
 *
 * The collection browser keeps the light/dark choice in localStorage under
 * "fb-theme" ("dark" or "light") and shows it as body.dark-mode. This does the
 * same on pages that do not load the browser's script, with the same key and the
 * same class, so the two agree: the choice made on the front page is the one the
 * browser opens with, and the other way round. Like the browser, it follows no
 * operating system setting; nothing stored means light.
 */
(function (Drupal, once) {
  'use strict';

  var KEY = 'fb-theme';

  function stored() {
    try {
      return window.localStorage.getItem(KEY);
    }
    catch (e) {
      // Storage can be blocked (private mode, cookie settings): light.
      return null;
    }
  }

  function store(value) {
    try {
      window.localStorage.setItem(KEY, value);
    }
    catch (e) {
      // The choice then lasts until the page is left.
    }
  }

  function apply(dark) {
    document.body.classList.toggle('dark-mode', dark);
    document.querySelectorAll('.front-theme-toggle').forEach(function (button) {
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }

  // This file loads at the end of <body>: apply the stored choice at once, not
  // when the behaviours attach, to keep the flash of a light page short.
  if (stored() === 'dark') {
    document.body.classList.add('dark-mode');
  }

  Drupal.behaviors.archiveDarkMode = {
    attach: function (context) {
      once('archive-dark-mode', '.front-theme-toggle', context).forEach(function (button) {
        // The collection browser's own switch does this job where it is.
        if (document.getElementById('v-fb-dark-toggle')) {
          return;
        }
        button.hidden = false;
        apply(document.body.classList.contains('dark-mode'));
        button.addEventListener('click', function () {
          var dark = !document.body.classList.contains('dark-mode');
          apply(dark);
          store(dark ? 'dark' : 'light');
        });
      });
    }
  };

  // The choice made in another tab of the same site.
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) {
      apply(event.newValue === 'dark');
    }
  });
})(Drupal, once);
