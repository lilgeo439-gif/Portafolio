/* core.js · Estado de idioma y utilidades compartidas */
(function () {
  var P = (window.Portfolio = window.Portfolio || {});
  var listeners = [];

  P.lang = 'es';

  /** Devuelve el texto en el idioma activo: acepta string o {es, en}. */
  P.tr = function (value) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return value[P.lang] || value.es || '';
    }
    return value;
  };

  /** Registra una función que se ejecuta cuando cambia el idioma. */
  P.onLang = function (fn) {
    listeners.push(fn);
  };

  P.emitLang = function () {
    listeners.forEach(function (fn) {
      fn(P.lang);
    });
  };

  /** Crea un elemento con atributos y texto de forma segura (sin innerHTML). */
  P.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'text') node.textContent = attrs[key];
      else if (attrs[key] !== null && attrs[key] !== undefined) node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  };
})();
