const COMPONENTES = {};
let _ready = false;
const _queue = [];

function cuandoListo(fn) {
  if (_ready) { fn(); return; }
  _queue.push(fn);
}

const _secciones = [
  'navbar', 'hero', 'nosotros', 'pilares', 'servicios',
  'clientes', 'certificaciones', 'cta',
  'contactoCompact', 'contactoForm', 'footer'
];

async function _cargar() {
  for (const sec of _secciones) {
    COMPONENTES[sec] = {};
    let i = 1;
    while (true) {
      const key = i === 1 ? 'default' : (i === 2 ? 'variante2' : `variante${i}`);
      try {
        const res = await fetch(`/componentes/${sec}/${key}.html`);
        if (!res.ok) break;
        COMPONENTES[sec][key] = await res.text();
      } catch {
        break;
      }
      i++;
    }
  }
  _ready = true;
  _queue.forEach(fn => fn());
  _queue.length = 0;
}

function guardarSeleccion(componente, variante) {
  try { localStorage.setItem('sel-' + componente, variante); } catch {}
}

function leerSeleccion(componente) {
  try { return localStorage.getItem('sel-' + componente); } catch {}
  return null;
}

function obtenerVariante(componente) {
  const sel = leerSeleccion(componente);
  const comp = COMPONENTES[componente];
  if (!comp) return '';
  if (sel && comp[sel]) return comp[sel];
  return comp.default || '';
}

_cargar();
