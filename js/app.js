(function () {
  function initNavigation() {
    if (!window.AetherNav) {
      return;
    }

    window.AetherNav.renderGlobalNav();
    window.AetherNav.renderLocalNav();
    window.AetherNav.updateActiveLocalLink();
    window.addEventListener('hashchange', window.AetherNav.updateActiveLocalLink);
  }

  function initAnimations() {
    if (!window.AetherAnimations) {
      return;
    }

    window.AetherAnimations.startHeroCanvas(document.querySelector('#hero-canvas'));
    window.AetherAnimations.startHiveCanvas(document.querySelector('#hive-canvas'));
    window.AetherAnimations.startSentinelCanvas(document.querySelector('#sentinel-canvas'));
    window.AetherAnimations.startEngramCanvas(document.querySelector('#engram-canvas'));
  }

  function setYear() {
    const target = document.querySelector('[data-current-year]');
    if (target) {
      target.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initAnimations();
    setYear();
    document.documentElement.classList.add('app-ready');
  });
})();
