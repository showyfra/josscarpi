/**
 * jossCarpi - Main Application Orchestrator
 * Navegación, render de catálogo, render de acabados/materiales, acordeón FAQ, testimonios y animaciones
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndNav();
    renderCatalog();
    initCatalogFilters();
    renderFinishes();
    initFinishesFilters();
    renderFAQ();
    renderTestimonials();
    initCounters();
    initFloatingButtons();
  });

  // =========================================================================
  // Header, Sticky & Mobile Drawer Navigation
  // =========================================================================
  function initHeaderAndNav() {
    const header = document.getElementById('mainHeader');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

    // Sticky shadow
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header?.classList.add('header-scrolled');
      } else {
        header?.classList.remove('header-scrolled');
      }
      updateActiveNavLink();
    });

    // Mobile Drawer Open / Close
    const openDrawer = () => {
      mobileDrawer?.classList.add('open');
      drawerBackdrop?.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      mobileDrawer?.classList.remove('open');
      drawerBackdrop?.classList.remove('open');
      document.body.style.overflow = '';
    };

    mobileBtn?.addEventListener('click', openDrawer);
    drawerCloseBtn?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', closeDrawer);

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });
  }

  // Active link highlighter on scroll
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 160;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  // =========================================================================
  // Render Interactive Catalog (Real Architectural Interiors)
  // =========================================================================
  function renderCatalog(filter = 'all') {
    const grid = document.getElementById('catalogGrid');
    if (!grid || !window.JOSS_DATA?.catalogItems) return;

    const items = window.JOSS_DATA.catalogItems.filter(item => {
      if (filter === 'all') return true;
      return item.style === filter || item.category === filter;
    });

    grid.innerHTML = items.map(item => `
      <article class="catalog-card" data-category="${item.category}" data-style="${item.style}">
        <div class="catalog-img-wrap">
          <img src="${item.image}" alt="${item.title}" class="catalog-img" loading="lazy" />
          <span class="catalog-style-badge">${item.styleLabel}</span>
        </div>
        <div class="catalog-body">
          <span class="catalog-category-tag">${item.categoryLabel}</span>
          <h3 class="catalog-title">${item.title}</h3>
          <p class="catalog-desc">${item.description}</p>
          <div class="catalog-materials">
            ${item.materials.map(mat => `<span class="material-chip">${mat}</span>`).join('')}
          </div>
          <div class="catalog-footer">
            <button class="btn-quote-item" onclick="window.prefillConfigurator('${item.configType}', '${item.configStyle}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Quiero algo como esto
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function initCatalogFilters() {
    const container = document.getElementById('catalogFilters');
    if (!container || !window.JOSS_DATA?.catalogCategories) return;

    const cats = window.JOSS_DATA.catalogCategories;
    container.innerHTML = cats.map((c, i) => `
      <button class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${c.id}">
        ${c.name}
      </button>
    `).join('');

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  }

  // =========================================================================
  // Nuevo Módulo: Render de Galería de Acabados y Materiales
  // =========================================================================
  function renderFinishes(filter = 'all') {
    const grid = document.getElementById('finishesGrid');
    if (!grid || !window.JOSS_DATA?.finishesItems) return;

    const items = window.JOSS_DATA.finishesItems.filter(item => {
      if (filter === 'all') return true;
      return item.category === filter;
    });

    grid.innerHTML = items.map(item => `
      <article class="finish-card" data-category="${item.category}">
        <div class="finish-img-wrap">
          <img src="${item.image}" alt="${item.title}" class="finish-img" loading="lazy" />
          <span class="finish-badge">${item.categoryLabel}</span>
        </div>
        <div class="finish-body">
          <h3 class="finish-title">${item.title}</h3>
          <p class="finish-desc">${item.tactileDesc}</p>
          
          <div class="finish-detail-box">
            <div class="finish-detail-row">
              <span class="finish-detail-label">Textura & Veta:</span>
              <span class="finish-detail-val">${item.textureHighlight}</span>
            </div>
            <div class="finish-detail-row" style="margin-top: 0.5rem;">
              <span class="finish-detail-label">Uso Ideal:</span>
              <span class="finish-detail-val" style="color: var(--wood-oak-dark); font-weight: 600;">${item.recommendedUse}</span>
            </div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function initFinishesFilters() {
    const container = document.getElementById('finishesFilters');
    if (!container || !window.JOSS_DATA?.finishesCategories) return;

    const cats = window.JOSS_DATA.finishesCategories;
    container.innerHTML = cats.map((c, i) => `
      <button class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${c.id}">
        ${c.name}
      </button>
    `).join('');

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFinishes(btn.dataset.filter);
    });
  }

  // =========================================================================
  // Render FAQ Accordion
  // =========================================================================
  function renderFAQ() {
    const list = document.getElementById('faqList');
    if (!list || !window.JOSS_DATA?.faqs) return;

    list.innerHTML = window.JOSS_DATA.faqs.map((faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button class="faq-question-btn" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-ans-${idx}">
          <span>${faq.question}</span>
          <div class="faq-icon-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </button>
        <div id="faq-ans-${idx}" class="faq-answer-panel" role="region">
          <p class="faq-answer-text">${formatMarkdownBold(faq.answer)}</p>
        </div>
      </div>
    `).join('');

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question-btn');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      list.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question-btn')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function formatMarkdownBold(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  // =========================================================================
  // Render Testimonials
  // =========================================================================
  function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid || !window.JOSS_DATA?.testimonials) return;

    grid.innerHTML = window.JOSS_DATA.testimonials.map(t => `
      <div class="testimonial-card">
        <div>
          <div class="testimonial-stars">
            ${Array(t.rating).fill('★').join('')}
          </div>
          <p class="testimonial-quote">"${t.comment}"</p>
        </div>
        <div class="testimonial-author">
          <div class="author-avatar">${t.name.charAt(0)}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-role">${t.role} • <em>${t.project}</em></div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // Animated Counters
  // =========================================================================
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animate = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        if (!target) return;
        let count = 0;
        const speed = 25;
        const inc = Math.max(1, Math.ceil(target / 40));

        const update = () => {
          count += inc;
          if (count < target) {
            counter.innerText = count + (counter.dataset.suffix || '');
            setTimeout(update, speed);
          } else {
            counter.innerText = target + (counter.dataset.suffix || '');
          }
        };
        update();
      });
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        hasAnimated = true;
        animate();
      }
    }, { threshold: 0.3 });

    const statsSec = document.querySelector('.hero-floating-badge');
    if (statsSec) observer.observe(statsSec);
  }

  // =========================================================================
  // Floating WhatsApp Direct Trigger
  // =========================================================================
  function initFloatingButtons() {
    const waBtn = document.getElementById('floatingWaBtn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const phone = window.JOSS_CONFIG ? window.JOSS_CONFIG.WHATSAPP_PHONE : "525540001234";
        const msg = encodeURIComponent("¡Hola, jossCarpi! 👋 Quisiera información y asesoría sobre un proyecto de carpintería y muebles a medida.");
        window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
      });
    }
  }

})();
