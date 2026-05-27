// Lista de logos de clientes (actualizar al agregar/quitar archivos en images/clientes/)
const CLIENT_LOGOS = [
  'images/clientes/logotp.png',
  'images/clientes/logo.webp'
];

function renderClientLogos() {
  const containers = document.querySelectorAll('.client-logos-container');
  if (!containers.length) return;

  const count = CLIENT_LOGOS.length;
  // Ajuste responsive de columnas según cantidad
  const mdCol = count <= 2 ? 6 : (count <= 3 ? 4 : 3);

  containers.forEach(container => {
    container.innerHTML = CLIENT_LOGOS.map(src => `
      <div class="col-6 col-md-${mdCol}">
        <div class="logo-item p-3">
          <img src="${src}" alt="Cliente" class="img-fluid d-block mx-auto" style="max-height:60px;width:auto;">
        </div>
      </div>
    `).join('');
  });
}

// Animación de contadores en la sección "Sobre nosotros"
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 1500;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

document.addEventListener('DOMContentLoaded', () => {
  renderClientLogos();
  animateCounters();
});
