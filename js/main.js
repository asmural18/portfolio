// Theme toggle, video poster/motion handling, footer year. No dependencies.
(function () {
  var root = document.documentElement;

  // --- Theme toggle ---------------------------------------------------------
  var toggle = document.getElementById('theme-toggle');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    return root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');
  }

  function updateLabel() {
    if (!toggle) return;
    toggle.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      updateLabel();
    });
    prefersDark.addEventListener('change', updateLabel);
    updateLabel();
  }

  // --- Pipeline video -------------------------------------------------------
  // Use the cropped poster on small screens (the <source media> already picks the cropped clip).
  // Respect reduced-motion: show the poster and let the visitor start playback with controls.
  var video = document.querySelector('.pipeline-video');
  if (video) {
    if (window.matchMedia('(max-width: 560px)').matches && video.dataset.posterSmall) {
      video.poster = video.dataset.posterSmall;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
      video.controls = true;
    }
  }

  // --- Footer year ----------------------------------------------------------
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
