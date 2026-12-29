/* ==========================================================================
   RENT-A-HOUSE VENEZUELA · ESTRATEGIA EDITORIAL INMOBILIARIA
   Controlador de Interacciones (Vanilla JS, 0 dependencias)
   ========================================================================== */

(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Progreso de lectura, navegación activa y menú móvil
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('readingProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    let currentId = '';
    const offset = window.innerHeight * 0.32;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > 100) {
        currentId = `#${sec.id}`;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal (con fallback inmediato para visibilidad segura)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* Toast helper */
  const toastEl = document.getElementById('copyToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* Copiar HEX en swatches */
  document.querySelectorAll('[data-copy-hex]').forEach((el) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      const hex = el.getAttribute('data-copy-hex');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      showToast(`Color copiado: ${hex}`);
    });
  });

  /* ------------------------------------------------------------------------
     3. PILAR 1.1: Moodboard de Potencial Visual (Toggle Real vs Proyección)
     ------------------------------------------------------------------------ */
  const moodImg = document.getElementById('moodStageImg');
  const moodTag = document.getElementById('moodStageTag');
  document.querySelectorAll('[data-mood-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mood-view');
      document.querySelectorAll('[data-mood-view]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!moodImg || !moodTag) return;
      if (mode === 'vacio') {
        moodImg.src = 'assets/img/empty-room.webp';
        moodTag.textContent = 'Estado Actual · Espacio Vacío por Estilizar';
      } else {
        moodImg.src = 'assets/img/furnished-room.webp';
        moodTag.textContent = 'Proyección Visual · Potencial Terminado';
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. PILAR 1.3: Simulador de Grilla Instagram (Editorial vs Tradicional)
     ------------------------------------------------------------------------ */
  const igGrid = document.getElementById('igGridSim');
  const gridModeDesc = document.getElementById('gridModeDesc');
  document.querySelectorAll('[data-grid-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-grid-mode');
      document.querySelectorAll('[data-grid-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!igGrid) return;
      const isCluttered = mode === 'tradicional';
      igGrid.classList.toggle('mode-cluttered', isCluttered);
      if (gridModeDesc) {
        gridModeDesc.textContent = isCluttered
          ? 'Modo Tradicional: banners saturados, tipografías incoherentes y precios gritando sobre la fotografía. Genera fatiga visual y percepción genérica.'
          : 'Modo Editorial Rent-A-House: portadas estandarizadas con aire, ritmo visual alternado (fotografía + lámina tipográfica) y jerarquía inmediata en el perfil.';
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. PILAR 1.4: Lookbook Digital Interactivo (4 Spreads)
     ------------------------------------------------------------------------ */
  const lookbookSpreads = [
    {
      page: 'LÁMINA 01 / 04 · PORTADA EDITORIAL',
      title: 'Penthouse Residencias El Parque · Altamira',
      copy: 'Sustituye el mensaje de texto interminable de WhatsApp por una revista digital breve que el comprador puede leer, compartir con su familia y recordar al instante.',
      img: 'assets/img/hero-penthouse.webp',
      specs: [
        ['Superficie', '284 m² + 48 m² terraza'],
        ['Servicios Críticos', 'Pozo propio · Planta 100%'],
        ['Distribución', '3 hab. + estudio + 4 baños'],
        ['Referencia', '$420.000 · Exclusiva RAH'],
      ],
    },
    {
      page: 'LÁMINA 02 / 04 · ARQUITECTURA & MATERIALIDAD',
      title: 'Luz natural del Ávila y acabados de autor',
      copy: 'Cada material se presenta con fotografía de detalle real y narrativa limpia: tope de cuarzo Calacatta, carpintería en roble natural alistonado y ventanales piso-techo con vidrio acústico.',
      img: 'assets/img/macro-kitchen.webp',
      specs: [
        ['Cocina', 'Isla monolítica + grifería mate'],
        ['Pisos', 'Roble europeo y porcelanato'],
        ['Iluminación', 'Escenas cálidas 2700K dimerizables'],
        ['Orientación', 'Vista norte franca · Ventilación cruzada'],
      ],
    },
    {
      page: 'LÁMINA 03 / 04 · TERRAZA & ESTILO DE VIDA',
      title: 'Un refugio social diseñado para quedarse',
      copy: 'En lugar de listar «balcón grande», el Lookbook proyecta el uso real del espacio: parrillera integrada en piedra natural, barra para 6 personas y privacidad total.',
      img: 'assets/img/terrace-corner.webp',
      specs: [
        ['Área Social', 'Parrillera inox 304 integrada'],
        ['Clima', 'Techo en teca + brisa de montaña'],
        ['Privacidad', 'Ascensor privado al hall'],
        ['Estacionamiento', '3 puestos techados + maletero'],
      ],
    },
    {
      page: 'LÁMINA 04 / 04 · CERTEZAS OPERATIVAS & ENTORNO',
      title: 'Continuidad de servicios y vida caminable',
      copy: 'Cierra con la información que realmente decide una compra en Venezuela: respaldo eléctrico total, suministro hídrico autónomo, fibra simétrica y ubicación caminable.',
      img: 'assets/img/neighborhood.webp',
      specs: [
        ['Agua', 'Pozo profundo + tanque 120.000 L'],
        ['Electricidad', 'Planta eléctrica 100% áreas y apto'],
        ['Conectividad', 'Doble acometida Fibra 1 Gbps'],
        ['Seguridad', 'Vigilancia 24/7 + control biométrico'],
      ],
    },
  ];

  let activeSpread = 0;
  const lbImg = document.getElementById('lbImg');
  const lbPage = document.getElementById('lbPage');
  const lbTitle = document.getElementById('lbTitle');
  const lbCopy = document.getElementById('lbCopy');
  const lbSpecs = document.getElementById('lbSpecs');
  const lbNavBtns = document.querySelectorAll('[data-lb-index]');

  function renderLookbook(idx) {
    activeSpread = (idx + lookbookSpreads.length) % lookbookSpreads.length;
    const data = lookbookSpreads[activeSpread];
    if (lbImg) lbImg.src = data.img;
    if (lbPage) lbPage.textContent = data.page;
    if (lbTitle) lbTitle.textContent = data.title;
    if (lbCopy) lbCopy.textContent = data.copy;
    if (lbSpecs) {
      lbSpecs.innerHTML = data.specs
        .map(([k, v]) => `<div class="spread-spec-item"><small>${k}</small><strong>${v}</strong></div>`)
        .join('');
    }
    lbNavBtns.forEach((b) =>
      b.classList.toggle('active', Number(b.getAttribute('data-lb-index')) === activeSpread)
    );
  }

  lbNavBtns.forEach((b) =>
    b.addEventListener('click', () => renderLookbook(Number(b.getAttribute('data-lb-index'))))
  );
  renderLookbook(0);

  /* ------------------------------------------------------------------------
     6. PILAR 1.5: Identidad Cromática por Tipo de Inmueble
     ------------------------------------------------------------------------ */
  const chromaticThemes = {
    familiar: {
      kicker: 'CATEGORÍA · CASAS Y APARTAMENTOS FAMILIARES',
      title: 'Tonos cálidos, tierra y hospitalidad cotidiana',
      desc: 'Paleta terracota suave, lino crudo y madera miel para transmitir hogar, amplitud y calidez en urbanizaciones familiares (La Lagunita, Los Naranjos, El Cafetal).',
      img: 'assets/img/living-day.webp',
      label: 'Casa Familiar · La Lagunita',
      meta: '420 m² · Jardín + Pozo',
      dots: [
        { hex: '#F4ECE3', name: 'Crema Lino' },
        { hex: '#A95C3F', name: 'Terracota' },
        { hex: '#352319', name: 'Nogal' },
      ],
    },
    ejecutivo: {
      kicker: 'CATEGORÍA · APARTAMENTOS EJECUTIVOS Y LOFTS',
      title: 'Neutros profundos, sobriedad y precisión arquitectónica',
      desc: 'Grafito, pizarra y acero cepillado con alto contraste fotográfico para clientes corporativos, diplomáticos o inversionistas urbanos (Las Mercedes, El Rosal, Altamira).',
      img: 'assets/img/exec-loft.webp',
      label: 'Loft Ejecutivo · Las Mercedes',
      meta: '115 m² · Planta 100% + Fibra',
      dots: [
        { hex: '#141923', name: 'Obsidiana' },
        { hex: '#7F8EA3', name: 'Acero' },
        { hex: '#C41E2E', name: 'Acento RAH' },
      ],
    },
    vacacional: {
      kicker: 'CATEGORÍA · INMUEBLES VACACIONALES Y COSTERO',
      title: 'Tonos arena, piedra caliza y brisa de agua',
      desc: 'Acentos aguamarina desaturados y blancos minerales para propiedades de disfrute, segunda vivienda o renta turística (Lechería, Margarita, Tucacas).',
      img: 'assets/img/coastal-villa.webp',
      label: 'Villa Costera · Lechería',
      meta: '210 m² · Muelle Privado',
      dots: [
        { hex: '#EDF4F3', name: 'Brisa Sal' },
        { hex: '#2A7B7B', name: 'Aguamarina' },
        { hex: '#D8C7AE', name: 'Arena Cálida' },
      ],
    },
  };

  const chromaticStage = document.getElementById('chromaticStage');
  const chrKicker = document.getElementById('chrKicker');
  const chrTitle = document.getElementById('chrTitle');
  const chrDesc = document.getElementById('chrDesc');
  const chrDots = document.getElementById('chrDots');
  const chrImg = document.getElementById('chrImg');
  const chrLabel = document.getElementById('chrLabel');
  const chrMeta = document.getElementById('chrMeta');

  function setChromaticTheme(key) {
    const data = chromaticThemes[key];
    if (!data || !chromaticStage) return;
    chromaticStage.setAttribute('data-prop-theme', key);
    if (chrKicker) chrKicker.textContent = data.kicker;
    if (chrTitle) chrTitle.textContent = data.title;
    if (chrDesc) chrDesc.textContent = data.desc;
    if (chrImg) chrImg.src = data.img;
    if (chrLabel) chrLabel.textContent = data.label;
    if (chrMeta) chrMeta.textContent = data.meta;
    if (chrDots) {
      chrDots.innerHTML = data.dots
        .map(
          (d) =>
            `<span class="chromatic-dot-pill"><i style="background:${d.hex}"></i>${d.name} · ${d.hex}</span>`
        )
        .join('');
    }
    document.querySelectorAll('[data-chr-btn]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-chr-btn') === key);
    });
  }

  document.querySelectorAll('[data-chr-btn]').forEach((b) => {
    b.addEventListener('click', () => setChromaticTheme(b.getAttribute('data-chr-btn')));
  });
  setChromaticTheme('familiar');

  /* ------------------------------------------------------------------------
     7. PILAR 2.3 & 2.6: Sliders Interactivos Antes/Después (Vacío/Amoblado & Día/Noche)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-compare-slider]').forEach((slider) => {
    const range = slider.querySelector('.compare-range-input');
    const afterLayer = slider.querySelector('.compare-after');
    const divider = slider.querySelector('.compare-divider');
    const handle = slider.querySelector('.compare-handle');

    function updatePos(val) {
      const pct = Math.min(98, Math.max(2, Number(val)));
      if (afterLayer) afterLayer.style.clipPath = `inset(0 0 0 ${pct}%)`;
      if (divider) divider.style.left = `${pct}%`;
      if (handle) handle.style.left = `${pct}%`;
    }

    if (range) {
      range.addEventListener('input', (e) => updatePos(e.target.value));
      updatePos(range.value || 50);
    }
  });

  /* ------------------------------------------------------------------------
     8. PILAR 2.4: Tour Sensorial (ASMR Inmobiliario)
     ------------------------------------------------------------------------ */
  const asmrScripts = {
    llaves: {
      title: '00:00 — Llaves abriendo la puerta blindada',
      note: 'Micrófono direccional a 15 cm del cilindro metálico. Sonido seco, sólido y preciso que comunica seguridad real desde el primer segundo.',
    },
    ducha: {
      title: '00:04 — Caída de agua en ducha tipo lluvia',
      note: 'Plano detalle del rociador negro mate + presión constante de agua garantizada por pozo propio. Resuelve una duda crítica sin decir una palabra.',
    },
    ventana: {
      title: '00:09 — Cierre hermético de ventana insonorizada',
      note: 'Transición auditiva: ruido urbano leve al abrir → silencio absoluto al cerrar el perfil de vidrio doble laminado.',
    },
    brisa: {
      title: '00:14 — Brisa de tarde y hojas en la terraza',
      note: 'Cierre orgánico sin música estridente: cortinas de lino moviéndose suavemente y sonido natural del entorno arborizado.',
    },
  };

  const asmrActiveTitle = document.getElementById('asmrActiveTitle');
  const asmrActiveNote = document.getElementById('asmrActiveNote');
  document.querySelectorAll('[data-asmr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-asmr');
      document.querySelectorAll('[data-asmr]').forEach((b) => b.classList.toggle('active', b === btn));
      const item = asmrScripts[key];
      if (item && asmrActiveTitle && asmrActiveNote) {
        asmrActiveTitle.textContent = item.title;
        asmrActiveNote.textContent = item.note;
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. PILAR 2.7: Color Grading Intencional (LUT Lab)
     ------------------------------------------------------------------------ */
  const lutPresets = {
    raw: 'PERFIL: LOG / SIN ETALONAJE · Contraste 0 · Temp 5600K · Imagen plana directa de cámara',
    warm: 'LUT: HOGAR CÁLIDO · Temp +450K · Sombras suaves · Emoción: calidez familiar y bienvenida',
    exec: 'LUT: SOBRIO EJECUTIVO · Contraste +18% · Saturación -16% · Emoción: precisión y lujo moderno',
    golden: 'LUT: GOLDEN HOUR · Altas luces doradas · Tono miel · Emoción: aspiración y atardecer',
  };

  const lutStage = document.getElementById('lutStage');
  const lutReadout = document.getElementById('lutReadout');
  document.querySelectorAll('[data-lut-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-lut-btn');
      document.querySelectorAll('[data-lut-btn]').forEach((b) => b.classList.toggle('active', b === btn));
      if (lutStage) lutStage.setAttribute('data-lut', preset);
      if (lutReadout && lutPresets[preset]) lutReadout.textContent = lutPresets[preset];
    });
  });

  /* ------------------------------------------------------------------------
     10. PILAR 2.8: Copywriting de Experiencias (Descriptivo vs Vivencial)
     ------------------------------------------------------------------------ */
  const copyPairs = [
    {
      room: 'Cocina con Isla Central',
      generic: '«Cocina empotrada con tope de granito/cuarzo, gabinetes de madera y campana.»',
      editorial: '«Imagina preparar las cenas del fin de semana en esta isla sin perderte la conversación de tus invitados.»',
    },
    {
      room: 'Terraza Panorámica',
      generic: '«Apartamento con balcón amplio de 25 m² y vista a la montaña.»',
      editorial: '«Tu primer café de la mañana con la luz fresca del Ávila entrando antes de que despierte la ciudad.»',
    },
    {
      room: 'Respaldo de Servicios',
      generic: '«Edificio cuenta con planta eléctrica y pozo de agua.»',
      editorial: '«Trabaja, descansa o recibe en casa con la tranquilidad absoluta de que tu rutina jamás se detiene.»',
    },
  ];

  const copyList = document.getElementById('copyCompareList');
  function renderCopyMode(mode) {
    if (!copyList) return;
    const isGeneric = mode === 'descriptivo';
    copyList.innerHTML = copyPairs
      .map(
        (item) => `
      <div class="copy-item ${isGeneric ? 'is-generic' : ''}">
        <div class="room-label">${item.room} · ${isGeneric ? 'Guion Tradicional' : 'Narrativa Vivencial'}</div>
        <div class="copy-text">${isGeneric ? item.generic : item.editorial}</div>
      </div>`
      )
      .join('');
  }

  document.querySelectorAll('[data-copy-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-copy-mode');
      document.querySelectorAll('[data-copy-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      renderCopyMode(mode);
    });
  });
  renderCopyMode('vivencial');

  /* ------------------------------------------------------------------------
     11. PILAR 4.1: Radiografía del Inmueble (Carrusel 4 Láminas)
     ------------------------------------------------------------------------ */
  const radioSlides = [
    {
      type: 'hero',
      img: 'assets/img/hero-penthouse.webp',
      kicker: 'LÁMINA 01 / 04 · PORTADA DE IMPACTO',
      title: 'Altamira Norte · 215 m² Remodelados',
      sub: 'Desliza para ver especificaciones y servicios críticos garantizados →',
    },
    {
      type: 'specs',
      kicker: 'LÁMINA 02 / 04 · ESPECIFICACIONES CLAVE',
      title: 'Distribución eficiente, cero metros perdidos',
      items: [
        ['Metraje Total', '215 m² + terraza abierta', 'Verificado en documento'],
        ['Habitaciones', '3 Suites + Servicio', 'Vestier en principal'],
        ['Puestos', '3 Techados + Maletero', 'Acceso directo ascensor'],
        ['Antigüedad / Obra', 'Remodelación integral 2025', 'Listo para firmar'],
      ],
    },
    {
      type: 'services',
      kicker: 'LÁMINA 03 / 04 · SERVICIOS CRÍTICOS (VENEZUELA)',
      title: 'Certezas operativas 24/7 sin interrupciones',
      items: [
        ['ACTIVO · 100%', 'Pozo de Agua Propio', 'Operativo continuo + tanque de reserva'],
        ['ACTIVO · TOTAL', 'Planta Eléctrica 100%', 'Cubre ascensores y aires acondicionados'],
        ['SIMÉTRICO', 'Fibra Óptica Dual', 'Dos proveedores independientes en torre'],
        ['BLINDADA', 'Vigilancia 24/7 + Cerco', 'Control biométrico y garita en calle cerrada'],
      ],
    },
    {
      type: 'cta',
      kicker: 'LÁMINA 04 / 04 · GUARDADO Y CONVERSIÓN',
      title: '¿Buscas certeza real en esta zona?',
      note: 'En lugar de saturar el caption con 40 emojis y texto ilegible, el carrusel entrega claridad total en 15 segundos y dirige al prospecto calificado a agendar visita privada.',
    },
  ];

  let radioIdx = 0;
  const radioBody = document.getElementById('radioSlideBody');
  const radioDots = document.getElementById('radioDots');

  function renderRadio(idx) {
    radioIdx = (idx + radioSlides.length) % radioSlides.length;
    const s = radioSlides[radioIdx];
    if (!radioBody) return;

    if (s.type === 'hero') {
      radioBody.className = 'carousel-slide-body hero-slide';
      radioBody.innerHTML = `
        <img src="${s.img}" alt="${s.title}">
        <div class="carousel-hero-caption">
          <span class="module-kicker" style="color:#F27B86">${s.kicker}</span>
          <h4 style="font-family:var(--font-serif);font-size:1.75rem;font-weight:500;line-height:1.1;margin:4px 0 6px">${s.title}</h4>
          <p style="font-size:0.82rem;opacity:0.86">${s.sub}</p>
        </div>`;
    } else if (s.type === 'specs' || s.type === 'services') {
      radioBody.className = 'carousel-slide-body';
      radioBody.innerHTML = `
        <div>
          <span class="module-kicker">${s.kicker}</span>
          <h4 style="font-family:var(--font-serif);font-size:1.55rem;color:var(--bg-navy);line-height:1.12;margin-bottom:4px">${s.title}</h4>
        </div>
        <div class="services-matrix">
          ${s.items
            .map(
              ([badge, title, desc]) => `
            <div class="service-pill">
              <div class="status">${badge}</div>
              <strong>${title}</strong>
              <span>${desc}</span>
            </div>`
            )
            .join('')}
        </div>`;
    } else {
      radioBody.className = 'carousel-slide-body';
      radioBody.innerHTML = `
        <div>
          <span class="module-kicker">${s.kicker}</span>
          <h4 style="font-family:var(--font-serif);font-size:1.8rem;color:var(--bg-navy);line-height:1.12;margin-bottom:10px">${s.title}</h4>
          <p style="font-size:0.9rem;color:var(--ink-secondary);line-height:1.65">${s.note}</p>
        </div>
        <div class="tag-row" style="margin-top:16px">
          <span class="tag tag-accent">CTA: Comenta «ALTAMIRA»</span>
          <span class="tag tag-blue">Envío de Lookbook por DM</span>
        </div>`;
    }

    if (radioDots) {
      radioDots.innerHTML = radioSlides
        .map(
          (_, i) =>
            `<button type="button" class="${i === radioIdx ? 'active' : ''}" aria-label="Lámina ${i + 1}" data-radio-dot="${i}"></button>`
        )
        .join('');
      radioDots.querySelectorAll('[data-radio-dot]').forEach((d) => {
        d.addEventListener('click', () => renderRadio(Number(d.getAttribute('data-radio-dot'))));
      });
    }
  }

  document.getElementById('radioPrev')?.addEventListener('click', () => renderRadio(radioIdx - 1));
  document.getElementById('radioNext')?.addEventListener('click', () => renderRadio(radioIdx + 1));
  renderRadio(0);

  /* ------------------------------------------------------------------------
     12. PILAR 4.2: El Rincón Favorito (Hotspots interactivos)
     ------------------------------------------------------------------------ */
  const hotspots = {
    1: {
      title: '01 · Estación de Parrillera Integrada en Acero Inox 304',
      desc: 'Empotrada sobre isla de piedra natural abujardada resistente al calor y la intemperie, diseñada para reuniones sin humo ni improvisaciones.',
    },
    2: {
      title: '02 · Techo Alistonado en Teca + Iluminación Arquitectónica 2700K',
      desc: 'Listones de madera noble tratados para exterior con luminarias empotradas anti-deslumbramiento que transforman el ambiente al caer la noche.',
    },
    3: {
      title: '03 · Barra Social y Paisajismo de Bajo Mantenimiento',
      desc: 'Integración natural entre interior y exterior con especies escultóricas en maceteros de concreto arquitectónico.',
    },
  };

  const hsTitle = document.getElementById('hotspotTitle');
  const hsDesc = document.getElementById('hotspotDesc');
  document.querySelectorAll('[data-hotspot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-hotspot');
      document.querySelectorAll('[data-hotspot]').forEach((b) => b.classList.toggle('active', b === btn));
      if (hotspots[id] && hsTitle && hsDesc) {
        hsTitle.textContent = hotspots[id].title;
        hsDesc.textContent = hotspots[id].desc;
      }
    });
  });

  /* ------------------------------------------------------------------------
     13. PILAR 4.3: El Inmueble según tu Estilo de Vida (Perfiles)
     ------------------------------------------------------------------------ */
  const personas = {
    ejecutivo: {
      title: 'Ideal para Perfil Ejecutivo & Directivo',
      copy: '«Espacio independiente para home office insonorizado, doble fibra óptica simétrica, planta eléctrica 100% para videollamadas sin cortes y a 5 minutos del centro empresarial.»',
      tags: ['Home Office listo', 'A 5 min de El Rosal', 'Fibra 1 Gbps', 'Check-in rápido'],
    },
    familia: {
      title: 'Ideal para Familia Joven en Crecimiento',
      copy: '«Calle cerrada con vigilancia 24/7, parque infantil caminable, 3 habitaciones con baño privado y suministro de agua continuo para olvidarte de la logística diaria.»',
      tags: ['Colegios a 4 min', 'Calle cerrada', 'Pozo profundo', 'Áreas verdes'],
    },
    inversionista: {
      title: 'Ideal para Inversionista de Renta Corporativa',
      copy: '«Alta rotación de alquiler a ejecutivos y expatriados gracias a su remodelación llave en mano, respaldo eléctrico total y precio de entrada 11% por debajo del promedio de la zona.»',
      tags: ['ROI 6.8% anual est.', 'Alta demanda alquiler', 'Llave en mano', 'Documentación al día'],
    },
  };

  const personaBox = document.getElementById('personaBox');
  function renderPersona(key) {
    const p = personas[key];
    if (!p || !personaBox) return;
    personaBox.innerHTML = `
      <h4>${p.title}</h4>
      <p style="font-size:0.9rem;color:var(--ink-secondary);line-height:1.65">${p.copy}</p>
      <div class="persona-tags">
        ${p.tags.map((t) => `<span class="tag tag-blue">${t}</span>`).join('')}
      </div>`;
    document.querySelectorAll('[data-persona]').forEach((b) =>
      b.classList.toggle('active', b.getAttribute('data-persona') === key)
    );
  }

  document.querySelectorAll('[data-persona]').forEach((b) => {
    b.addEventListener('click', () => renderPersona(b.getAttribute('data-persona')));
  });
  renderPersona('ejecutivo');

  /* ------------------------------------------------------------------------
     14. PILAR 4.7: Checklists Interactivos del Comprador / Inversionista
     ------------------------------------------------------------------------ */
  const checklistData = {
    firma: [
      'Documento de propiedad debidamente protocolizado y libre de gravámenes',
      'Solvencia municipal de inmuebles urbanos y derecho de frente vigente',
      'Cédula catastral actualizada a nombre del propietario vendedor',
      'Liberación de hipoteca registrada (si el inmueble tuvo crédito previo)',
      'Solvencia de condominio y servicios básicos (agua / electricidad)',
    ],
    visita: [
      'Verificar presión real de agua en duchas y frecuencia del pozo/tanque',
      'Confirmar alcance exacto de la planta eléctrica (¿áreas comunes o 100%?)',
      'Medir cobertura móvil y factibilidad de fibra óptica en el piso exacto',
      'Revisar orientación solar (luz de mañana vs. calor directo de tarde)',
      'Evaluar flujo vehicular en la calle en hora pico e iluminación nocturna',
    ],
  };

  const checklistEl = document.getElementById('checklistItems');
  const checklistProg = document.getElementById('checklistProgress');
  let activeChecklist = 'firma';

  function updateChecklistCount() {
    if (!checklistEl || !checklistProg) return;
    const total = checklistEl.querySelectorAll('input').length;
    const done = checklistEl.querySelectorAll('input:checked').length;
    checklistProg.textContent = `${done} DE ${total} VERIFICADOS · FORMATO GUARDABLE`;
  }

  function renderChecklist(key) {
    activeChecklist = key;
    document.querySelectorAll('[data-checklist-tab]').forEach((b) =>
      b.classList.toggle('active', b.getAttribute('data-checklist-tab') === key)
    );
    if (!checklistEl) return;
    checklistEl.innerHTML = checklistData[key]
      .map(
        (txt, i) => `
      <li>
        <label class="checklist-item">
          <input type="checkbox" ${i === 0 ? 'checked' : ''}>
          <span>${txt}</span>
        </label>
      </li>`
      )
      .join('');

    checklistEl.querySelectorAll('input').forEach((inp) => {
      const label = inp.closest('.checklist-item');
      label.classList.toggle('checked', inp.checked);
      inp.addEventListener('change', () => {
        label.classList.toggle('checked', inp.checked);
        updateChecklistCount();
      });
    });
    updateChecklistCount();
  }

  document.querySelectorAll('[data-checklist-tab]').forEach((b) => {
    b.addEventListener('click', () => renderChecklist(b.getAttribute('data-checklist-tab')));
  });
  renderChecklist('firma');

  /* ------------------------------------------------------------------------
     15. PILAR 4.8: Glosario Inmobiliario Visual (Toggle interactivo)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.glossary-card').forEach((card) => {
    card.addEventListener('click', () => {
      const wasOpen = card.classList.contains('open');
      document.querySelectorAll('.glossary-card').forEach((c) => c.classList.remove('open'));
      if (!wasOpen) card.classList.add('open');
    });
  });

  /* ------------------------------------------------------------------------
     16. PILAR 5: Historias Efímeras Interactivas
     ------------------------------------------------------------------------ */
  // 16a. Cuenta regresiva en vivo ("Recién Captado")
  let countdownSec = 4 * 3600 + 27 * 60 + 18;
  const cdH = document.getElementById('cdHours');
  const cdM = document.getElementById('cdMins');
  const cdS = document.getElementById('cdSecs');
  function tickCountdown() {
    if (!cdH || !cdM || !cdS) return;
    if (countdownSec <= 0) countdownSec = 4 * 3600 + 27 * 60 + 18;
    const h = Math.floor(countdownSec / 3600);
    const m = Math.floor((countdownSec % 3600) / 60);
    const s = countdownSec % 60;
    cdH.textContent = String(h).padStart(2, '0');
    cdM.textContent = String(m).padStart(2, '0');
    cdS.textContent = String(s).padStart(2, '0');
    countdownSec--;
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // 16b. Encuestas A/B interactivas
  const pollState = {
    cocina: { a: 68, b: 32, voted: false },
    vista: { a: 54, b: 46, voted: false },
  };

  document.querySelectorAll('[data-poll-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-poll-group');
      const choice = btn.getAttribute('data-poll-choice');
      const st = pollState[group];
      if (!st) return;

      if (!st.voted) {
        if (choice === 'a') {
          st.a = Math.min(92, st.a + 3);
          st.b = 100 - st.a;
        } else {
          st.b = Math.min(92, st.b + 3);
          st.a = 100 - st.b;
        }
        st.voted = true;
      }

      document.querySelectorAll(`[data-poll-group="${group}"]`).forEach((opt) => {
        const c = opt.getAttribute('data-poll-choice');
        const val = c === 'a' ? st.a : st.b;
        opt.classList.toggle('voted', c === choice);
        const bar = opt.querySelector('.poll-bar');
        const pct = opt.querySelector('.poll-pct');
        if (bar) bar.style.width = `${val}%`;
        if (pct) pct.textContent = `${val}%`;
      });
    });
  });

  // 16c. Detrás de Cámara del Asesor (3 pasos)
  const btsSteps = [
    {
      img: 'assets/img/hero-penthouse.webp',
      title: '08:15 AM · Abriendo persianas y midiendo luz',
      desc: 'Antes de encender la cámara, abrimos cada cortina y ajustamos la temperatura de luz natural para que el espacio respire.',
    },
    {
      img: 'assets/img/macro-kitchen.webp',
      title: '08:30 AM · Curaduría de superficies y detalles',
      desc: 'Despejamos cables, objetos visuales ruidosos y dejamos únicamente texturas nobles en primer plano.',
    },
    {
      img: 'assets/img/living-night.webp',
      title: '06:10 PM · Escena cálida previa a visita privada',
      desc: 'Encendemos luminarias indirectas 15 minutos antes de recibir al comprador: la primera impresión define el valor percibido.',
    },
  ];

  const btsImg = document.getElementById('btsImg');
  const btsTitle = document.getElementById('btsTitle');
  const btsDesc = document.getElementById('btsDesc');
  const btsBars = document.querySelectorAll('#btsBars span');

  document.querySelectorAll('[data-bts-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-bts-step'));
      const item = btsSteps[idx];
      if (!item) return;
      if (btsImg) btsImg.src = item.img;
      if (btsTitle) btsTitle.textContent = item.title;
      if (btsDesc) btsDesc.textContent = item.desc;
      document.querySelectorAll('[data-bts-step]').forEach((b) =>
        b.classList.toggle('active', Number(b.getAttribute('data-bts-step')) === idx)
      );
      btsBars.forEach((bar, i) => bar.classList.toggle('done', i <= idx));
    });
  });

  /* ------------------------------------------------------------------------
     17. SECCIÓN 7: Filtro del Calendario Editorial Mensual
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-cal-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-cal-filter');
      document.querySelectorAll('[data-cal-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.cal-slot').forEach((slot) => {
        const pillar = slot.getAttribute('data-pillar');
        slot.classList.toggle('dimmed', filter !== 'all' && pillar !== filter);
      });
    });
  });
})();
