/* main.js · Navegación móvil y enlace activo según la sección visible */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  var label = toggle.querySelector('span');
  var CLOSE = { es: 'Cerrar', en: 'Close' };
  var MENU = { es: 'Menú', en: 'Menu' };

  function setLabel() {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    label.textContent = (open ? CLOSE : MENU)[window.Portfolio.lang];
  }

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    setLabel();
  }
  window.Portfolio.onLang(setLabel);

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Resalta en el menú la última sección cuyo borde superior ya pasó el 40 % de la pantalla.
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  });
  var ticking = false;

  function updateActive() {
    ticking = false;
    var line = window.innerHeight * 0.4;
    var active = 0;
    sections.forEach(function (section, i) {
      if (section && section.getBoundingClientRect().top <= line) active = i;
    });
    // Al final de la página, la última sección queda activa.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = sections.length - 1;
    }
    links.forEach(function (link, i) {
      if (i === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActive);
    }
  }, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();
})();
