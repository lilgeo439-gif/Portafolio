/* i18n.js · Cambio de idioma ES/EN sin recargar.
   El español vive en el HTML (atributo data-i18n="clave"); aquí solo se guarda el inglés. */
(function () {
  var P = window.Portfolio;
  var STORAGE_KEY = 'portfolio-lang';

  var EN = {
    'rail.mid': 'Portfolio',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.stack': 'Stack',
    'nav.path': 'Background',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Portfolio · Irapuato, Mexico',
    'hero.role': 'Backend / Full Stack Developer · Computer Engineering',
    'hero.value': 'I build web and mobile systems end to end: secure REST APIs, clear interfaces and well-modeled databases.\nMy tools: C# (.NET), React, PHP, Python and SQL Server.',
    'hero.cv': 'Download CV (PDF)',
    'hero.contact': 'Contact',

    'projects.title': 'Projects',
    'projects.lead': 'Systems that solve real problems. Open any card to see its architecture, challenges and results.',

    'stack.title': 'Stack and skills',
    'stack.lead': 'Grouped by area, no percentages: what I use and what I have built with it.',
    'stack.lang': 'Languages',
    'stack.web': 'Web and mobile development',
    'stack.db': 'Databases',
    'stack.dbmodel': 'Relational modeling',
    'stack.infra': 'IT infrastructure',
    'stack.hw': 'Electronics and audio',
    'stack.circuits': 'Circuits and components',
    'stack.interfaces': 'Behringer interfaces',
    'stack.tools': 'Tools',
    'stack.english': 'Fluent conversational English',

    'path.title': 'Background and education',
    'path.edu.when': '7th semester · Expected graduation: June 2028',
    'path.edu.title': 'B.Sc. in Computer Engineering',
    'path.edu.text': 'Focus areas: Web Development, Mobile Development, Databases, Networks and Electronics.',
    'path.proj.when': 'Fall 2026',
    'path.proj.title': 'Institutional and academic projects',
    'path.proj.text': 'Social-service exam management system (SocialSync), POS and web store (Hanni Fashion Clothing), a mobile agenda with .NET MAUI and a corporate network on Windows Server 2022.',
    'path.lead.when': 'University projects',
    'path.lead.title': 'Technical team leadership',
    'path.lead.where': 'Web development · ITESI',
    'path.lead.text': 'Team coordination, delivery planning and task assignment; also managing a music project (rehearsals, live shows and budget).',
    'path.ss.when': 'Social service',
    'path.ss.title': 'Social service volunteer · Administrative area',
    'path.ss.text': 'Administrative support, document organization and assistance to internal users.',
    'path.cert.when': 'Under construction',
    'path.cert.title': 'Certifications, competitions and fairs',
    'path.cert.text': 'Certifications and participations will be added here as they are completed.',

    'contact.title': 'Contact',
    'contact.lead': 'Have a job opening, a project or an idea? Write to me: I reply within 48 hours.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',

    'footer.rights': 'Handcrafted with HTML, CSS and JavaScript.'
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  // Guarda el español original del HTML para poder volver a él.
  nodes.forEach(function (node) {
    node.dataset.es = node.innerHTML;
  });

  var META_DESC = {
    es: 'Portafolio de Jorge Leonardo Domínguez Cisneros: desarrollo Backend y Full Stack con C# .NET, React y SQL Server, e infraestructura TI. ITESI, Irapuato.',
    en: 'Portfolio of Jorge Leonardo Domínguez Cisneros: Backend and Full Stack development with C# .NET, React and SQL Server, plus IT infrastructure. ITESI, Irapuato, Mexico.'
  };

  var TITLE = {
    es: 'Jorge Leonardo Domínguez · Desarrollador Full Stack',
    en: 'Jorge Leonardo Domínguez · Full Stack Developer'
  };

  function setText(node, text) {
    node.textContent = '';
    text.split('\n').forEach(function (line, i) {
      if (i) node.appendChild(document.createElement('br'));
      node.appendChild(document.createTextNode(line));
    });
  }

  function apply(lang) {
    P.lang = lang;
    document.documentElement.lang = lang;
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (lang === 'es') node.innerHTML = node.dataset.es;
      else if (EN[key]) setText(node, EN[key]);
    });
    document.title = TITLE[lang];
    document.querySelector('meta[name="description"]').setAttribute('content', META_DESC[lang]);
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* modo privado */ }
    P.emitLang();
  }

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-lang]');
    if (btn) apply(btn.getAttribute('data-lang'));
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignorar */ }
  var initial = saved || ((navigator.language || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  if (initial !== 'es') apply(initial);
})();
