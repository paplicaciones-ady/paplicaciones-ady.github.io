(function() {
  var suppressChange = false;
  var lastComponent = null;

  var labels = {
    default: 'Variante 1 (Default)',
    variante2: 'Variante 2',
    variante3: 'Variante 3',
    variante4: 'Variante 4',
    variante5: 'Variante 5'
  };

  var tabTitles = {
    navbar: 'Navbar',
    hero: 'Hero',
    nosotros: 'Nosotros',
    pilares: 'Pilares',
    servicios: 'Servicios',
    clientes: 'Clientes',
    certificaciones: 'Certificaciones',
    cta: 'CTA',
    contactoCompact: 'Contacto C.',
    contactoForm: 'Formulario',
    footer: 'Footer'
  };

  function fixPaths(html) {
    return html.replace(/src="images\//g, 'src="../images/')
               .replace(/url\('images\//g, "url('../images/")
               .replace(/url\("images\//g, 'url("../images/');
  }

  cuandoListo(function() {
    var compKeys = Object.keys(COMPONENTES);
    var tabsHtml = compKeys.map(function(key) {
      return '<li class="nav-item" role="presentation">' +
        '<button class="nav-link" id="tab-btn-' + key + '" data-bs-toggle="tab" data-bs-target="#tab-' + key + '" type="button" role="tab">' +
        (tabTitles[key] || key) + '</button></li>';
    }).join('');

    var panesHtml = compKeys.map(function(key) {
      var comp = COMPONENTES[key];
      var variantKeys = Object.keys(comp);
      var current = leerSeleccion(key) || 'default';

      var variantsHtml = variantKeys.map(function(vk) {
        var checked = vk === current ? 'checked' : '';
        return '<div class="var-card">' +
          '<div class="var-card-header d-flex align-items-center">' +
          '<input class="form-check-input" type="checkbox" id="chk-' + key + '-' + vk + '" ' + checked +
          ' data-comp="' + key + '" data-var="' + vk + '">' +
          '<label class="form-check-label fw-semibold" for="chk-' + key + '-' + vk + '">' + (labels[vk] || vk) + '</label>' +
          '</div>' +
          '<div class="preview-frame">' + fixPaths(comp[vk]) + '</div>' +
          '</div>';
      }).join('');

      return '<div class="tab-pane" id="tab-' + key + '" role="tabpanel">' + variantsHtml + '</div>';
    }).join('');

    document.getElementById('component-tabs').innerHTML = tabsHtml;
    document.getElementById('component-panes').innerHTML = panesHtml;

    var firstTab = new bootstrap.Tab(document.querySelector('#component-tabs .nav-link'));
    firstTab.show();

    document.getElementById('component-panes').addEventListener('change', function(e) {
      if (suppressChange) return;
      if (e.target.type === 'checkbox' && e.target.dataset.comp) {
        var comp = e.target.dataset.comp;
        var variant = e.target.dataset.var;

        suppressChange = true;
        document.querySelectorAll('[data-comp="' + comp + '"]').forEach(function(cb) {
          if (cb !== e.target) cb.checked = false;
        });
        suppressChange = false;

        if (e.target.checked) {
          lastComponent = comp;
          guardarSeleccion(comp, variant);
          recargarPreview();
        }
      }
    });
  });

  // --- Device + Zoom controls ---
  var zoom = 1;
  var deviceBase = 1200;
  var device = document.getElementById('iframeDevice');
  var iframe = document.getElementById('preview-iframe');

  document.querySelectorAll('[data-device]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelector('[data-device].active') && document.querySelector('[data-device].active').classList.remove('active');
      this.classList.add('active');
      deviceBase = parseInt(this.dataset.device);
      zoom = 1;
      aplicarZoom();
    });
  });

  function aplicarZoom() {
    iframe.style.transform = 'scale(' + zoom + ')';
    document.getElementById('zoom-label').textContent = Math.round(zoom * 100) + '%';
    actualizarFit();
  }

  document.getElementById('zoom-in').addEventListener('click', function() {
    zoom = Math.min(zoom + 0.25, 2);
    aplicarZoom();
  });

  document.getElementById('zoom-out').addEventListener('click', function() {
    zoom = Math.max(zoom - 0.25, 0.25);
    aplicarZoom();
  });

  function actualizarFit() {
    var container = document.querySelector('.iframe-container');
    var cw = container.clientWidth - 24;
    var ch = container.clientHeight - 24;
    var fit = Math.min(cw / deviceBase, ch / 700, 1);

    device.style.width = deviceBase + 'px';
    device.style.height = '700px';
    device.style.transform = 'scale(' + fit + ')';
  }

  function recargarPreview() {
    if (!iframe) return;
    var url = '../index.html?_t=' + Date.now();
    if (lastComponent) url += '&scrollTo=' + lastComponent;
    iframe.src = url;
  }

  actualizarFit();
})();
