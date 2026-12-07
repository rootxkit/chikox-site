// Theme choice: follows the system setting until the visitor picks one,
// then remembers the pick in localStorage. Loaded in <head> so the page
// is painted in the right theme from the start.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function current() {
    return (
      root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    function sync() {
      button.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false');
    }
    sync();
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      sync();
    });
  });
})();
