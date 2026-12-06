/* modal.js · Visor de proyecto a pantalla completa (estilo galería Boneface)
   Usa <dialog> nativo: trampa de foco y Esc incluidos. Flechas ← → para navegar. */
(function () {
  var P = window.Portfolio;
  var dialog = document.getElementById('project-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var sheet = dialog.querySelector('.viewer__sheet');
  var current = 0;

  var UI = {
    es: {
      problem: 'Problema', arch: 'Arquitectura del sistema', challenges: 'Retos técnicos superados',
      results: 'Métricas y resultados', stack: 'Stack', code: 'Código en GitHub', demo: 'Demo funcional',
      close: 'Cerrar', prev: 'Proyecto anterior', next: 'Proyecto siguiente', count: 'de'
    },
    en: {
      problem: 'Problem', arch: 'System architecture', challenges: 'Technical challenges solved',
      results: 'Metrics and results', stack: 'Stack', code: 'Code on GitHub', demo: 'Live demo',
      close: 'Close', prev: 'Previous project', next: 'Next project', count: 'of'
    }
  };

  function section(title, node) {
    return P.el('section', { class: 'viewer__block' }, [P.el('h3', { text: title }), node]);
  }

  function build(project) {
    var ui = UI[P.lang];
    var d = project.detail;
    var title = P.tr(project.title);
    var frag = document.createDocumentFragment();

    frag.appendChild(P.el('figure', { class: 'viewer__figure' }, [
      P.el('img', {
        src: project.image + '-1200.webp', width: '1200', height: '750', alt: P.tr(project.imageAlt)
      })
    ]));

    var head = P.el('header', { class: 'viewer__head' }, [
      P.el('p', {
        class: 'viewer__count',
        text: (current + 1) + ' ' + ui.count + ' ' + P.projects.length + ' · ' + project.year + ' · ' + P.tr(project.role)
      }),
      P.el('h2', { id: 'viewer-title', text: title }),
      P.el('p', { class: 'viewer__problem', text: P.tr(project.problem) })
    ]);
    frag.appendChild(head);

    // Arquitectura: cadena de capas
    var chain = P.el('ol', { class: 'arch' });
    d.architecture.forEach(function (layer) {
      chain.appendChild(P.el('li', { class: 'arch__node' }, [
        P.el('strong', { text: P.tr(layer.name) }),
        P.el('span', { text: P.tr(layer.note) })
      ]));
    });
    var archWrap = P.el('div', {}, [chain, P.el('p', { class: 'viewer__note', text: P.tr(d.archNote) })]);
    frag.appendChild(section(ui.arch, archWrap));

    var list = P.el('ul', { class: 'viewer__list' });
    d.challenges.forEach(function (c) {
      list.appendChild(P.el('li', { text: P.tr(c) }));
    });
    frag.appendChild(section(ui.challenges, list));

    var metrics = P.el('dl', { class: 'metrics' });
    d.metrics.forEach(function (m) {
      metrics.appendChild(P.el('div', {}, [
        P.el('dt', { text: m.value }),
        P.el('dd', { text: P.tr(m.label) })
      ]));
    });
    frag.appendChild(section(ui.results, metrics));

    var badges = P.el('ul', { class: 'badges' });
    project.stack.forEach(function (t) {
      badges.appendChild(P.el('li', { text: t }));
    });
    frag.appendChild(section(ui.stack, badges));

    var links = P.el('div', { class: 'viewer__links' });
    if (project.repo) {
      links.appendChild(P.el('a', { class: 'btn btn--solid', href: project.repo, target: '_blank', rel: 'noopener noreferrer', text: ui.code }));
    }
    if (project.demo) {
      links.appendChild(P.el('a', { class: 'btn btn--line', href: project.demo, target: '_blank', rel: 'noopener noreferrer', text: ui.demo }));
    }
    frag.appendChild(links);

    return frag;
  }

  function labels() {
    var ui = UI[P.lang];
    dialog.querySelector('[data-close]').setAttribute('aria-label', ui.close);
    dialog.querySelector('[data-nav="-1"]').setAttribute('aria-label', ui.prev);
    dialog.querySelector('[data-nav="1"]').setAttribute('aria-label', ui.next);
  }

  function show(index) {
    current = (index + P.projects.length) % P.projects.length;
    sheet.textContent = '';
    sheet.appendChild(build(P.projects[current]));
    sheet.scrollTop = 0;
    dialog.scrollTop = 0;
    labels();
    history.replaceState(null, '', '#proyecto-' + P.projects[current].id);
  }

  function open(id) {
    var index = P.projects.findIndex(function (p) { return p.id === id; });
    if (index < 0) return;
    show(index);
    if (!dialog.open) dialog.showModal();
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-open]');
    if (trigger) open(trigger.getAttribute('data-open'));
  });

  dialog.addEventListener('click', function (event) {
    if (event.target.closest('[data-close]') || event.target === dialog) dialog.close();
    var nav = event.target.closest('[data-nav]');
    if (nav) show(current + Number(nav.getAttribute('data-nav')));
  });

  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  dialog.addEventListener('close', function () {
    history.replaceState(null, '', location.pathname + location.search + '#proyectos');
  });

  P.onLang(function () {
    if (dialog.open) show(current);
  });

  // Enlace directo: index.html#proyecto-hanni-fashion
  var match = location.hash.match(/^#proyecto-(.+)$/);
  if (match) open(match[1]);
})();
