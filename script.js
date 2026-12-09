(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang button');
  function set(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang)); });
    document.title = lang === 'es'
      ? 'Yafhers Mendoza | Ingeniero electrónico: FPGA, diseño de PCB, sistemas embebidos'
      : 'Yafhers Mendoza | Electronic Engineer: FPGA, PCB Design, Embedded Systems';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var start = saved || ((navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  set(start === 'es' ? 'es' : 'en');
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-set')); }); });
  var y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
})();
