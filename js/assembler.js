(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var sections = ['navbar', 'hero', 'nosotros', 'pilares', 'servicios', 'clientes', 'certificaciones', 'cta', 'contactoCompact', 'contactoForm', 'footer'];

    sections.forEach(function(comp) {
      var els = document.querySelectorAll('[data-component="' + comp + '"]');
      els.forEach(function(el) {
        el.innerHTML = obtenerVariante(comp);
      });
    });

    if (typeof renderClientLogos === 'function') renderClientLogos();
    if (typeof animateCounters === 'function') animateCounters();

    var params = new URLSearchParams(window.location.search);
    var scrollTarget = params.get('scrollTo');
    if (scrollTarget) {
      setTimeout(function() {
        var el = document.querySelector('[data-component="' + scrollTarget + '"]');
        if (el) {
          window.scrollTo(0, el.offsetTop - 60);
        }
      }, 300);
    }
  });
})();
