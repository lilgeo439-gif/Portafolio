/* contact.js · Validación del formulario del lado del cliente.
   Sitio estático: al validar, abre el cliente de correo (mailto:) con el mensaje. */
(function () {
  var P = window.Portfolio;
  var form = document.getElementById('contact-form');
  if (!form) return;

  var TO = 'lilgeo439@gmail.com';
  var status = document.getElementById('form-status');

  var MSG = {
    nameRequired: { es: 'Escribe tu nombre.', en: 'Please enter your name.' },
    nameShort: { es: 'El nombre debe tener al menos 2 caracteres.', en: 'Name must be at least 2 characters.' },
    emailRequired: { es: 'Escribe tu correo electrónico.', en: 'Please enter your email.' },
    emailInvalid: { es: 'Ingresa un correo válido, por ejemplo nombre@dominio.com.', en: 'Enter a valid email, e.g. name@domain.com.' },
    messageRequired: { es: 'Escribe tu mensaje.', en: 'Please write your message.' },
    messageShort: { es: 'El mensaje debe tener al menos 10 caracteres.', en: 'Message must be at least 10 characters.' },
    fix: { es: 'Revisa los campos marcados.', en: 'Please check the highlighted fields.' },
    ok: { es: 'Listo: se abrió tu cliente de correo con el mensaje. Solo falta enviarlo.', en: 'Done: your email client opened with the message. Just hit send.' },
    subject: { es: 'Contacto desde tu portafolio', en: 'Contact from your portfolio' }
  };

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v) return MSG.nameRequired;
      if (v.length < 2) return MSG.nameShort;
      return null;
    },
    email: function (v) {
      if (!v) return MSG.emailRequired;
      if (!EMAIL_RE.test(v)) return MSG.emailInvalid;
      return null;
    },
    message: function (v) {
      if (!v) return MSG.messageRequired;
      if (v.length < 10) return MSG.messageShort;
      return null;
    }
  };

  function check(field) {
    var input = form.elements[field];
    var error = rules[field](input.value.trim());
    var out = document.getElementById('e-' + field);
    out.textContent = error ? P.tr(error) : '';
    input.setAttribute('aria-invalid', error ? 'true' : 'false');
    input.dataset.error = error ? JSON.stringify(error) : '';
    return !error;
  }

  Object.keys(rules).forEach(function (field) {
    var input = form.elements[field];
    input.addEventListener('blur', function () { check(field); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') check(field);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = '';
    var valid = Object.keys(rules).map(check).every(Boolean);

    if (!valid) {
      status.textContent = P.tr(MSG.fix);
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
      return;
    }

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var body = message + '\n\n— ' + name + ' (' + email + ')';
    var href = 'mailto:' + TO + '?subject=' + encodeURIComponent(P.tr(MSG.subject)) + '&body=' + encodeURIComponent(body);

    window.location.href = href;
    status.textContent = P.tr(MSG.ok);
    form.reset();
  });

  // Si cambia el idioma, vuelve a traducir los errores visibles.
  P.onLang(function () {
    Object.keys(rules).forEach(function (field) {
      var input = form.elements[field];
      if (input.dataset.error) {
        document.getElementById('e-' + field).textContent = P.tr(JSON.parse(input.dataset.error));
      }
    });
    status.textContent = '';
  });
})();
