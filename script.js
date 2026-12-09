(function () {
  var root = document.documentElement;

  /* language */
  var langButtons = document.querySelectorAll('.lang button');
  var titles = {
    en: 'Yafhers Mendoza | Electronic Engineer: FPGA, PCB Design, Embedded Systems',
    es: 'Yafhers Mendoza | Ingeniero electrónico: FPGA, diseño de PCB, sistemas embebidos'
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
