(function () {
  var root = document.documentElement;

  /* language */
  var langButtons = document.querySelectorAll('.lang button');
  var titles = {
    en: 'Yafhers Mendoza',
    es: 'Yafhers Mendoza'
  };
  function setLang(lang) {
    if (lang !== 'es') lang = 'en';
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = titles[lang];
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang));
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  setLang(root.getAttribute('data-lang'));
  langButtons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set')); });
  });

  /* mobile menu */
  var menu = document.querySelector('.menu');
  var nav = document.getElementById('nav');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* header border on scroll */
  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* back to top and active nav link */
  var totop = document.querySelector('.totop');
  var navLinks = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  function onScrollUI() {
    if (totop) totop.classList.toggle('show', window.scrollY > 900);
    var cur = null;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= 140) cur = s.id; });
    if (cur === 'projects') cur = 'work';
    Object.keys(navLinks).forEach(function (id) {
      var on = id === cur;
      navLinks[id].classList.toggle('on', on);
      if (on) navLinks[id].setAttribute('aria-current', 'true'); else navLinks[id].removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', onScrollUI, { passive: true });
  onScrollUI();

  /* contact form */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.fstatus');
    var sendBtn = form.querySelector('button[type=submit]');
    var texts = {
      en: { sending: 'Sending...', ok: 'Message sent. I will reply to your email soon.', err: 'Could not send the message. Please write to me at the email below.' },
      es: { sending: 'Enviando...', ok: 'Mensaje enviado. Te responderé pronto a tu correo.', err: 'No se pudo enviar el mensaje. Escríbeme al correo de abajo.' }
    };
    var say = function (kind, key) {
      status.className = 'fstatus' + (kind ? ' ' + kind : '');
      status.textContent = texts[root.lang === 'es' ? 'es' : 'en'][key];
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var key = form.elements.access_key.value;
      if (!key || key.indexOf('{{') === 0) { say('err', 'err'); return; }
      sendBtn.disabled = true;
      say('', 'sending');
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.success) { form.reset(); say('ok', 'ok'); } else { say('err', 'err'); }
        })
        .catch(function () { say('err', 'err'); })
        .then(function () { sendBtn.disabled = false; });
    });
  }

  /* project filter */
  var filterButtons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('#grid .card');
  filterButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      filterButtons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cards.forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) !== -1;
        c.hidden = !show;
      });
    });
  });

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
