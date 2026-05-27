/* =========================================================
   CATÁLOGO DE COMPONENTES
   Todas las variantes disponibles para cada sección.
   Una variante por defecto (default) más alternativas.
   ========================================================= */

const COMPONENTES = {

  // -------------------------------------------------------
  // NAVBAR
  // -------------------------------------------------------
  navbar: {
    default: `
      <header class="navbar navbar-expand-md fixed-top" style="background:var(--navbar-bg,#F2F2F2);box-shadow:0 1px 8px rgba(0,0,0,0.06);">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="#">
            <img src="images/logo/PNG/Logo Full Color Horizontal.png" alt="CSC" height="38" class="d-block" style="width:auto;">
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain-d">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain-d">
            <div class="d-flex gap-2 ms-auto">
              <a href="index.html" class="btn btn-outline-success btn-sm">Home</a>
              <a href="componentes/selector.html?componente=navbar" class="btn btn-outline-success btn-sm">Componentes</a>
              <a href="#" class="btn btn-outline-success btn-sm">Empleos</a>
              <a href="#" class="btn btn-outline-success btn-sm">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </header>`,

    variante2: `
      <header class="navbar navbar-expand-md fixed-top" style="background:var(--azul,#1A7AC8);box-shadow:0 2px 20px rgba(0,0,0,0.15);">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="#">
            <img src="images/logo/PNG/Logo Tipo Blanca Horizontal.png" alt="CSC" height="36" class="d-block" style="width:auto;">
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain-v2">
            <span class="navbar-toggler-icon" style="filter:invert(1);"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain-v2">
            <div class="d-flex gap-2 ms-auto">
              <a href="index.html" class="btn btn-outline-light btn-sm">Home</a>
              <a href="componentes/selector.html?componente=navbar" class="btn btn-outline-light btn-sm">Componentes</a>
              <a href="#" class="btn btn-outline-light btn-sm">Empleos</a>
              <a href="#" class="btn btn-outline-light btn-sm">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </header>`,

    variante3: `
      <header class="navbar navbar-expand-md fixed-top" style="background:#fff;box-shadow:0 1px 4px rgba(0,0,0,0.04);">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="#">
            <img src="images/logo/PNG/Logo Full Color Horizontal.png" alt="CSC" height="38" class="d-block" style="width:auto;">
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain-v3">
            <span class="navbar-toggler-icon" style="filter:invert(0.6);"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain-v3">
            <div class="d-flex gap-2 ms-auto">
              <a href="index.html" class="btn btn-outline-success btn-sm">Home</a>
              <a href="componentes/selector.html?componente=navbar" class="btn btn-outline-success btn-sm">Componentes</a>
              <a href="#" class="btn btn-outline-success btn-sm">Empleos</a>
              <a href="#" class="btn btn-outline-success btn-sm">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </header>`,

    variante4: `
      <header class="navbar navbar-expand-md fixed-top" style="background:rgba(255,255,255,0.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 1px 8px rgba(0,0,0,0.06);">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="#">
            <img src="images/logo/PNG/Logo Full Color Horizontal.png" alt="CSC" height="36" class="d-block" style="width:auto;">
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain-v4">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain-v4">
            <div class="d-flex gap-2 ms-auto">
              <a href="index.html" class="btn btn-outline-success btn-sm">Home</a>
              <a href="componentes/selector.html?componente=navbar" class="btn btn-outline-success btn-sm">Componentes</a>
              <a href="#" class="btn btn-outline-success btn-sm">Empleos</a>
              <a href="#" class="btn btn-outline-success btn-sm">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </header>`,

    variante5: `
      <header class="navbar navbar-expand-md fixed-top" style="background:var(--verde-oscuro,#3E9B61);box-shadow:0 2px 20px rgba(0,0,0,0.12);">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="#">
            <img src="images/logo/PNG/Logo Tipo Blanca Horizontal.png" alt="CSC" height="34" class="d-block" style="width:auto;">
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMain-v5">
            <span class="navbar-toggler-icon" style="filter:invert(1);"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain-v5">
            <div class="d-flex gap-2 ms-auto">
              <a href="index.html" class="btn btn-outline-light btn-sm">Home</a>
              <a href="componentes/selector.html?componente=navbar" class="btn btn-outline-light btn-sm">Componentes</a>
              <a href="#" class="btn btn-outline-light btn-sm">Empleos</a>
              <a href="#" class="btn btn-outline-light btn-sm">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </header>`
  },

  // -------------------------------------------------------
  // HERO
  // -------------------------------------------------------
  hero: {
    default: `
      <section class="hero d-flex align-items-center" style="min-height:100vh;padding-top:72px;background:linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.75)),url('images/hero.jpg.jpeg') center/cover no-repeat;position:relative;overflow:hidden;">
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 20% 80%,rgba(62,155,97,0.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 20%,rgba(240,127,68,0.08) 0%,transparent 50%);"></div>
        <div class="container text-center position-relative">
          <div style="margin-bottom:2rem;">
            <img src="images/logo/PNG/Isotipo Color.png" alt="Isotipo" height="52" class="d-block mx-auto" style="max-width:180px;height:auto;">
          </div>
          <blockquote style="font-size:clamp(1rem, 2.5vw, 1.35rem);font-weight:400;line-height:1.7;color:rgba(255,255,255,0.92);max-width:720px;margin:0 auto 2.5rem;animation:fadeUp 0.8s 0.4s both;padding:0 1rem;">
            "Creemos que la gesti&oacute;n debe ser simple, confiable y &uacute;til. Que la tecnolog&iacute;a debe habilitar el negocio, no complicarlo. Que los procesos deben mejorar siempre. Y que cuando colaboramos bien, el grupo entero gana."
          </blockquote>
          <a href="#nosotros" class="btn btn-outline-light btn-lg rounded-pill px-5" style="animation:fadeUp 0.8s 0.6s both;">Con&oacute;cenos ↓</a>
        </div>
      </section>`,

    variante2: `
      <section style="min-height:100vh;padding:72px 0 0;display:flex;flex-direction:column;background:linear-gradient(135deg,#f5f7fa 0%,#ebf0f5 100%);overflow:hidden;">
        <div style="flex:1;"></div>
        <div class="container" style="padding-bottom:0;">
          <div style="display:flex;align-items:flex-end;gap:clamp(20px, 4vw, 50px);">
            <div style="flex:1;min-width:0;padding-top:3rem;padding-bottom:clamp(1rem, 2vh, 2rem);">
              <h1 style="font-size:clamp(1.6rem, 4vw, 2.8rem);font-weight:700;color:#3a3a3a;line-height:1.2;margin-bottom:1rem;">Gesti&oacute;n simple, confiable y &uacute;til</h1>
              <p style="font-size:clamp(0.9rem, 1.5vw, 1.05rem);line-height:1.7;color:#666;margin-bottom:2rem;">Creemos en procesos que mejoran siempre, tecnolog&iacute;a que habilita el negocio y equipos que colaboran para que el grupo entero gane.</p>
              <a href="#nosotros" class="btn" style="background:#3a3a3a;color:#fff;border-radius:50px;padding:12px 40px;font-weight:700;">Con&oacute;cenos</a>
            </div>
            <div style="flex:0 1 35%;min-width:0;text-align:center;line-height:0;">
              <img src="images/elena/elena3-4.png" alt="Elena" style="display:block;width:100%;height:auto;filter:drop-shadow(0 20px 40px rgba(0,0,0,0.08));">
            </div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section class="hero3" style="position:relative;min-height:100vh;padding:72px 0 0;display:flex;flex-direction:column;background:linear-gradient(135deg,#f5f7fa 0%,#ebf0f5 100%);overflow:hidden;">
        <div style="position:absolute;top:-10%;right:-5%;width:55%;height:130%;background:url('images/elena/elena3-4.png') center center / contain no-repeat;filter:blur(70px);opacity:0.25;pointer-events:none;z-index:0;"></div>
        <div style="flex:1;"></div>
        <div class="container" style="position:relative;z-index:1;padding-bottom:0;">
          <div style="display:flex;align-items:flex-end;gap:clamp(20px, 4vw, 50px);">
            <div style="flex:1;min-width:0;padding-top:3rem;padding-bottom:clamp(1rem, 2vh, 2rem);">
              <h1 style="font-size:clamp(1.6rem, 4vw, 2.8rem);font-weight:700;color:#3a3a3a;line-height:1.2;margin-bottom:1rem;">Gesti&oacute;n simple, confiable y &uacute;til</h1>
              <p style="font-size:clamp(0.9rem, 1.5vw, 1.05rem);line-height:1.7;color:#666;margin-bottom:2rem;">Creemos en procesos que mejoran siempre, tecnolog&iacute;a que habilita el negocio y equipos que colaboran para que el grupo entero gane.</p>
              <a href="#nosotros" class="btn" style="background:#3a3a3a;color:#fff;border-radius:50px;padding:12px 40px;font-weight:700;">Con&oacute;cenos</a>
            </div>
            <div style="flex:0 1 35%;min-width:0;text-align:center;line-height:0;">
              <img src="images/elena/elena3-4.png" alt="Elena" style="display:block;width:100%;height:auto;filter:drop-shadow(0 20px 40px rgba(0,0,0,0.08));position:relative;z-index:2;">
            </div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="min-height:100vh;padding:72px 0 0;display:flex;flex-direction:column;position:relative;overflow:hidden;">
        <div style="position:absolute;inset:0;background:url('images/hero.jpg.jpeg') center/cover no-repeat;filter:blur(6px);transform:scale(1.08);"></div>
        <div style="position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.75));"></div>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 20% 80%,rgba(62,155,97,0.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 20%,rgba(240,127,68,0.08) 0%,transparent 50%);"></div>
        <div style="flex:1;"></div>
        <div class="container position-relative" style="z-index:1;padding-bottom:0;">
          <div style="display:flex;align-items:flex-end;gap:clamp(20px, 4vw, 50px);">
            <div style="flex:1;min-width:0;padding-top:3rem;padding-bottom:clamp(1rem, 2vh, 2rem);">
              <h1 style="font-size:clamp(1.6rem, 4vw, 2.8rem);font-weight:700;color:#fff;line-height:1.2;margin-bottom:1rem;">Gesti&oacute;n simple, confiable y &uacute;til</h1>
              <p style="font-size:clamp(0.9rem, 1.5vw, 1.05rem);line-height:1.7;color:rgba(255,255,255,0.85);margin-bottom:2rem;">Creemos en procesos que mejoran siempre, tecnolog&iacute;a que habilita el negocio y equipos que colaboran para que el grupo entero gane.</p>
              <a href="#nosotros" class="btn btn-outline-light btn-lg rounded-pill px-5" style="font-weight:700;">Con&oacute;cenos ↓</a>
            </div>
            <div style="flex:0 1 35%;min-width:0;text-align:center;line-height:0;">
              <img src="images/elena/elena3-4.png" alt="Elena" style="display:block;width:100%;height:auto;filter:drop-shadow(0 20px 40px rgba(0,0,0,0.4));">
            </div>
          </div>
        </div>
      </section>`,

    variante5: `
      <section style="min-height:100vh;padding:72px 0 0;display:flex;flex-direction:column;position:relative;overflow:hidden;">
        <div style="position:absolute;inset:0;background:url('images/hero.jpg.jpeg') center/cover no-repeat;filter:blur(3px);transform:scale(1.04);"></div>
        <div style="position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,0.50),rgba(0,0,0,0.70));"></div>
        <div style="flex:1;"></div>
        <div class="container position-relative" style="z-index:1;padding-bottom:0;">
          <div style="display:flex;align-items:flex-end;gap:clamp(20px, 4vw, 50px);">
            <div style="flex:1;min-width:0;padding-top:3rem;padding-bottom:clamp(1rem, 2vh, 2rem);">
              <h1 style="font-size:clamp(1.6rem, 4vw, 2.8rem);font-weight:700;color:#fff;line-height:1.2;margin-bottom:1rem;">Gesti&oacute;n simple, confiable y &uacute;til</h1>
              <p style="font-size:clamp(0.9rem, 1.5vw, 1.05rem);line-height:1.7;color:rgba(255,255,255,0.85);margin-bottom:2rem;">Creemos en procesos que mejoran siempre, tecnolog&iacute;a que habilita el negocio y equipos que colaboran para que el grupo entero gane.</p>
              <a href="#nosotros" class="btn btn-outline-light btn-lg rounded-pill px-5" style="font-weight:700;">Con&oacute;cenos ↓</a>
            </div>
            <div style="flex:0 1 35%;min-width:0;text-align:center;line-height:0;">
              <img src="images/elena/elena3-4.png" alt="Elena" style="display:block;width:100%;height:auto;filter:drop-shadow(0 20px 40px rgba(0,0,0,0.3));">
            </div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // SOBRE NOSOTROS
  // -------------------------------------------------------
  nosotros: {
    default: `
      <section class="section" id="nosotros" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Sobre nosotros</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Qui&eacute;nes somos</h2>
          </div>
          <div class="row g-5 align-items-center">
            <div class="col-lg-6">
              <p style="font-size:1.05rem;line-height:1.7;color:var(--gris,#616160);">Somos un centro de servicios compartidos dise&ntilde;ado para consolidar, optimizar y transformar la gesti&oacute;n administrativa y operativa de las empresas del grupo.</p>
              <p style="font-size:1.05rem;line-height:1.7;color:var(--gris,#616160);">Integramos procesos, tecnolog&iacute;a y talento para liberar el potencial de cada negocio.</p>
            </div>
            <div class="col-lg-6">
              <div class="row g-3">
                <div class="col-4"><div class="stat-card text-center p-4" style="background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-top:4px solid var(--verde-oscuro,#3E9B61);"><span class="stat-number" data-count="15" style="display:block;font-size:2.8rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;margin-bottom:.5rem;">0</span><span style="font-size:.75rem;font-weight:700;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">a&ntilde;os</span></div></div>
                <div class="col-4"><div class="stat-card text-center p-4" style="background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-top:4px solid var(--verde-oscuro,#3E9B61);"><span class="stat-number" data-count="200" style="display:block;font-size:2.8rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;margin-bottom:.5rem;">0</span><span style="font-size:.75rem;font-weight:700;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">colaboradores</span></div></div>
                <div class="col-4"><div class="stat-card text-center p-4" style="background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-top:4px solid var(--verde-oscuro,#3E9B61);"><span class="stat-number" data-count="8" style="display:block;font-size:2.8rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;margin-bottom:.5rem;">0</span><span style="font-size:.75rem;font-weight:700;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">empresas</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:80px 0;background:#f7f7f7;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#aaa;margin-bottom:.75rem;">Sobre nosotros</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Qui&eacute;nes somos</h2>
          </div>
          <div class="row g-5 align-items-center">
            <div class="col-lg-7">
              <p style="font-size:1.05rem;line-height:1.8;color:#666;">Somos un equipo dise&ntilde;ado para consolidar, optimizar y transformar la gesti&oacute;n administrativa y operativa de las empresas del grupo.</p>
              <p style="font-size:1.05rem;line-height:1.8;color:#666;">Integramos procesos, tecnolog&iacute;a y talento para liberar el potencial de cada negocio.</p>
            </div>
            <div class="col-lg-5">
              <div style="display:flex;gap:40px;justify-content:center;">
                <div style="text-align:center;"><span style="display:block;font-size:2.4rem;font-weight:800;color:#3a3a3a;line-height:1;">15</span><span style="font-size:.75rem;text-transform:uppercase;letter-spacing:1px;color:#999;">a&ntilde;os</span></div>
                <div style="text-align:center;"><span style="display:block;font-size:2.4rem;font-weight:800;color:#3a3a3a;line-height:1;">200</span><span style="font-size:.75rem;text-transform:uppercase;letter-spacing:1px;color:#999;">colaboradores</span></div>
                <div style="text-align:center;"><span style="display:block;font-size:2.4rem;font-weight:800;color:#3a3a3a;line-height:1;">8</span><span style="font-size:.75rem;text-transform:uppercase;letter-spacing:1px;color:#999;">empresas</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--verde-oscuro,#3E9B61);margin-bottom:.75rem;">Sobre nosotros</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Qui&eacute;nes somos</h2>
          </div>
          <div class="row g-5 align-items-center">
            <div class="col-lg-5">
              <div style="background:linear-gradient(135deg,var(--azul,#1A7AC8),#0f3d66);border-radius:20px;padding:3rem 2rem;color:#fff;">
                <div style="font-size:3rem;margin-bottom:1rem;line-height:1;">🎯</div>
                <p style="font-size:1.1rem;line-height:1.7;margin:0;font-style:italic;">"Integramos procesos, tecnolog&iacute;a y talento para liberar el potencial de cada negocio."</p>
              </div>
            </div>
            <div class="col-lg-7">
              <p style="font-size:1.05rem;line-height:1.7;color:var(--gris,#616160);">Somos un centro de servicios compartidos dise&ntilde;ado para consolidar, optimizar y transformar la gesti&oacute;n administrativa y operativa de las empresas del grupo.</p>
              <div class="row g-3 mt-4">
                <div class="col-4"><div class="text-center p-3" style="background:#f5f7fa;border-radius:12px;"><span style="display:block;font-size:2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">15+</span><span style="font-size:.75rem;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">a&ntilde;os</span></div></div>
                <div class="col-4"><div class="text-center p-3" style="background:#f5f7fa;border-radius:12px;"><span style="display:block;font-size:2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">200+</span><span style="font-size:.75rem;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">colaboradores</span></div></div>
                <div class="col-4"><div class="text-center p-3" style="background:#f5f7fa;border-radius:12px;"><span style="display:block;font-size:2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">8</span><span style="font-size:.75rem;color:var(--gris,#616160);text-transform:uppercase;letter-spacing:1px;">empresas</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="padding:80px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#bbb;margin-bottom:.75rem;">Sobre nosotros</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Qui&eacute;nes somos</h2>
          </div>
          <div style="max-width:800px;margin:0 auto;">
            <p style="font-size:1.05rem;line-height:1.8;color:#666;text-align:center;">Somos un centro de servicios compartidos que consolida, optimiza y transforma la gesti&oacute;n administrativa y operativa de las empresas del grupo. Integramos procesos, tecnolog&iacute;a y talento para liberar el potencial de cada negocio.</p>
            <div style="display:flex;gap:30px;justify-content:center;margin-top:2.5rem;flex-wrap:wrap;">
              <div style="text-align:center;padding:1.5rem 2rem;border-radius:16px;background:linear-gradient(135deg,#f5f7fa,#fff);box-shadow:0 4px 20px rgba(0,0,0,0.05);flex:0 1 180px;"><span style="display:block;font-size:2.2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">15+</span><span style="font-size:.7rem;text-transform:uppercase;letter-spacing:1px;color:#999;">a&ntilde;os</span></div>
              <div style="text-align:center;padding:1.5rem 2rem;border-radius:16px;background:linear-gradient(135deg,#f5f7fa,#fff);box-shadow:0 4px 20px rgba(0,0,0,0.05);flex:0 1 180px;"><span style="display:block;font-size:2.2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">200+</span><span style="font-size:.7rem;text-transform:uppercase;letter-spacing:1px;color:#999;">colaboradores</span></div>
              <div style="text-align:center;padding:1.5rem 2rem;border-radius:16px;background:linear-gradient(135deg,#f5f7fa,#fff);box-shadow:0 4px 20px rgba(0,0,0,0.05);flex:0 1 180px;"><span style="display:block;font-size:2.2rem;font-weight:800;color:var(--azul,#1A7AC8);line-height:1;">8</span><span style="font-size:.7rem;text-transform:uppercase;letter-spacing:1px;color:#999;">empresas</span></div>
            </div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // PILARES ESTRATÉGICOS
  // -------------------------------------------------------
  pilares: {
    default: `
      <section class="section bg-dark-blue" style="padding:100px 0;background:var(--azul,#1A7AC8);">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--verde-claro,#45A662);margin-bottom:.75rem;">Nuestra base</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#fff;">Pilares estrat&eacute;gicos</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-4"><div class="pilar-card h-100" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1.25rem;">⚙️</div><h3 style="font-size:1.3rem;font-weight:700;color:#fff;margin-bottom:1.25rem;">Excelencia operativa</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Procesos confiables y estandarizados</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Reducci&oacute;n de errores y reprocesos</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Cumplimiento normativo garantizado</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Mayor eficiencia en costos</li></ul></div></div>
            <div class="col-md-4"><div class="pilar-card h-100" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1.25rem;">🤝</div><h3 style="font-size:1.3rem;font-weight:700;color:#fff;margin-bottom:1.25rem;">Experiencia del cliente</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Servicios &aacute;giles y claros</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Tiempos de respuesta &oacute;ptimos</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Soluciones orientadas al negocio</li></ul></div></div>
            <div class="col-md-4"><div class="pilar-card h-100" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1.25rem;">🚀</div><h3 style="font-size:1.3rem;font-weight:700;color:#fff;margin-bottom:1.25rem;">Transformaci&oacute;n organizacional</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Digitalizaci&oacute;n de procesos</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Proyectos de mejora continua</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Decisiones basadas en datos</li><li style="padding-left:1.25rem;margin-bottom:.5rem;color:rgba(255,255,255,0.8);">Mayor productividad del grupo</li></ul></div></div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:80px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#aaa;margin-bottom:.75rem;">Nuestra base</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Pilares estrat&eacute;gicos</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-4"><div style="background:#fff;border-radius:16px;padding:2rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.6rem;margin-bottom:1rem;">⚙️</div><h3 style="font-size:1.1rem;font-weight:700;color:#3a3a3a;margin-bottom:1rem;">Excelencia operativa</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Procesos confiables y estandarizados</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Reducci&oacute;n de errores y reprocesos</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Cumplimiento normativo garantizado</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Mayor eficiencia en costos</li></ul></div></div>
            <div class="col-md-4"><div style="background:#fff;border-radius:16px;padding:2rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.6rem;margin-bottom:1rem;">🤝</div><h3 style="font-size:1.1rem;font-weight:700;color:#3a3a3a;margin-bottom:1rem;">Experiencia del cliente</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Servicios &aacute;giles y claros</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Tiempos de respuesta &oacute;ptimos</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Soluciones orientadas al negocio</li></ul></div></div>
            <div class="col-md-4"><div style="background:#fff;border-radius:16px;padding:2rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.6rem;margin-bottom:1rem;">🚀</div><h3 style="font-size:1.1rem;font-weight:700;color:#3a3a3a;margin-bottom:1rem;">Transformaci&oacute;n organizacional</h3><ul style="list-style:none;padding:0;margin:0;"><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Digitalizaci&oacute;n de procesos</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Proyectos de mejora continua</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Decisiones basadas en datos</li><li style="padding-left:1.25rem;margin-bottom:.4rem;color:#777;font-size:.9rem;">Mayor productividad del grupo</li></ul></div></div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section style="padding:80px 0;background:var(--azul,#1A7AC8);">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--verde-claro,#45A662);margin-bottom:.75rem;">Nuestra base</span>
            <h2 style="font-size:2rem;font-weight:700;color:#fff;">Pilares estrat&eacute;gicos</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-4"><div style="background:rgba(255,255,255,0.08);border-radius:20px;padding:2.5rem 1.5rem;text-align:center;backdrop-filter:blur(4px);"><div style="font-size:2.2rem;margin-bottom:1rem;color:var(--verde-claro,#45A662);">⚙️</div><h3 style="font-size:1.2rem;font-weight:700;color:#fff;margin-bottom:.75rem;">Excelencia operativa</h3><p style="font-size:.9rem;color:rgba(255,255,255,0.75);margin:0;">Procesos confiables y estandarizados que reducen errores y garantizan cumplimiento normativo.</p></div></div>
            <div class="col-md-4"><div style="background:rgba(255,255,255,0.08);border-radius:20px;padding:2.5rem 1.5rem;text-align:center;backdrop-filter:blur(4px);"><div style="font-size:2.2rem;margin-bottom:1rem;color:var(--verde-claro,#45A662);">🤝</div><h3 style="font-size:1.2rem;font-weight:700;color:#fff;margin-bottom:.75rem;">Experiencia del cliente</h3><p style="font-size:.9rem;color:rgba(255,255,255,0.75);margin:0;">Servicios &aacute;giles con tiempos de respuesta &oacute;ptimos y soluciones orientadas al negocio.</p></div></div>
            <div class="col-md-4"><div style="background:rgba(255,255,255,0.08);border-radius:20px;padding:2.5rem 1.5rem;text-align:center;backdrop-filter:blur(4px);"><div style="font-size:2.2rem;margin-bottom:1rem;color:var(--verde-claro,#45A662);">🚀</div><h3 style="font-size:1.2rem;font-weight:700;color:#fff;margin-bottom:.75rem;">Transformaci&oacute;n</h3><p style="font-size:.9rem;color:rgba(255,255,255,0.75);margin:0;">Digitalizaci&oacute;n de procesos, mejora continua y decisiones basadas en datos.</p></div></div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="padding:80px 0;background:#fff;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#ccc;margin-bottom:.5rem;">Pilares</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Nuestra base estrat&eacute;gica</h2>
          </div>
          <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap;">
            <div style="flex:1;min-width:220px;max-width:320px;padding:2rem 1.5rem;border:1px solid #eee;border-radius:12px;text-align:center;"><div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--verde-claro,#45A662),var(--verde-oscuro,#3E9B61));display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;font-size:1.5rem;color:#fff;">⚙️</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Excelencia operativa</h3><p style="font-size:.85rem;color:#888;margin:0;">Procesos confiables y estandarizados con reducci&oacute;n de errores.</p></div>
            <div style="flex:1;min-width:220px;max-width:320px;padding:2rem 1.5rem;border:1px solid #eee;border-radius:12px;text-align:center;"><div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--verde-claro,#45A662),var(--verde-oscuro,#3E9B61));display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;font-size:1.5rem;color:#fff;">🤝</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Experiencia del cliente</h3><p style="font-size:.85rem;color:#888;margin:0;">Servicios &aacute;giles orientados al negocio.</p></div>
            <div style="flex:1;min-width:220px;max-width:320px;padding:2rem 1.5rem;border:1px solid #eee;border-radius:12px;text-align:center;"><div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--verde-claro,#45A662),var(--verde-oscuro,#3E9B61));display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;font-size:1.5rem;color:#fff;">🚀</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Transformaci&oacute;n</h3><p style="font-size:.85rem;color:#888;margin:0;">Digitalizaci&oacute;n y mejora continua.</p></div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // SERVICIOS
  // -------------------------------------------------------
  servicios: {
    default: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Qu&eacute; ofrecemos</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Servicios y soluciones</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">📊</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Gesti&oacute;n contable y financiera</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">Procesos contables estandarizados, reporting financiero y cierres contables confiables.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">👥</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Administraci&oacute;n de personal</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">N&oacute;mina, gesti&oacute;n de talento, desarrollo organizacional y bienestar laboral.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">💻</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Tecnolog&iacute;a e innovaci&oacute;n</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">Infraestructura TI, soporte t&eacute;cnico, transformaci&oacute;n digital y ciberseguridad.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">⚖️</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Legal y cumplimiento</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">Asesor&iacute;a jur&iacute;dica, gesti&oacute;n regulatoria y gobierno corporativo.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">📋</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Compras y proveedores</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">Gesti&oacute;n centralizada de compras, contrataciones y relaci&oacute;n con proveedores.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border:1px solid #dee2e6;border-radius:12px;padding:2rem 1.5rem;"><div style="font-size:2rem;margin-bottom:1rem;">🎯</div><h3 style="font-size:1.1rem;font-weight:700;color:#2d2d2d;margin-bottom:.75rem;">Atenci&oacute;n al cliente B2B</h3><p style="font-size:.95rem;color:var(--gris,#616160);margin:0;">Mesas de servicio, centro de contacto y soporte especializado multicanales.</p></div></div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:80px 0;background:#f7f7f7;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#aaa;margin-bottom:.75rem;">Qu&eacute; ofrecemos</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Servicios y soluciones</h2>
          </div>
          <div class="row g-3">
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">📊</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Gesti&oacute;n contable</h3><p style="font-size:.9rem;color:#888;margin:0;">Procesos contables estandarizados y reporting financiero.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">👥</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Administraci&oacute;n de personal</h3><p style="font-size:.9rem;color:#888;margin:0;">N&oacute;mina, gesti&oacute;n de talento y bienestar laboral.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">💻</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Tecnolog&iacute;a</h3><p style="font-size:.9rem;color:#888;margin:0;">Infraestructura TI, transformaci&oacute;n digital y ciberseguridad.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">⚖️</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Legal</h3><p style="font-size:.9rem;color:#888;margin:0;">Asesor&iacute;a jur&iacute;dica y gobierno corporativo.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">📋</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Compras</h3><p style="font-size:.9rem;color:#888;margin:0;">Gesti&oacute;n centralizada de compras y proveedores.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:#fff;border-radius:12px;padding:1.75rem 1.5rem;border:1px solid #eaeaea;"><div style="font-size:1.5rem;margin-bottom:.75rem;">🎯</div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.5rem;">Atenci&oacute;n B2B</h3><p style="font-size:.9rem;color:#888;margin:0;">Mesas de servicio y soporte multicanales.</p></div></div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section style="padding:80px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#aaa;margin-bottom:.75rem;">Servicios</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Nuestras soluciones</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">📊</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Gesti&oacute;n contable y financiera</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">Procesos contables estandarizados, reporting financiero y cierres confiables.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">👥</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Administraci&oacute;n de personal</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">N&oacute;mina, gesti&oacute;n de talento y desarrollo organizacional.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">💻</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Tecnolog&iacute;a e innovaci&oacute;n</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">Infraestructura TI, transformaci&oacute;n digital y ciberseguridad.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">⚖️</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Legal y cumplimiento</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">Asesor&iacute;a jur&iacute;dica y gesti&oacute;n regulatoria.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">📋</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Compras y proveedores</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">Gesti&oacute;n centralizada de compras y contrataciones.</p></div></div>
            <div class="col-md-6 col-lg-4"><div style="background:linear-gradient(135deg,#f5f7fa,#fff);border-radius:16px;padding:2rem 1.5rem;box-shadow:0 4px 16px rgba(0,0,0,0.04);"><div style="font-size:1.8rem;margin-bottom:1rem;">🎯</div><h3 style="font-size:1.05rem;font-weight:700;color:#2d2d2d;margin-bottom:.5rem;">Atenci&oacute;n al cliente B2B</h3><p style="font-size:.9rem;color:var(--gris,#616160);margin:0;">Mesas de servicio y soporte especializado multicanales.</p></div></div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="padding:80px 0;background:#f7f7f7;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Servicios</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">C&oacute;mo lo hacemos</h2>
          </div>
          <div class="row g-4">
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">📊</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Gesti&oacute;n contable</h3><p style="font-size:.85rem;color:#888;margin:0;">Procesos estandarizados, reporting y cierres confiables.</p></div></div></div>
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">👥</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Administraci&oacute;n de personal</h3><p style="font-size:.85rem;color:#888;margin:0;">N&oacute;mina, talento y bienestar laboral.</p></div></div></div>
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">💻</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Tecnolog&iacute;a</h3><p style="font-size:.85rem;color:#888;margin:0;">Infraestructura TI, transformaci&oacute;n digital y seguridad.</p></div></div></div>
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">⚖️</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Legal</h3><p style="font-size:.85rem;color:#888;margin:0;">Asesor&iacute;a jur&iacute;dica y gobierno corporativo.</p></div></div></div>
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">📋</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Compras</h3><p style="font-size:.85rem;color:#888;margin:0;">Gesti&oacute;n centralizada de compras y proveedores.</p></div></div></div>
            <div class="col-md-6"><div style="display:flex;gap:1rem;align-items:flex-start;background:#fff;border-radius:12px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,0.04);"><div style="font-size:1.6rem;flex-shrink:0;width:48px;text-align:center;">🎯</div><div><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Atenci&oacute;n B2B</h3><p style="font-size:.85rem;color:#888;margin:0;">Soporte multicanales y mesas de servicio.</p></div></div></div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // CLIENTES
  // -------------------------------------------------------
  clientes: {
    default: `
      <section class="section bg-light" style="padding:100px 0;background:#fafafa;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Conf&iacute;an en nosotros</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Nuestros clientes</h2>
          </div>
          <div class="row g-4 justify-content-center align-items-center">
            <div class="col-6 col-md-4 col-lg-3">
              <div class="logo-item p-3 text-center">
                <img src="images/clientes/logotp.png" alt="Cliente" class="img-fluid" style="max-height:60px;width:auto;">
              </div>
            </div>
            <div class="col-6 col-md-4 col-lg-3">
              <div class="logo-item p-3 text-center">
                <img src="images/clientes/logo.webp" alt="Cliente" class="img-fluid" style="max-height:60px;width:auto;">
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Conf&iacute;an en nosotros</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Nuestros clientes</h2>
            <p style="color:var(--gris,#616160);max-width:600px;margin:1rem auto 0;">Empresas que conf&iacute;an en nuestra gesti&oacute;n para transformar su administraci&oacute;n.</p>
          </div>
          <div class="d-flex flex-wrap justify-content-center gap-4">
            <div class="logo-item logo-item--bordered d-flex align-items-center justify-content-center" style="width:180px;height:90px;border-radius:12px;background:#fff;">
              <img src="images/clientes/logotp.png" alt="Cliente" class="img-fluid" style="max-height:50px;width:auto;">
            </div>
            <div class="logo-item logo-item--bordered d-flex align-items-center justify-content-center" style="width:180px;height:90px;border-radius:12px;background:#fff;">
              <img src="images/clientes/logo.webp" alt="Cliente" class="img-fluid" style="max-height:50px;width:auto;">
            </div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section class="section bg-light" style="padding:100px 0;background:linear-gradient(135deg,#f5f7fa 0%,#ebf0f5 100%);">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--verde-oscuro,#3E9B61);margin-bottom:.75rem;">Clientes</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Aliados estrat&eacute;gicos</h2>
          </div>
          <div class="row g-3 justify-content-center">
            <div class="col-6 col-md-3">
              <div style="background:#fff;border-radius:16px;padding:2rem 1rem;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.06);transition:transform .2s, box-shadow .2s;" onmouseover="this.style.boxShadow='0 8px 32px rgba(0,0,0,0.12)';this.style.transform='translateY(-4px)'" onmouseout="this.style.boxShadow='0 4px 20px rgba(0,0,0,0.06)';this.style.transform='translateY(0)'">
                <img src="images/clientes/logotp.png" alt="Cliente" class="img-fluid" style="max-height:48px;width:auto;">
              </div>
            </div>
            <div class="col-6 col-md-3">
              <div style="background:#fff;border-radius:16px;padding:2rem 1rem;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,0.06);transition:transform .2s, box-shadow .2s;" onmouseover="this.style.boxShadow='0 8px 32px rgba(0,0,0,0.12)';this.style.transform='translateY(-4px)'" onmouseout="this.style.boxShadow='0 4px 20px rgba(0,0,0,0.06)';this.style.transform='translateY(0)'">
                <img src="images/clientes/logo.webp" alt="Cliente" class="img-fluid" style="max-height:48px;width:auto;">
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="padding:80px 0;background:#fff;">
        <div class="container">
          <div class="d-flex flex-wrap justify-content-center align-items-center gap-4">
            <div style="flex:0 1 auto;padding:1rem 2rem;"><img src="images/clientes/logotp.png" alt="Cliente" style="max-height:36px;width:auto;opacity:.6;filter:grayscale(1);transition:opacity .3s,filter .3s;" onmouseover="this.style.opacity='1';this.style.filter='grayscale(0)'" onmouseout="this.style.opacity='.6';this.style.filter='grayscale(1)'"></div>
            <div style="flex:0 1 auto;padding:1rem 2rem;"><img src="images/clientes/logo.webp" alt="Cliente" style="max-height:36px;width:auto;opacity:.6;filter:grayscale(1);transition:opacity .3s,filter .3s;" onmouseover="this.style.opacity='1';this.style.filter='grayscale(0)'" onmouseout="this.style.opacity='.6';this.style.filter='grayscale(1)'"></div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // CERTIFICACIONES
  // -------------------------------------------------------
    certificaciones: {
    default: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Garant&iacute;a de calidad</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Certificaciones y aliados tecnol&oacute;gicos</h2>
          </div>
          <div class="row g-3 justify-content-center">
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">ISO 9001</div></div>
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">ISO 27001</div></div>
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">Partner A</div></div>
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">Partner B</div></div>
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">Partner C</div></div>
            <div class="col-4 col-md-2"><div class="logo-item logo-item--sm logo-item--bordered">Partner D</div></div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:60px 0;background:#f5f7fa;">
        <div class="container">
          <div class="text-center mb-4">
            <h2 style="font-size:1.8rem;font-weight:700;color:#3a3a3a;">Certificaciones</h2>
          </div>
          <div style="display:flex;gap:24px;justify-content:center;flex-wrap:wrap;">
            <div style="text-align:center;padding:1.5rem 2rem;background:#fff;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,0.04);flex:0 1 160px;"><span style="display:block;font-size:2.5rem;margin-bottom:.5rem;">🔒</span><span style="font-size:.8rem;font-weight:600;color:#555;">ISO 27001</span></div>
            <div style="text-align:center;padding:1.5rem 2rem;background:#fff;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,0.04);flex:0 1 160px;"><span style="display:block;font-size:2.5rem;margin-bottom:.5rem;">⚖️</span><span style="font-size:.8rem;font-weight:600;color:#555;">ISO 9001</span></div>
            <div style="text-align:center;padding:1.5rem 2rem;background:#fff;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,0.04);flex:0 1 160px;"><span style="display:block;font-size:2.5rem;margin-bottom:.5rem;">🌿</span><span style="font-size:.8rem;font-weight:600;color:#555;">ISO 14001</span></div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section style="padding:60px 0;">
        <div class="container">
          <div class="text-center mb-4">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--verde-oscuro,#3E9B61);margin-bottom:.5rem;">Calidad</span>
            <h2 style="font-size:1.6rem;font-weight:700;color:#3a3a3a;">Nuestras certificaciones</h2>
          </div>
          <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
            <div style="padding:.6rem 1.2rem;border:1px solid var(--verde-claro,#45A662);border-radius:100px;font-size:.85rem;font-weight:600;color:var(--verde-oscuro,#3E9B61);background:rgba(69,166,98,0.06);">ISO 27001:2022</div>
            <div style="padding:.6rem 1.2rem;border:1px solid var(--verde-claro,#45A662);border-radius:100px;font-size:.85rem;font-weight:600;color:var(--verde-oscuro,#3E9B61);background:rgba(69,166,98,0.06);">ISO 9001:2015</div>
            <div style="padding:.6rem 1.2rem;border:1px solid var(--verde-claro,#45A662);border-radius:100px;font-size:.85rem;font-weight:600;color:var(--verde-oscuro,#3E9B61);background:rgba(69,166,98,0.06);">ISO 14001:2015</div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // CTA
  // -------------------------------------------------------
  cta: {
    default: `
      <section style="padding:100px 0;text-align:center;background:linear-gradient(135deg,var(--azul,#1A7AC8) 0%,#0f3d66 100%);color:#fff;">
        <div class="container">
          <h2 style="font-size:2.2rem;font-weight:800;margin-bottom:1rem;">&iquest;Quieres hacer parte de nuestro equipo?</h2>
          <p style="font-size:1.1rem;color:rgba(255,255,255,0.75);max-width:600px;margin:0 auto 2rem;">Buscamos talento comprometido con la colaboraci&oacute;n, la mejora continua y el impacto real.</p>
          <a href="#" class="btn" style="background:var(--naranja,#F07F44);color:#fff;border-radius:50px;padding:16px 40px;font-size:1.1rem;font-weight:800;border:2px solid var(--naranja,#F07F44);">&Uacute;nete a nuestro equipo</a>
        </div>
      </section>`,

    variante2: `
      <section style="padding:80px 0;text-align:center;background:#fff;">
        <div class="container">
          <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;margin-bottom:1rem;">&iquest;Quieres hacer parte de nuestro equipo?</h2>
          <p style="color:#888;max-width:500px;margin:0 auto 2rem;">Buscamos talento comprometido con la colaboraci&oacute;n, la mejora continua y el impacto real.</p>
          <a href="#" class="btn" style="background:#3a3a3a;color:#fff;border-radius:50px;padding:12px 40px;font-weight:700;font-size:.95rem;">&Uacute;nete a nuestro equipo</a>
        </div>
      </section>`,

    variante3: `
      <section style="padding:60px 0;background:linear-gradient(135deg,var(--azul,#1A7AC8),#0f3d66);text-align:center;">
        <div class="container">
          <h2 style="font-size:2rem;font-weight:700;color:#fff;margin-bottom:.75rem;">Forma parte de nuestro equipo</h2>
          <p style="font-size:1rem;color:rgba(255,255,255,0.8);max-width:600px;margin:0 auto 1.5rem;">Buscamos talento comprometido con la excelencia y la transformaci&oacute;n.</p>
          <a href="#" class="btn btn-lg" style="background:#fff;color:var(--azul,#1A7AC8);font-weight:700;border-radius:50px;padding:.6rem 2rem;">Ver vacantes</a>
        </div>
      </section>`,

    variante4: `
      <section style="padding:60px 0;text-align:center;">
        <div class="container">
          <div style="max-width:700px;margin:0 auto;padding:3rem;border-radius:24px;background:linear-gradient(135deg,#f5f7fa,#fff);box-shadow:0 8px 32px rgba(0,0,0,0.06);">
            <h2 style="font-size:1.8rem;font-weight:700;color:#3a3a3a;margin-bottom:.75rem;">¿Listo para tu pr&oacute;ximo desaf&iacute;o?</h2>
            <p style="font-size:.95rem;color:#888;margin-bottom:1.5rem;">&Uacute;nete a un equipo que impulsa tu crecimiento profesional.</p>
            <a href="#" class="btn btn-lg" style="background:var(--verde-oscuro,#3E9B61);color:#fff;font-weight:700;border-radius:50px;padding:.6rem 2rem;">Postular ahora</a>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // CONTACTO COMPACTO
  // -------------------------------------------------------
  contactoCompact: {
    default: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Comun&iacute;cate con nosotros</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Contacto y ubicaci&oacute;n</h2>
          </div>
          <div class="row g-4 justify-content-center">
            <div class="col-sm-6 col-lg-3"><div style="padding:1.5rem;background:#fafafa;border-radius:12px;border-left:4px solid var(--verde-oscuro,#3E9B61);"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--naranja,#F07F44);margin-bottom:.5rem;">Direcci&oacute;n</span><p style="font-size:1rem;font-weight:600;color:#2d2d2d;margin:0;line-height:1.5;">Cra. 12 # 34-56,<br>Medell&iacute;n, Colombia</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1.5rem;background:#fafafa;border-radius:12px;border-left:4px solid var(--verde-oscuro,#3E9B61);"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--naranja,#F07F44);margin-bottom:.5rem;">Tel&eacute;fono</span><p style="font-size:1rem;font-weight:600;color:#2d2d2d;margin:0;">+57 (604) 000 00 00</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1.5rem;background:#fafafa;border-radius:12px;border-left:4px solid var(--verde-oscuro,#3E9B61);"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--naranja,#F07F44);margin-bottom:.5rem;">Correo</span><p style="font-size:1rem;font-weight:600;color:#2d2d2d;margin:0;">contacto@csc-ejemplo.com</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1.5rem;background:#fafafa;border-radius:12px;border-left:4px solid var(--verde-oscuro,#3E9B61);"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--naranja,#F07F44);margin-bottom:.5rem;">Horario</span><p style="font-size:1rem;font-weight:600;color:#2d2d2d;margin:0;">Lun - Vie, 7:30 a.m. - 5:30 p.m.</p></div></div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:80px 0;background:#f7f7f7;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#aaa;margin-bottom:.75rem;">Comun&iacute;cate con nosotros</span>
            <h2 style="font-size:2rem;font-weight:700;color:#3a3a3a;">Contacto y ubicaci&oacute;n</h2>
          </div>
          <div class="row g-4 justify-content-center">
            <div class="col-sm-6 col-lg-3"><div style="padding:1rem;background:#fff;border-radius:12px;border-left:3px solid #ccc;"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#aaa;margin-bottom:.5rem;">Direcci&oacute;n</span><p style="font-size:.95rem;font-weight:600;color:#3a3a3a;margin:0;">Cra. 12 # 34-56,<br>Medell&iacute;n, Colombia</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1rem;background:#fff;border-radius:12px;border-left:3px solid #ccc;"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#aaa;margin-bottom:.5rem;">Tel&eacute;fono</span><p style="font-size:.95rem;font-weight:600;color:#3a3a3a;margin:0;">+57 (604) 000 00 00</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1rem;background:#fff;border-radius:12px;border-left:3px solid #ccc;"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#aaa;margin-bottom:.5rem;">Correo</span><p style="font-size:.95rem;font-weight:600;color:#3a3a3a;margin:0;">contacto@csc-ejemplo.com</p></div></div>
            <div class="col-sm-6 col-lg-3"><div style="padding:1rem;background:#fff;border-radius:12px;border-left:3px solid #ccc;"><span style="display:block;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#aaa;margin-bottom:.5rem;">Horario</span><p style="font-size:.95rem;font-weight:600;color:#3a3a3a;margin:0;">Lun - Vie, 7:30 a.m. - 5:30 p.m.</p></div></div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section style="padding:80px 0;background:var(--azul,#1A7AC8);">
        <div class="container">
          <div class="row g-5 align-items-center">
            <div class="col-lg-5">
              <h2 style="font-size:2rem;font-weight:700;color:#fff;margin-bottom:1rem;">Conversemos</h2>
              <p style="font-size:1rem;color:rgba(255,255,255,0.85);margin-bottom:1.5rem;">Estamos listos para escuchar tus ideas y contarte m&aacute;s sobre nosotros.</p>
              <div style="color:rgba(255,255,255,0.8);font-size:.9rem;"><div style="margin-bottom:.5rem;">📞 +54 11 5555-0000</div><div style="margin-bottom:.5rem;">✉️ contacto@csc.com.ar</div><div>📍 Buenos Aires, Argentina</div></div>
            </div>
            <div class="col-lg-7">
              <form style="background:rgba(255,255,255,0.1);backdrop-filter:blur(8px);border-radius:20px;padding:2rem;">
                <div class="row g-3">
                  <div class="col-6"><input class="form-control bg-transparent text-white border-light" placeholder="Nombre" style="font-size:.9rem;"></div>
                  <div class="col-6"><input class="form-control bg-transparent text-white border-light" placeholder="Email" style="font-size:.9rem;"></div>
                  <div class="col-12"><textarea class="form-control bg-transparent text-white border-light" placeholder="Mensaje" rows="3" style="font-size:.9rem;"></textarea></div>
                  <div class="col-12"><button class="btn" style="background:#fff;color:var(--azul,#1A7AC8);font-weight:700;border-radius:8px;padding:.5rem 2rem;">Enviar</button></div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>`,

    variante4: `
      <section style="padding:60px 0;">
        <div class="container">
          <div style="display:flex;gap:30px;justify-content:center;flex-wrap:wrap;">
            <div style="flex:1;min-width:260px;max-width:380px;padding:2rem;border:1px solid #eee;border-radius:16px;text-align:center;"><span style="display:block;font-size:2rem;margin-bottom:.5rem;">📞</span><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Tel&eacute;fono</h3><p style="font-size:.85rem;color:#888;margin:0;">+54 11 5555-0000</p></div>
            <div style="flex:1;min-width:260px;max-width:380px;padding:2rem;border:1px solid #eee;border-radius:16px;text-align:center;"><span style="display:block;font-size:2rem;margin-bottom:.5rem;">✉️</span><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Email</h3><p style="font-size:.85rem;color:#888;margin:0;">contacto@csc.com.ar</p></div>
            <div style="flex:1;min-width:260px;max-width:380px;padding:2rem;border:1px solid #eee;border-radius:16px;text-align:center;"><span style="display:block;font-size:2rem;margin-bottom:.5rem;">📍</span><h3 style="font-size:1rem;font-weight:700;color:#3a3a3a;margin-bottom:.25rem;">Ubicaci&oacute;n</h3><p style="font-size:.85rem;color:#888;margin:0;">Buenos Aires, Argentina</p></div>
          </div>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // CONTACTO FORMULARIO
  // -------------------------------------------------------
  contactoForm: {
    default: `
      <section class="section" style="padding:100px 0;">
        <div class="container">
          <div class="text-center mb-5">
            <span style="display:inline-block;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--naranja,#F07F44);margin-bottom:.75rem;">Escr&iacute;benos</span>
            <h2 style="font-size:2.2rem;font-weight:800;color:#2d2d2d;">Contacto</h2>
          </div>
          <div class="row justify-content-center">
            <div class="col-lg-8">
              <form style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;">
                <div style="grid-column:1/-1;"><label style="display:block;font-size:.85rem;font-weight:600;color:#2d2d2d;margin-bottom:.25rem;">Nombre</label><input type="text" class="form-control" placeholder="Tu nombre" disabled></div>
                <div><label style="display:block;font-size:.85rem;font-weight:600;color:#2d2d2d;margin-bottom:.25rem;">Correo</label><input type="email" class="form-control" placeholder="tu@correo.com" disabled></div>
                <div><label style="display:block;font-size:.85rem;font-weight:600;color:#2d2d2d;margin-bottom:.25rem;">Tel&eacute;fono</label><input type="tel" class="form-control" placeholder="+57" disabled></div>
                <div style="grid-column:1/-1;"><label style="display:block;font-size:.85rem;font-weight:600;color:#2d2d2d;margin-bottom:.25rem;">Mensaje</label><textarea class="form-control" rows="4" placeholder="Tu mensaje..." disabled></textarea></div>
                <div style="grid-column:1/-1;text-align:center;"><button class="btn" style="background:var(--verde-oscuro,#3E9B61);color:#fff;padding:12px 48px;font-weight:700;border-radius:8px;border:none;" disabled>Enviar</button></div>
              </form>
            </div>
          </div>
        </div>
      </section>`,

    variante2: `
      <section style="padding:60px 0;background:#f5f7fa;">
        <div class="container">
          <div class="row g-4 justify-content-center">
            <div class="col-md-8 col-lg-6">
              <div style="background:#fff;border-radius:20px;padding:2.5rem;box-shadow:0 4px 20px rgba(0,0,0,0.04);">
                <h2 style="font-size:1.6rem;font-weight:700;color:#3a3a3a;text-align:center;margin-bottom:1.5rem;">Escribinos</h2>
                <form>
                  <div class="row g-3">
                    <div class="col-6"><input class="form-control" placeholder="Nombre" style="font-size:.9rem;padding:.6rem .9rem;"></div>
                    <div class="col-6"><input class="form-control" placeholder="Email" style="font-size:.9rem;padding:.6rem .9rem;"></div>
                    <div class="col-12"><input class="form-control" placeholder="Asunto" style="font-size:.9rem;padding:.6rem .9rem;"></div>
                    <div class="col-12"><textarea class="form-control" placeholder="Mensaje" rows="3" style="font-size:.9rem;padding:.6rem .9rem;"></textarea></div>
                    <div class="col-12 text-center"><button class="btn" style="background:var(--verde-oscuro,#3E9B61);color:#fff;font-weight:600;border-radius:8px;padding:.5rem 2.5rem;">Enviar</button></div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>`,

    variante3: `
      <section style="padding:60px 0;background:linear-gradient(135deg,var(--verde-oscuro,#3E9B61),var(--verde-claro,#45A662));">
        <div class="container text-center">
          <h2 style="font-size:1.6rem;font-weight:700;color:#fff;margin-bottom:.5rem;">Contacto</h2>
          <p style="font-size:.9rem;color:rgba(255,255,255,0.85);margin-bottom:.25rem;">+54 11 5555-0000</p>
          <p style="font-size:.9rem;color:rgba(255,255,255,0.85);margin-bottom:1.25rem;">contacto@csc.com.ar</p>
          <a href="#" class="btn" style="background:#fff;color:var(--verde-oscuro,#3E9B61);font-weight:700;border-radius:50px;padding:.5rem 2rem;">Contactar</a>
        </div>
      </section>`
  },

  // -------------------------------------------------------
  // FOOTER
  // -------------------------------------------------------
  footer: {
    default: `
      <footer class="footer" style="background:var(--footer-bg,#E8F2FA);">
        <div class="container">
          <div class="row gy-3 py-4">
            <div class="col-md-4 order-3 order-md-1">
              <ul class="list-unstyled mb-0">
                <li class="fw-bold text-uppercase small ls-wide mb-1 text-dark">Empleos</li>
                <li><a href="#" class="footer-link" style="color:#616160;text-decoration:none;font-size:0.9rem;">Trabaja con nosotros</a></li>
                <li><a href="#" class="footer-link" style="color:#616160;text-decoration:none;font-size:0.9rem;">Canal de &Eacute;tica</a></li>
                <li class="fw-bold text-uppercase small ls-wide mt-3 mb-1 text-dark">Contacto</li>
                <li><a href="tel:+576040000000" style="color:#616160;text-decoration:none;font-size:0.9rem;">+57 (604) 000 00 00</a></li>
                <li><a href="mailto:contacto@csc-ejemplo.com" style="color:#616160;text-decoration:none;font-size:0.9rem;">contacto@csc-ejemplo.com</a></li>
              </ul>
            </div>
            <div class="col-md-4 text-center order-1 order-md-2">
              <a class="footer-brand d-inline-flex align-items-center" href="#">
                <img src="images/logo/PNG/Logo Full Color Vertical.png" alt="CSC" height="64" class="d-block mx-auto" style="width:auto;">
              </a>
              <p style="color:#616160;font-size:0.85rem;font-style:italic;margin-top:0.25rem;">Gesti&oacute;n simple, confiable y &uacute;til</p>
            </div>
            <div class="col-md-4 text-md-end order-2 order-md-3">
              <ul class="list-unstyled mb-0">
                <li class="fw-bold text-uppercase small ls-wide mb-1 text-dark">Direcci&oacute;n</li>
                <li style="color:#616160;font-size:0.9rem;">Cra. 12 # 34-56, Edificio Corporativo<br>Medell&iacute;n, Colombia</li>
              </ul>
            </div>
          </div>
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-center py-2 border-top border-secondary border-opacity-10 small">
            <p class="mb-0 text-dark">&copy; 2026 Centro de Servicios Compartidos. Todos los derechos reservados.</p>
            <a href="#" class="text-decoration-none text-dark fw-semibold">Pol&iacute;tica de privacidad y tratamiento de datos</a>
          </div>
        </div>
      </footer>`,

    variante2: `
      <footer style="background:#f0f0f0;padding:40px 0 0;">
        <div class="container">
          <div class="row gy-3 py-4">
            <div class="col-md-4 order-3 order-md-1">
              <ul class="list-unstyled mb-0">
                <li class="fw-bold text-uppercase small ls-wide mb-1" style="color:#888;">Empleos</li>
                <li><a href="#" style="color:#888;text-decoration:none;font-size:0.9rem;">Trabaja con nosotros</a></li>
                <li><a href="#" style="color:#888;text-decoration:none;font-size:0.9rem;">Canal de &Eacute;tica</a></li>
                <li class="fw-bold text-uppercase small ls-wide mt-3 mb-1" style="color:#888;">Contacto</li>
                <li><a href="tel:+576040000000" style="color:#888;text-decoration:none;font-size:0.9rem;">+57 (604) 000 00 00</a></li>
                <li><a href="mailto:contacto@csc-ejemplo.com" style="color:#888;text-decoration:none;font-size:0.9rem;">contacto@csc-ejemplo.com</a></li>
              </ul>
            </div>
            <div class="col-md-4 text-center order-1 order-md-2">
              <img src="images/logo/PNG/Logo Full Color Vertical.png" alt="CSC" height="60" class="d-block mx-auto" style="width:auto;">
              <p style="color:#aaa;font-size:0.8rem;font-style:italic;margin-top:0.25rem;">Gesti&oacute;n simple, confiable y &uacute;til</p>
            </div>
            <div class="col-md-4 text-md-end order-2 order-md-3">
              <ul class="list-unstyled mb-0">
                <li class="fw-bold text-uppercase small ls-wide mb-1" style="color:#888;">Direcci&oacute;n</li>
                <li style="color:#888;font-size:0.9rem;">Cra. 12 # 34-56, Edificio Corporativo<br>Medell&iacute;n, Colombia</li>
              </ul>
            </div>
          </div>
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-center py-2 border-top" style="border-color:#ddd!important;font-size:0.85rem;color:#aaa;">
            <p class="mb-0">&copy; 2026 Centro de Servicios Compartidos. Todos los derechos reservados.</p>
            <a href="#" style="color:#888;text-decoration:none;font-weight:600;">Pol&iacute;tica de privacidad y tratamiento de datos</a>
          </div>
        </div>
      </footer>`,

    variante3: `
      <footer style="background:#1a2a3a;color:rgba(255,255,255,0.7);padding:60px 0 30px;">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <img src="images/logo/PNG/Logo Tipo Blanca Horizontal.png" alt="CSC" height="32" style="margin-bottom:1rem;">
              <p style="font-size:.85rem;color:rgba(255,255,255,0.6);">Potenciamos personas, procesos y tecnolog&iacute;a para transformar la gesti&oacute;n empresarial.</p>
            </div>
            <div class="col-lg-2"><h4 style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#fff;margin-bottom:1rem;">Compa&ntilde;&iacute;a</h4><ul style="list-style:none;padding:0;margin:0;font-size:.85rem;"><li class="mb-2">Nosotros</li><li class="mb-2">Servicios</li><li class="mb-2">Clientes</li></ul></div>
            <div class="col-lg-2"><h4 style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#fff;margin-bottom:1rem;">Talento</h4><ul style="list-style:none;padding:0;margin:0;font-size:.85rem;"><li class="mb-2">Empleos</li><li class="mb-2">Beneficios</li><li class="mb-2">Cultura</li></ul></div>
            <div class="col-lg-4"><h4 style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#fff;margin-bottom:1rem;">Contacto</h4><p style="font-size:.85rem;margin:0 0 .25rem;">+54 11 5555-0000</p><p style="font-size:.85rem;margin:0 0 .25rem;">contacto@csc.com.ar</p><p style="font-size:.85rem;">Buenos Aires, Argentina</p></div>
          </div>
          <hr style="border-color:rgba(255,255,255,0.1);margin:2rem 0 1rem;">
          <p style="font-size:.75rem;text-align:center;margin:0;color:rgba(255,255,255,0.5);">&copy; 2026 CSC. Todos los derechos reservados.</p>
        </div>
      </footer>`,

    variante4: `
      <footer style="background:#fff;border-top:1px solid #eee;padding:40px 0;">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
            <div style="display:flex;align-items:center;gap:1.5rem;flex-wrap:wrap;">
              <img src="images/logo/PNG/Logo Full Color Horizontal.png" alt="CSC" height="28">
              <span style="font-size:.8rem;color:#aaa;">&copy; 2026 CSC.</span>
            </div>
            <div style="display:flex;gap:1.5rem;flex-wrap:wrap;font-size:.8rem;">
              <a href="#" style="color:var(--gris,#616160);text-decoration:none;">Aviso de privacidad</a>
              <a href="#" style="color:var(--gris,#616160);text-decoration:none;">T&eacute;rminos</a>
              <a href="#" style="color:var(--gris,#616160);text-decoration:none;">Canal de &Eacute;tica</a>
            </div>
          </div>
        </div>
      </footer>`
  }
};

// -------------------------------------------------------
// HELPERS: guardar / leer selecciones
// -------------------------------------------------------
function guardarSeleccion(componente, variante) {
  const key = 'sel-' + componente;
  try { localStorage.setItem(key, variante); } catch(e) {}
}

function leerSeleccion(componente) {
  try { return localStorage.getItem('sel-' + componente); } catch(e) {}
  return null;
}

function obtenerVariante(componente) {
  const sel = leerSeleccion(componente);
  const comp = COMPONENTES[componente];
  if (!comp) return '';
  if (sel && comp[sel]) return comp[sel];
  return comp.default || '';
}
