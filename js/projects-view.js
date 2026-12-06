/* projects-view.js · Renderiza el catálogo de tarjetas desde Portfolio.projects */
(function () {
  var P = window.Portfolio;
  var grid = document.getElementById('project-grid');
  if (!grid) return;

  var UI = {
    es: { code: 'Código', demo: 'Demo', detail: 'Ver detalle', problem: 'Problema que resuelve' },
    en: { code: 'Code', demo: 'Demo', detail: 'View details', problem: 'Problem solved' }
  };

  function linkWithIcon(href, label, iconId) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + iconId);
    svg.appendChild(use);
    var a = P.el('a', { class: 'card__link', href: href, target: '_blank', rel: 'noopener noreferrer' });
    a.appendChild(svg);
    a.appendChild(P.el('span', { text: label }));
    return a;
  }

  function card(project, index) {
    var ui = UI[P.lang];
    var title = P.tr(project.title);

    var img = P.el('img', {
      src: project.image + '-800.webp',
      srcset: project.image + '-800.webp 800w, ' + project.image + '-1200.webp 1200w',
      sizes: '(min-width: 900px) 40vw, 92vw',
      width: '800',
      height: '500',
      alt: P.tr(project.imageAlt),
      loading: index === 0 ? 'eager' : 'lazy',
      decoding: 'async'
    });

    var media = P.el('button', {
      class: 'card__media',
      type: 'button',
      'data-open': project.id,
      'aria-label': ui.detail + ': ' + title
    }, [img]);

    var badges = P.el('ul', { class: 'badges', 'aria-label': 'Stack' });
    project.stack.forEach(function (tech) {
      badges.appendChild(P.el('li', { text: tech }));
    });

    var links = P.el('div', { class: 'card__links' }, [
      P.el('button', { class: 'card__link card__link--detail', type: 'button', 'data-open': project.id, text: ui.detail }),
      project.repo ? linkWithIcon(project.repo, ui.code, 'i-github') : null,
      project.demo ? linkWithIcon(project.demo, ui.demo, 'i-external') : null
    ]);

    var body = P.el('div', { class: 'card__body' }, [
      P.el('p', { class: 'card__meta', text: project.year + ' · ' + P.tr(project.role) }),
      P.el('h3', { class: 'card__title', text: title }),
      P.el('p', { class: 'card__problem', text: P.tr(project.problem) }),
      badges,
      links
    ]);

    return P.el('article', { class: 'card', 'aria-labelledby': 'card-' + project.id }, [media, body]);
  }

  function render() {
    grid.textContent = '';
    P.projects.forEach(function (project, index) {
      var node = card(project, index);
      node.querySelector('.card__title').id = 'card-' + project.id;
      grid.appendChild(node);
    });
  }

  render();
  P.onLang(render);
})();
