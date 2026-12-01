/**
 * ====================================================================
 * PORTOFOLIO CLAYMATION 3D - PUTRI SALSABILA (X PPLG A)
 * File: js/main.js
 * Deskripsi: Logika interaktif native Vanilla JavaScript tanpa dependensi eksternal.
 * Menangani tema gelap/terang, dwibahasa (ID/EN), rendering dinamis, modal dialog,
 * counter animasi, filter proyek, validasi form kontak, dan navigasi responsif.
 * ====================================================================
 */

(function () {
  'use strict';

  // State Aplikasi Global
  const state = {
    currentLang: localStorage.getItem('portfolio-lang') || 'id',
    currentTheme: localStorage.getItem('portfolio-theme') || 'light',
    activeCategory: 'all',
    searchQuery: '',
    hasAnimatedStats: false,
    hasAnimatedSkills: false
  };

  /**
   * Helper untuk mengambil data portofolio aktif berdasarkan bahasa
   */
  function getData() {
    if (window.portfolioData && window.portfolioData[state.currentLang]) {
      return window.portfolioData[state.currentLang];
    }
    // Fallback darurat jika window.portfolioData belum termuat sempurna
    return getFallbackData(state.currentLang);
  }

  /**
   * DOM Elements Cache
   */
  let dom = {};

  function cacheDom() {
    dom = {
      html: document.documentElement,
      themeToggle: document.getElementById('theme-toggle'),
      langToggle: document.getElementById('lang-toggle'),
      langLabel: document.getElementById('lang-label'),
      mobileMenuBtn: document.getElementById('mobile-menu-btn'),
      mobileDrawer: document.getElementById('mobile-drawer'),
      mobileDrawerClose: document.getElementById('mobile-drawer-close'),
      heroNoteButton: document.getElementById('hero-note-button'),
      siteSearchTriggers: document.querySelectorAll('.site-search-trigger'),
      siteSearchModal: document.getElementById('site-search-modal'),
      siteSearchTitle: document.getElementById('site-search-title'),
      siteSearchInput: document.getElementById('site-search-input'),
      siteSearchResults: document.getElementById('site-search-results'),
      projectSearch: document.getElementById('project-search'),
      filterButtons: document.querySelectorAll('.project-filter-btn'),
      projectsGrid: document.getElementById('projects-grid'),
      projectsEmptyState: document.getElementById('projects-empty-state'),
      experienceTimeline: document.getElementById('experience-timeline'),
      educationCardsList: document.getElementById('education-cards-list'),
      certificatesCardsList: document.getElementById('certificates-cards-list'),
      testimonialsGrid: document.getElementById('testimonials-grid'),
      blogGrid: document.getElementById('blog-grid'),
      contactForm: document.getElementById('contact-form'),
      backToTopBtn: document.getElementById('back-to-top'),
      toast: document.getElementById('toast'),
      toastMessage: document.getElementById('toast-message'),
      // Modals
      projectModal: document.getElementById('project-modal'),
      projectModalBody: document.getElementById('project-modal-body'),
      blogModal: document.getElementById('blog-modal'),
      blogModalBody: document.getElementById('blog-modal-body'),
      certModal: document.getElementById('cert-modal'),
      certModalBody: document.getElementById('cert-modal-body'),
      modalCloseButtons: document.querySelectorAll('.clay-modal-close'),
      modalOverlays: document.querySelectorAll('.clay-modal-overlay'),
      downloadCvButtons: document.querySelectorAll('.btn-download-cv'),
      // Sections for intersection
      statsSection: document.getElementById('stats'),
      skillsSection: document.getElementById('skills'),
      navLinks: document.querySelectorAll('.nav-link'),
      mobileNavLinks: document.querySelectorAll('.mobile-nav-link')
    };
  }

  /* ====================================================================
   * 1. THEME MANAGER (DARK / LIGHT MODE)
   * ==================================================================== */
  function initTheme() {
    // Cek preferensi sistem jika belum tersimpan di localStorage
    if (!localStorage.getItem('portfolio-theme')) {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      state.currentTheme = prefersDark ? 'dark' : 'light';
    }
    applyTheme(state.currentTheme);

    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', toggleTheme);
    }
  }

  function applyTheme(theme) {
    state.currentTheme = theme;
    dom.html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    // Update aria-label untuk aksesibilitas
    if (dom.themeToggle) {
      const isDark = theme === 'dark';
      const label = isDark
        ? (state.currentLang === 'id' ? 'Beralih ke Mode Terang' : 'Switch to Light Mode')
        : (state.currentLang === 'id' ? 'Beralih ke Mode Gelap' : 'Switch to Dark Mode');
      dom.themeToggle.setAttribute('aria-label', label);
      dom.themeToggle.setAttribute('title', label);

      // Pastikan hanya 1 ikon yang tampil (Matahari saat Dark Mode, Bulan saat Light Mode)
      const sunIcon = dom.themeToggle.querySelector('.theme-icon-sun');
      const moonIcon = dom.themeToggle.querySelector('.theme-icon-moon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'block';
      }
    }
  }

  function toggleTheme() {
    const nextTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);

    // Animasi squish kecil pada tombol
    animateBtnSquish(dom.themeToggle);

    // Notifikasi toast halus
    const msg = nextTheme === 'dark'
      ? (state.currentLang === 'id' ? '🌙 Mode Gelap diaktifkan' : '🌙 Dark mode activated')
      : (state.currentLang === 'id' ? '☀️ Mode Terang diaktifkan' : '☀️ Light mode activated');
    showToast(msg, 2000);
  }

  /* ====================================================================
   * 2. LANGUAGE SWITCHER (ID / EN)
   * ==================================================================== */
  function initLanguage() {
    applyLanguage(state.currentLang, false);

    if (dom.langToggle) {
      dom.langToggle.addEventListener('click', toggleLanguage);
    }
  }

  function applyLanguage(lang, triggerToast = true) {
    state.currentLang = lang;
    dom.html.setAttribute('lang', lang);
    localStorage.setItem('portfolio-lang', lang);

    if (dom.langLabel) {
      dom.langLabel.textContent = lang.toUpperCase();
    }

    // Perbarui semua elemen dengan data-i18n
    updateStaticTranslations();

    // Render ulang seluruh konten dinamis
    renderAllDynamicContent();

    if (triggerToast) {
      const msg = lang === 'id'
        ? '🇮🇩 Bahasa diubah ke Bahasa Indonesia'
        : '🇬🇧 Language switched to English';
      showToast(msg, 2200);
    }
  }

  function toggleLanguage() {
    const nextLang = state.currentLang === 'id' ? 'en' : 'id';
    applyLanguage(nextLang, true);
    animateBtnSquish(dom.langToggle);
  }

  function updateStaticTranslations() {
    const data = getData();
    const ui = data.ui || {};

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(ui, key);
      if (val !== undefined && val !== null) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.innerHTML = val;
        }
      }
    });

    // Update form placeholders specifically
    if (dom.projectSearch && ui.projects && ui.projects.searchPlaceholder) {
      dom.projectSearch.placeholder = ui.projects.searchPlaceholder;
    }
  }

  function getNestedValue(obj, path) {
    if (!obj) return undefined;
    const parts = path.split('.');
    let curr = obj;
    for (const part of parts) {
      if (curr && typeof curr === 'object' && part in curr) {
        curr = curr[part];
      } else {
        return undefined;
      }
    }
    return curr;
  }

  /* ====================================================================
   * 3. RENDER ENGINE: PROJECTS, BLOG, TIMELINE, STATS, DLL
   * ==================================================================== */
  function renderAllDynamicContent() {
    renderProjects();
    renderBlog();
    renderExperience();
    renderEducationAndCerts();
    renderTestimonials();
    updateStatsLabels();
  }

  /**
   * Render Galeri Proyek dengan Filter & Live Search
   */
  function renderProjects() {
    if (!dom.projectsGrid) return;
    const data = getData();
    const projects = data.projects || [];
    const ui = data.ui || {};

    const filtered = projects.filter(p => {
      // Filter kategori
      const matchCategory = state.activeCategory === 'all' || p.category === state.activeCategory;
      // Filter search
      const q = state.searchQuery.toLowerCase().trim();
      const matchSearch = !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        (p.tech && p.tech.some(t => t.toLowerCase().includes(q)));

      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      dom.projectsGrid.innerHTML = '';
      if (dom.projectsEmptyState) dom.projectsEmptyState.style.display = 'block';
      return;
    }

    if (dom.projectsEmptyState) dom.projectsEmptyState.style.display = 'none';

    dom.projectsGrid.innerHTML = filtered.map(p => {
      const categoryLabel = getCategoryLabel(p.category);
      const techBadges = (p.tech || []).slice(0, 3).map(t =>
        `<span class="clay-pill-tech">${escapeHtml(t)}</span>`
      ).join('');

      return `
        <article class="clay-card project-card" data-project-id="${escapeHtml(p.id)}">
          <div class="project-thumb-box">
            ${p.svgIcon || getProjectFallbackSvg(p.category)}
            <span class="project-cat-badge">${categoryLabel}</span>
          </div>
          <div class="project-content">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="project-tech-row">
              ${techBadges}
            </div>
            <div class="project-actions-row">
              <button type="button" class="clay-btn clay-btn-primary btn-project-detail" data-id="${escapeHtml(p.id)}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <span>${ui.projects && ui.projects.btnDetail ? ui.projects.btnDetail : (state.currentLang === 'id' ? 'Detail Proyek' : 'View Details')}</span>
              </button>
              ${p.liveDemoUrl && p.liveDemoUrl !== '#' ? `
                <a href="${escapeHtml(p.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="clay-btn clay-btn-outline btn-project-demo" title="Live Demo">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                  <span>Demo</span>
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Pasang event listener untuk tombol detail
    dom.projectsGrid.querySelectorAll('.btn-project-detail').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        openProjectModal(id);
      });
    });

    // Klik seluruh kartu juga bisa membuka modal
    dom.projectsGrid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Jangan trigger jika klik link demo
        if (e.target.closest('.btn-project-demo')) return;
        const id = card.getAttribute('data-project-id');
        openProjectModal(id);
      });
    });
  }

  function getCategoryLabel(cat) {
    const isId = state.currentLang === 'id';
    switch (cat) {
      case 'web': return isId ? 'Website' : 'Website';
      case 'uiux': return isId ? 'UI/UX Design' : 'UI/UX Design';
      case 'game': return isId ? 'Mini Game' : 'Mini Game';
      case 'app': return isId ? 'Alat Bantu' : 'Utility Tool';
      default: return cat;
    }
  }

  /**
   * Render Catatan Belajar (Blog)
   */
  function renderBlog() {
    if (!dom.blogGrid) return;
    const data = getData();
    const posts = data.blog || [];
    const ui = data.ui || {};

    dom.blogGrid.innerHTML = posts.map(post => {
      return `
        <article class="clay-card blog-card" data-blog-id="${escapeHtml(post.id)}">
          <div class="blog-thumb-header">
            <span class="blog-date-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ${escapeHtml(post.date)}
            </span>
            <span class="blog-read-time">${escapeHtml(post.readTime)}</span>
          </div>

          <h3 class="blog-title">${escapeHtml(post.title)}</h3>
          <p class="blog-excerpt">${escapeHtml(post.excerpt)}</p>

          <div class="blog-footer-row">
            <button type="button" class="clay-btn clay-btn-primary btn-read-blog" data-id="${escapeHtml(post.id)}">
              <span>${ui.blog && ui.blog.btnRead ? ui.blog.btnRead : (state.currentLang === 'id' ? 'Baca Catatan' : 'Read Article')}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </article>
      `;
    }).join('');

    dom.blogGrid.querySelectorAll('.btn-read-blog').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        openBlogModal(id);
      });
    });

    dom.blogGrid.querySelectorAll('.blog-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-blog-id');
        openBlogModal(id);
      });
    });
  }

  /**
   * Render Vertical Experience Timeline
   */
  function renderExperience() {
    if (!dom.experienceTimeline) return;
    const data = getData();
    const experiences = data.experience || [];

    dom.experienceTimeline.innerHTML = experiences.map((item, idx) => {
      const isEven = idx % 2 === 0;
      const period = item.period || item.year;
      return `
        <div class="timeline-item ${isEven ? 'timeline-left' : 'timeline-right'}">
          <div class="timeline-clay-node" aria-hidden="true">
            <span class="node-inner-dot"></span>
          </div>
          <div class="clay-card timeline-content-card">
            <div class="timeline-card-header">
              ${period ? `<span class="timeline-period-badge">${escapeHtml(period)}</span>` : ''}
              <span class="timeline-org">${escapeHtml(item.organization || item.institution || '')}</span>
            </div>
            <h3 class="timeline-role">${escapeHtml(item.role || item.title)}</h3>
            <p class="timeline-desc">${escapeHtml(item.desc || item.description || '')}</p>
            ${item.highlights ? `
              <ul class="timeline-highlights">
                ${item.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * Render Education & Certificates Lists
   */
  function renderEducationAndCerts() {
    const data = getData();
    const isId = state.currentLang === 'id';

    // Render Education
    if (dom.educationCardsList) {
      const edus = data.education || [];
      dom.educationCardsList.innerHTML = edus.map((edu, index) => {
        const photoPanelId = `edu-photo-${edu.id || index}`;
        const photoShowLabel = edu.photoButtonLabel || (isId ? 'Tampilkan Foto Kelulusan' : 'Show Graduation Photo');
        const photoHideLabel = edu.photoHideButtonLabel || (isId ? 'Sembunyikan Foto' : 'Hide Photo');
        return `
          <div class="clay-card edu-card">
            <div class="edu-card-icon" style="background-color: var(--clay-orange-soft);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
            </div>
            <div class="edu-card-info">
              <span class="edu-period-badge">${escapeHtml(edu.period)}</span>
              <h4 class="edu-school-name">${escapeHtml(edu.school || edu.institution)}</h4>
              <p class="edu-degree">${escapeHtml(edu.degree || edu.major || edu.level)}</p>
              <p class="edu-desc">${escapeHtml(edu.desc || edu.description || '')}</p>
              ${edu.photo ? `
                <button type="button" class="clay-btn clay-btn-secondary edu-photo-toggle" aria-controls="${escapeHtml(photoPanelId)}" aria-expanded="false" data-show-label="${escapeHtml(photoShowLabel)}" data-hide-label="${escapeHtml(photoHideLabel)}">
                  ${escapeHtml(photoShowLabel)}
                </button>
                <div id="${escapeHtml(photoPanelId)}" class="edu-photo-container" hidden>
                  <a class="edu-photo-link" href="${escapeHtml(edu.photo)}" target="_blank" rel="noopener noreferrer">
                    <img class="edu-photo" src="${escapeHtml(edu.photo)}" alt="${escapeHtml(edu.photoAlt || edu.school || edu.institution || 'School photo')}" loading="lazy">
                  </a>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');

      dom.educationCardsList.querySelectorAll('.edu-photo-toggle').forEach(button => {
        button.addEventListener('click', () => {
          const photoPanel = button.nextElementSibling;
          const isExpanded = button.getAttribute('aria-expanded') === 'true';
          photoPanel.hidden = isExpanded;
          button.setAttribute('aria-expanded', String(!isExpanded));
          button.textContent = isExpanded ? button.dataset.showLabel : button.dataset.hideLabel;
        });
      });
    }

    // Render Certificates
    if (dom.certificatesCardsList) {
      const certs = data.certificates || [];
      dom.certificatesCardsList.innerHTML = certs.map(cert => {
        const isInProgress = cert.status === 'in-progress';
        return `
          <div class="clay-card cert-card">
            <div class="cert-card-icon" style="background-color: var(--clay-green-soft);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 7v14"></path>
                <path d="M3 18V5a1 1 0 0 1 1-1h4a4 4 0 0 1 4 4 4 4 0 0 1 4-4h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1z"></path>
              </svg>
            </div>
            <div class="cert-card-info">
              <div class="cert-top-row">
                <span class="cert-issuer-badge">${escapeHtml(cert.issuer)}</span>
                <span class="cert-year">${escapeHtml(cert.year || cert.date || '2025')}</span>
              </div>
              <h4 class="cert-title">${escapeHtml(cert.title || cert.name)}</h4>
              ${cert.credentialId ? `<p class="cert-credential-id">${isId ? 'ID Kredensial' : 'Credential ID'}: <code>${escapeHtml(cert.credentialId)}</code></p>` : ''}
              ${isInProgress ? `<span class="cert-status-badge">${isId ? 'Dalam Proses' : 'In Progress'}</span>` : ''}
              <button type="button" class="clay-btn clay-btn-secondary btn-cert-preview" data-id="${escapeHtml(cert.id || cert.title)}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <span>${isInProgress ? (isId ? 'Lihat Detail Pelatihan' : 'View Training Details') : (isId ? 'Lihat Sertifikat' : 'View Certificate')}</span>
              </button>
            </div>
          </div>
        `;
      }).join('');

      dom.certificatesCardsList.querySelectorAll('.btn-cert-preview').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          openCertModal(id);
        });
      });
    }
  }

  /**
   * Render Testimonials Cards
   */
  function renderTestimonials() {
    if (!dom.testimonialsGrid) return;
    const data = getData();
    const list = data.testimonials || [];

    dom.testimonialsGrid.innerHTML = list.map(item => {
      return `
        <div class="clay-card testimonial-card">
          <div class="testi-bubble-tail" aria-hidden="true"></div>
          <div class="testi-quote-icon">“</div>
          <p class="testi-quote-text">${escapeHtml(item.quote || item.text)}</p>
          <div class="testi-author-row">
            <div class="testi-avatar-circle" style="background-color: ${item.avatarBg || 'var(--clay-yellow)'};">
              <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="#FADBD8" stroke="#4A3B32" stroke-width="2"/>
                <circle cx="15" cy="18" r="2" fill="#4A3B32"/>
                <circle cx="25" cy="18" r="2" fill="#4A3B32"/>
                <path d="M17 25 Q20 28 23 25" stroke="#4A3B32" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="testi-author-meta">
              <h4 class="testi-name">${escapeHtml(item.name)}</h4>
              <p class="testi-role">${escapeHtml(item.role)}</p>
              <span class="testi-relation">${escapeHtml(item.relation || '')}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateStatsLabels() {
    const data = getData();
    if (!data.stats) return;

    data.stats.forEach(stat => {
      const card = document.querySelector(`[data-stat-id="${stat.id}"]`);
      if (card) {
        const label = card.querySelector('.stat-label');
        if (label) label.textContent = stat.label;
        const counter = card.querySelector('.counter');
        const count = stat.value !== undefined ? stat.value : stat.count;
        if (counter && count !== undefined) counter.setAttribute('data-target', count);
        const suffix = card.querySelector('.stat-suffix');
        if (suffix && stat.suffix !== undefined) suffix.textContent = stat.suffix;
        const description = card.querySelector('.stat-desc');
        if (description && stat.desc) description.textContent = stat.desc;
      }
    });
  }

  /* ====================================================================
   * 4. MODALS MANAGER (PROJECT, BLOG, CERTIFICATE)
   * ==================================================================== */
  function initModals() {
    // Tombol close modal
    dom.modalCloseButtons.forEach(btn => {
      btn.addEventListener('click', closeAllModals);
    });

    // Klik background overlay
    dom.modalOverlays.forEach(overlay => {
      overlay.addEventListener('click', closeAllModals);
    });

    if (dom.heroNoteButton) {
      dom.heroNoteButton.addEventListener('click', openHeroNote);
    }

    // Keyboard Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    closeAllModals();
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Kunci scroll background
  }

  function closeAllModals() {
    [dom.projectModal, dom.blogModal, dom.certModal, dom.siteSearchModal].forEach(modal => {
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.style.overflow = '';
  }

  function openHeroNote() {
    const hero = getData().ui.hero;
    if (!dom.blogModalBody || !hero.noteTitle || !hero.noteText) return;

    dom.blogModalBody.innerHTML = `
      <div class="modal-blog-header">
        <h2 class="modal-blog-title">${escapeHtml(hero.noteTitle)}</h2>
      </div>
      <div class="modal-blog-content">
        <p>${escapeHtml(hero.noteText)}</p>
      </div>
    `;
    openModal(dom.blogModal);
  }

  function initSiteSearch() {
    if (!dom.siteSearchModal || !dom.siteSearchInput || !dom.siteSearchResults) return;

    dom.siteSearchTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        if (
          trigger.classList.contains('site-search-trigger-mobile') &&
          dom.mobileDrawer &&
          dom.mobileDrawer.classList.contains('active') &&
          dom.mobileMenuBtn
        ) {
          dom.mobileMenuBtn.click();
        }
        openSiteSearch();
      });
    });

    dom.siteSearchInput.addEventListener('input', event => {
      renderSiteSearchResults(event.target.value);
    });

    dom.siteSearchResults.addEventListener('click', event => {
      if (event.target.closest('.site-search-result')) {
        closeAllModals();
      }
    });

    if (dom.langToggle) {
      dom.langToggle.addEventListener('click', () => {
        updateSiteSearchCopy();
        renderSiteSearchResults(dom.siteSearchInput.value);
      });
    }

    updateSiteSearchCopy();
    renderSiteSearchResults('');
  }

  function updateSiteSearchCopy() {
    const ui = getData().ui;
    const search = ui && ui.search ? ui.search : {};
    const buttonLabel = search.button || 'Search';

    if (dom.siteSearchTitle) {
      dom.siteSearchTitle.textContent = search.title || 'Search Portfolio';
    }
    if (dom.siteSearchInput) {
      dom.siteSearchInput.placeholder = search.placeholder || 'Search portfolio content...';
      dom.siteSearchInput.setAttribute('aria-label', search.placeholder || 'Search portfolio content...');
    }
    if (dom.siteSearchResults) {
      dom.siteSearchResults.setAttribute('aria-label', search.resultsLabel || 'Search results');
    }
    dom.siteSearchTriggers.forEach(trigger => {
      trigger.setAttribute('aria-label', buttonLabel);
      trigger.setAttribute('title', buttonLabel);
    });
  }

  function openSiteSearch() {
    updateSiteSearchCopy();
    renderSiteSearchResults('');
    openModal(dom.siteSearchModal);
    dom.siteSearchInput.focus();
  }

  function renderSiteSearchResults(query) {
    if (!dom.siteSearchResults) return;

    const ui = getData().ui;
    const search = ui && ui.search ? ui.search : {};
    const normalizedQuery = query.trim().toLocaleLowerCase();

    if (!normalizedQuery) {
      dom.siteSearchResults.innerHTML = `<p class="site-search-empty">${escapeHtml(search.hint || 'Type a keyword to search.')}</p>`;
      return;
    }

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    const matches = Array.from(document.querySelectorAll('main section[id]'))
      .map(section => {
        const content = (section.innerText || section.textContent || '').replace(/\s+/g, ' ').trim();
        const normalizedContent = content.toLocaleLowerCase();
        const heading = section.querySelector('h1, h2, .project-group-title');
        const title = heading
          ? heading.textContent.trim()
          : (section.id === 'stats' ? search.statsTitle || 'Stats' : section.id);

        return {
          id: section.id,
          title,
          content,
          normalizedContent,
          matches: terms.every(term => normalizedContent.includes(term)),
          titleMatch: title.toLocaleLowerCase().includes(normalizedQuery)
        };
      })
      .filter(result => result.matches)
      .sort((a, b) => Number(b.titleMatch) - Number(a.titleMatch))
      .slice(0, 8);

    if (!matches.length) {
      dom.siteSearchResults.innerHTML = `<p class="site-search-empty" role="status">${escapeHtml(search.noResults || 'No matching results found.')}</p>`;
      return;
    }

    dom.siteSearchResults.innerHTML = matches.map(result => {
      const exactMatch = result.normalizedContent.indexOf(normalizedQuery);
      const matchPosition = exactMatch >= 0 ? exactMatch : result.normalizedContent.indexOf(terms[0]);
      const start = Math.max(0, matchPosition - 45);
      const end = Math.min(result.content.length, matchPosition + normalizedQuery.length + 75);
      const snippet = `${start > 0 ? '…' : ''}${result.content.slice(start, end)}${end < result.content.length ? '…' : ''}`;

      return `
        <a class="site-search-result" href="#${escapeHtml(result.id)}">
          <span class="site-search-result-title">${escapeHtml(result.title)}</span>
          <span class="site-search-result-snippet">${escapeHtml(snippet)}</span>
        </a>
      `;
    }).join('');
  }

  /**
   * Modal Detail Proyek
   */
  function openProjectModal(id) {
    const data = getData();
    const project = (data.projects || []).find(p => p.id === id);
    if (!project || !dom.projectModalBody) return;

    const isId = state.currentLang === 'id';
    const featuresList = (project.features || []).map(f =>
      `<li><span class="feat-bullet">✓</span> <span>${escapeHtml(f)}</span></li>`
    ).join('');

    const techPills = (project.tech || []).map(t =>
      `<span class="clay-pill-tech">${escapeHtml(t)}</span>`
    ).join('');

    dom.projectModalBody.innerHTML = `
      <div class="modal-project-header">
        <div class="modal-badge-row">
          <span class="clay-badge">${getCategoryLabel(project.category)}</span>
          <span class="modal-date-tag">Proyek Kelas X PPLG A</span>
        </div>
        <h2 class="modal-project-title">${escapeHtml(project.title)}</h2>
      </div>

      <div class="modal-project-visual">
        ${project.svgIcon || getProjectFallbackSvg(project.category)}
      </div>

      <div class="modal-project-section">
        <h3 class="modal-sec-title">${isId ? 'Deskripsi Lengkap' : 'Full Description'}</h3>
        <p class="modal-long-desc">${escapeHtml(project.fullDesc || project.shortDesc)}</p>
      </div>

      ${project.features && project.features.length ? `
        <div class="modal-project-section">
          <h3 class="modal-sec-title">${isId ? 'Fitur Utama' : 'Key Features'}</h3>
          <ul class="modal-features-list">
            ${featuresList}
          </ul>
        </div>
      ` : ''}

      <div class="modal-project-section">
        <h3 class="modal-sec-title">${isId ? 'Teknologi yang Digunakan' : 'Technologies Used'}</h3>
        <div class="modal-tech-row">
          ${techPills}
        </div>
      </div>

      <div class="modal-project-actions">
        ${project.liveDemoUrl && project.liveDemoUrl !== '#' ? `
          <a href="${escapeHtml(project.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="clay-btn clay-btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            <span>${isId ? 'Buka Live Demo' : 'Launch Live Demo'}</span>
          </a>
        ` : ''}
        ${project.githubUrl && project.githubUrl !== '#' ? `
          <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="clay-btn clay-btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>${isId ? 'Repositori GitHub' : 'GitHub Repository'}</span>
          </a>
        ` : ''}
      </div>
    `;

    openModal(dom.projectModal);
  }

  function initScratchProjects() {
    const cards = document.querySelectorAll('.scratch-project-card');
    if (!cards.length || !dom.projectModalBody) return;

    const openScratchModal = (projectId, projectTitle, previewSrc) => {
      dom.projectModalBody.innerHTML = `
        <div class="scratch-modal-header">
          <span class="clay-badge">Scratch</span>
          <h2 class="modal-project-title">${escapeHtml(projectTitle)}</h2>
        </div>
        <div class="scratch-modal-preview">
          <iframe
            src="${escapeHtml(previewSrc)}"
            title="Pratinjau ${escapeHtml(projectTitle)}"
            allowtransparency="true"
            allowfullscreen>
          </iframe>
        </div>
        <div class="modal-project-actions">
          <a href="https://scratch.mit.edu/projects/${encodeURIComponent(projectId)}"
             target="_blank"
             rel="noopener noreferrer"
             class="clay-btn clay-btn-primary">
            Buka di Scratch
          </a>
        </div>
      `;
      openModal(dom.projectModal);
    };

    cards.forEach(card => {
      const projectTitle = card.querySelector('.scratch-project-info h3').textContent.trim();
      const previewSrc = card.dataset.previewSrc;

      card.addEventListener('click', (event) => {
        if (event.target.closest('.scratch-preview-btn')) {
          event.stopPropagation();
        }
        openScratchModal(card.dataset.scratchId, projectTitle, previewSrc);
      });

      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openScratchModal(card.dataset.scratchId, projectTitle, previewSrc);
        }
      });
    });
  }

  /**
   * Modal Baca Catatan Belajar (Blog)
   */
  function openBlogModal(id) {
    const data = getData();
    const post = (data.blog || []).find(b => b.id === id);
    if (!post || !dom.blogModalBody) return;

    const isId = state.currentLang === 'id';

    dom.blogModalBody.innerHTML = `
      <div class="modal-blog-header">
        <div class="modal-badge-row">
          <span class="blog-date-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            ${escapeHtml(post.date)}
          </span>
          <span class="blog-read-time">⏳ ${escapeHtml(post.readTime)}</span>
        </div>
        <h2 class="modal-blog-title">${escapeHtml(post.title)}</h2>
        <p class="modal-author-credit">Ditulis oleh: <strong>Puteri Salsabila</strong> (X PPLG A)</p>
      </div>

      <div class="modal-blog-content">
        ${post.content || `<p>${escapeHtml(post.excerpt)}</p>`}
      </div>

      <div class="modal-blog-footer">
        <div class="clay-card blog-takeaway-card">
          <h4>💡 ${isId ? 'Pesan Pembelajaran' : 'Key Takeaway'}</h4>
          <p>${isId ? 'Konsistensi mencatat hal kecil akan mempercepat penguasaan logika koding kita.' : 'Documenting what you learn turns abstract concepts into real problem-solving superpowers.'}</p>
        </div>
      </div>
    `;

    openModal(dom.blogModal);
  }

  /**
   * Modal Preview Sertifikat
   */
  function openCertModal(id) {
    const data = getData();
    const cert = (data.certificates || []).find(c => (c.id === id || c.title === id));
    if (!cert || !dom.certModalBody) return;

    const isId = state.currentLang === 'id';
    const isInProgress = cert.status === 'in-progress';
    const topicsList = (cert.topics || cert.skills || []).map(t =>
      `<span class="clay-pill-tech">${escapeHtml(t)}</span>`
    ).join('');

    dom.certModalBody.innerHTML = `
      <div class="modal-cert-card clay-card">
        <div class="cert-progress-icon" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 6v6l4 2"></path>
          </svg>
        </div>
        <span class="cert-modal-issuer">${escapeHtml(cert.issuer)}</span>
        <h2 class="cert-modal-title">${escapeHtml(cert.title || cert.name)}</h2>
        <p class="cert-modal-recipient">${isId ? 'Diberikan kepada:' : 'Awarded to:'} <strong>Puteri Salsabila</strong></p>
        <p class="cert-modal-desc">${escapeHtml(cert.desc || '')}</p>

        <div class="cert-modal-meta">
          <div>
            <span class="cert-meta-label">${isId ? 'Tahun' : 'Year'}:</span>
            <span class="cert-meta-val">${escapeHtml(cert.year || cert.date || '2025')}</span>
          </div>
          ${cert.credentialId ? `
            <div>
              <span class="cert-meta-label">${isId ? 'ID Kredensial' : 'Credential ID'}:</span>
              <span class="cert-meta-val"><code>${escapeHtml(cert.credentialId)}</code></span>
            </div>
          ` : ''}
        </div>

        ${topicsList ? `
          <div class="cert-modal-topics">
            <h4>${isInProgress ? (isId ? 'Materi yang Dipelajari' : "Topics I'm Studying") : (isId ? 'Kompetensi yang Diuji' : 'Skills Verified')}:</h4>
            <div class="modal-tech-row">${topicsList}</div>
          </div>
        ` : ''}

        ${cert.evidenceImage ? `
          <figure class="cert-evidence">
            <figcaption class="cert-evidence-title">${isId ? 'Bukti Belajar' : 'Learning Evidence'}</figcaption>
            <a href="${escapeHtml(cert.evidenceImage)}" target="_blank" rel="noopener noreferrer">
              <img src="${escapeHtml(cert.evidenceImage)}" alt="${escapeHtml(cert.evidenceAlt || (isId ? 'Bukti belajar pelatihan' : 'Training learning evidence'))}" loading="lazy">
            </a>
          </figure>
        ` : ''}

        <div class="cert-modal-status-badge">
          <span>Status:</span>
          <span class="cert-status-badge">${isInProgress ? (isId ? 'Dalam Proses' : 'In Progress') : (isId ? 'Selesai' : 'Completed')}</span>
        </div>
      </div>
    `;

    openModal(dom.certModal);
  }

  /* ====================================================================
   * 5. FILTER & SEARCH HANDLER
   * ==================================================================== */
  function initFilterAndSearch() {
    // Tombol Filter Kategori
    dom.filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        dom.filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.activeCategory = btn.getAttribute('data-category') || 'all';

        animateBtnSquish(btn);
        renderProjects();
      });
    });

    // Input Pencarian Real-Time
    if (dom.projectSearch) {
      dom.projectSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderProjects();
      });
    }
  }

  /* ====================================================================
   * 6. INTERACTIVE NUMBER COUNTER ANIMATION
   * ==================================================================== */
  function initCounters() {
    if (!dom.statsSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !state.hasAnimatedStats) {
          state.hasAnimatedStats = true;
          animateAllCounters();
        }
      });
    }, { threshold: 0.25 });

    observer.observe(dom.statsSection);
  }

  function animateAllCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
      const duration = 1800; // ms
      const startTime = performance.now();

      function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: easeOutCubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeOut * target);

        counter.textContent = currentVal.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          counter.textContent = target.toLocaleString();
        }
      }

      requestAnimationFrame(updateNumber);
    });
  }

  /* ====================================================================
   * 7. SKILL PROGRESS BAR ANIMATION
   * ==================================================================== */
  function initSkillMeterAnimation() {
    if (!dom.skillsSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !state.hasAnimatedSkills) {
          state.hasAnimatedSkills = true;
          animateSkillBars();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(dom.skillsSection);
  }

  function animateSkillBars() {
    const fills = document.querySelectorAll('.clay-meter-fill');
    fills.forEach(fill => {
      const targetPercent = fill.getAttribute('data-percent') || '0';
      setTimeout(() => {
        fill.style.width = targetPercent + '%';
      }, 150);
    });
  }

  /* ====================================================================
   * 8. CONTACT FORM HANDLER
   * ==================================================================== */
  function initContactForm() {
    if (!dom.contactForm) return;

    const draftKey = 'portfolio-contact-draft';
    const draftInputs = ['contact-name', 'contact-email', 'contact-subject', 'contact-message'];
    let savedDraft = null;

    try {
      savedDraft = JSON.parse(localStorage.getItem(draftKey));
    } catch (_) {
      savedDraft = null;
    }

    draftInputs.forEach(id => {
      const input = document.getElementById(id);
      if (!input || !savedDraft) return;
      const fieldName = id.replace('contact-', '');
      if (typeof savedDraft[fieldName] === 'string') input.value = savedDraft[fieldName];
    });

    dom.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      let isValid = true;

      // Validasi Nama
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showFieldError(nameInput, 'name-error');
        isValid = false;
      } else {
        clearFieldError(nameInput, 'name-error');
      }

      // Validasi Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
        showFieldError(emailInput, 'email-error');
        isValid = false;
      } else {
        clearFieldError(emailInput, 'email-error');
      }

      // Validasi Subjek
      if (!subjectInput.value.trim() || subjectInput.value.trim().length < 3) {
        showFieldError(subjectInput, 'subject-error');
        isValid = false;
      } else {
        clearFieldError(subjectInput, 'subject-error');
      }

      // Validasi Pesan
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        showFieldError(messageInput, 'message-error');
        isValid = false;
      } else {
        clearFieldError(messageInput, 'message-error');
      }

      if (!isValid) {
        const data = getData();
        const errorMsg = data.ui.contact.invalidForm || 'Please check your form entries';
        showToast(errorMsg, 3000);
        dom.contactForm.querySelector('.input-invalid')?.focus();
        return;
      }

      const submitBtn = document.getElementById('contact-submit-btn');
      if (submitBtn) {
        animateBtnSquish(submitBtn);
        submitBtn.disabled = true;
      }

      const subject = encodeURIComponent(subjectInput.value.trim());
      const body = encodeURIComponent(
        `Nama: ${nameInput.value.trim()}\n` +
        `Email: ${emailInput.value.trim()}\n\n` +
        `${messageInput.value.trim()}`
      );

      const data = getData();
      const status = document.getElementById('contact-status');
      const statusMsg = data.ui.contact.emailOpening;
      if (status) status.textContent = statusMsg;
      showToast(statusMsg, 4500);

      localStorage.removeItem(draftKey);
      dom.contactForm.reset();
      if (submitBtn) submitBtn.disabled = false;
      window.location.href = `mailto:puterisalsabila2427@gmail.com?subject=${subject}&body=${body}`;
    });

    // Hapus error saat user mengetik kembali dan simpan draf
    ['contact-name', 'contact-email', 'contact-subject', 'contact-message'].forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('input', () => {
          input.classList.remove('input-invalid');
          const errorSpan = document.getElementById(id.replace('contact-', '') + '-error');
          if (errorSpan) errorSpan.style.display = 'none';

          const draft = {};
          draftInputs.forEach(draftId => {
            draft[draftId.replace('contact-', '')] =
              document.getElementById(draftId)?.value || '';
          });
          localStorage.setItem(draftKey, JSON.stringify(draft));
        });
      }
    });
  }

  function showFieldError(inputEl, errorId) {
    if (!inputEl) return;
    inputEl.classList.add('input-invalid');
    const err = document.getElementById(errorId);
    if (err) err.style.display = 'block';
  }

  function clearFieldError(inputEl, errorId) {
    if (!inputEl) return;
    inputEl.classList.remove('input-invalid');
    const err = document.getElementById(errorId);
    if (err) err.style.display = 'none';
  }

  /* ====================================================================
   * 9. DOWNLOAD CV (PRINT RESUME VIEW)
   * ==================================================================== */
  function initDownloadCv() {
    dom.downloadCvButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        animateBtnSquish(btn);
        const msg = state.currentLang === 'id'
          ? '📄 Menyiapkan dokumen resume Puteri Salsabila untuk cetak / simpan PDF...'
          : '📄 Preparing Puteri Salsabila’s resume for print / save PDF...';
        showToast(msg, 2500);

        setTimeout(() => {
          window.print();
        }, 600);
      });
    });
  }

  /* ====================================================================
   * 10. BACK TO TOP BUTTON
   * ==================================================================== */
  function initBackToTop() {
    if (!dom.backToTopBtn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        dom.backToTopBtn.classList.add('visible');
      } else {
        dom.backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    dom.backToTopBtn.addEventListener('click', () => {
      animateBtnSquish(dom.backToTopBtn);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ====================================================================
   * 11. MOBILE DRAWER NAVIGATION
   * ==================================================================== */
  function initMobileDrawer() {
    if (!dom.mobileMenuBtn || !dom.mobileDrawer) return;

    function openDrawer() {
      dom.mobileDrawer.classList.add('active');
      dom.mobileDrawer.setAttribute('aria-hidden', 'false');
      dom.mobileMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';

      const hamburgerIcon = dom.mobileMenuBtn.querySelector('.hamburger-icon');
      const closeIcon = dom.mobileMenuBtn.querySelector('.close-icon');
      if (hamburgerIcon) hamburgerIcon.style.display = 'none';
      if (closeIcon) closeIcon.style.display = 'block';
    }

    function closeDrawer() {
      dom.mobileDrawer.classList.remove('active');
      dom.mobileDrawer.setAttribute('aria-hidden', 'true');
      dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';

      const hamburgerIcon = dom.mobileMenuBtn.querySelector('.hamburger-icon');
      const closeIcon = dom.mobileMenuBtn.querySelector('.close-icon');
      if (hamburgerIcon) hamburgerIcon.style.display = 'block';
      if (closeIcon) closeIcon.style.display = 'none';
    }

    dom.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = dom.mobileDrawer.classList.contains('active');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (dom.mobileDrawerClose) {
      dom.mobileDrawerClose.addEventListener('click', closeDrawer);
    }

    // Tutup drawer jika salah satu link di dalamnya diklik
    dom.mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });
  }

  /* ====================================================================
   * 12. ACTIVE NAVBAR LINK HIGHLIGHT ON SCROLL
   * ==================================================================== */
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 120;

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          dom.navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { passive: true });
  }

  /* ====================================================================
   * 13. TOAST NOTIFICATION UTILITY
   * ==================================================================== */
  let toastTimer = null;

  function showToast(message, duration = 3000) {
    if (!dom.toast || !dom.toastMessage) return;

    clearTimeout(toastTimer);
    dom.toastMessage.textContent = message;
    dom.toast.classList.add('visible');

    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('visible');
    }, duration);
  }

  /* ====================================================================
   * 14. HELPER UTILITIES
   * ==================================================================== */
  function animateBtnSquish(el) {
    if (!el) return;
    el.style.transform = 'translateY(4px) scale(0.96)';
    setTimeout(() => {
      el.style.transform = '';
    }, 180);
  }

  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getProjectFallbackSvg(category) {
    switch (category) {
      case 'game':
        return `
          <svg viewBox="0 0 200 120" width="100%" height="100%" fill="none" class="clay-card-thumb-svg">
            <rect width="200" height="120" rx="16" fill="#D7BDE2"/>
            <rect x="50" y="30" width="100" height="60" rx="14" fill="#BB8FCE" stroke="#4A3B32" stroke-width="3"/>
            <circle cx="75" cy="60" r="10" fill="#FFE082" stroke="#4A3B32" stroke-width="2"/>
            <circle cx="125" cy="50" r="7" fill="#FF8A5B" stroke="#4A3B32" stroke-width="2"/>
            <circle cx="138" cy="68" r="7" fill="#AED581" stroke="#4A3B32" stroke-width="2"/>
          </svg>
        `;
      case 'uiux':
        return `
          <svg viewBox="0 0 200 120" width="100%" height="100%" fill="none" class="clay-card-thumb-svg">
            <rect width="200" height="120" rx="16" fill="#FFB7B2"/>
            <rect x="35" y="25" width="60" height="70" rx="10" fill="#FFFFFF" stroke="#4A3B32" stroke-width="3"/>
            <rect x="105" y="25" width="60" height="70" rx="10" fill="#FFFFFF" stroke="#4A3B32" stroke-width="3"/>
            <line x1="45" y1="45" x2="85" y2="45" stroke="#FF8A5B" stroke-width="4" stroke-linecap="round"/>
            <line x1="115" y1="45" x2="155" y2="45" stroke="#AED581" stroke-width="4" stroke-linecap="round"/>
          </svg>
        `;
      case 'app':
        return `
          <svg viewBox="0 0 200 120" width="100%" height="100%" fill="none" class="clay-card-thumb-svg">
            <rect width="200" height="120" rx="16" fill="#FFE082"/>
            <rect x="60" y="20" width="80" height="80" rx="18" fill="#FFF9C4" stroke="#4A3B32" stroke-width="3"/>
            <rect x="70" y="32" width="60" height="16" rx="6" fill="#4A3B32"/>
            <circle cx="78" cy="60" r="5" fill="#FF8A5B"/>
            <circle cx="100" cy="60" r="5" fill="#AED581"/>
            <circle cx="122" cy="60" r="5" fill="#D7BDE2"/>
          </svg>
        `;
      default: // web
        return `
          <svg viewBox="0 0 200 120" width="100%" height="100%" fill="none" class="clay-card-thumb-svg">
            <rect width="200" height="120" rx="16" fill="#AEE2F6"/>
            <rect x="30" y="20" width="140" height="80" rx="12" fill="#FFFFFF" stroke="#4A3B32" stroke-width="3"/>
            <circle cx="45" cy="32" r="3.5" fill="#FF8A5B"/>
            <circle cx="56" cy="32" r="3.5" fill="#FFE082"/>
            <circle cx="67" cy="32" r="3.5" fill="#AED581"/>
            <rect x="42" y="44" width="116" height="46" rx="6" fill="#EBF8FF"/>
          </svg>
        `;
    }
  }

  /**
   * Kamus fallback jika data.js belum dimuat atau memuat struktur alternatif
   */
  function getFallbackData(lang) {
    const isId = lang === 'id';
    return {
      ui: {
        nav: {
          home: isId ? "Beranda" : "Home",
          about: isId ? "Tentang" : "About",
          skills: isId ? "Keahlian" : "Skills",
          projects: isId ? "Proyek" : "Projects",
          experience: isId ? "Pengalaman" : "Experience",
          education: isId ? "Pendidikan" : "Education",
          testimonials: isId ? "Testimoni" : "Testimonials",
          blog: isId ? "Catatan" : "Blog",
          contact: isId ? "Kontak" : "Contact"
        },
        search: {
          button: isId ? "Cari" : "Search",
          title: isId ? "Cari di Portofolio" : "Search Portfolio",
          placeholder: isId ? "Cari proyek, keahlian, pengalaman..." : "Search projects, skills, experience...",
          hint: isId ? "Ketik kata kunci untuk mulai mencari." : "Type a keyword to search the portfolio.",
          noResults: isId ? "Tidak ada hasil yang cocok." : "No matching results found.",
          resultsLabel: isId ? "Hasil pencarian" : "Search results",
          statsTitle: isId ? "Statistik" : "Stats"
        },
        hero: {
          badge: isId ? "Siswi Kelas X PPLG A • SMKN 1 Jakarta" : "10th Grade Software & Game Dev Student",
          greeting: isId ? "Halo, Aku Puteri!" : "Hi, I'm Puteri!",
          title: isId ? "Merakit Web Ceria, Interaktif & Bermanfaat 🚀" : "Building Cheerful, Interactive & Useful Web 🚀",
          subtitle: isId ? "Siswi kelas 10 program keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) yang gemar mendesain antarmuka plastisin yang ramah disentuh, menulis kode terstruktur, dan terus bertumbuh setiap hari." : "10th grade student at SMKN 1 Jakarta majoring in Software & Game Development, passionate about tactile clay UI, clean code, and joyful learning.",
          ctaProjects: isId ? "Jelajahi Proyek" : "Explore Projects",
          downloadCv: isId ? "Unduh CV (PDF)" : "Download CV (PDF)",
          ctaContact: isId ? "Hubungi Saya" : "Get In Touch",
          noteButton: isId ? "Catatan Kecil" : "A Little Note",
          noteTitle: isId ? "Catatan Kecil" : "A Little Note",
          noteText: isId ? "Masih dalam proses belajar dan berkembang di dunia PPLG. Senang mencoba hal baru, membuat proyek kreatif, dan terus meningkatkan kemampuan coding" : "Still learning and growing in the PPLG field. I enjoy trying new things, creating creative projects, and continuing to improve my coding skills."
        },
        projects: {
          filterAll: isId ? "Semua" : "All",
          filterWeb: isId ? "Website" : "Website",
          filterUiux: isId ? "UI/UX Design" : "UI/UX Design",
          filterGame: isId ? "Mini Game" : "Mini Game",
          filterApp: isId ? "Alat Bantu" : "Tools",
          searchPlaceholder: isId ? "Cari karya (misal: kalkulator, game, web)..." : "Search works (e.g. calculator, game, web)...",
          btnDetail: isId ? "Detail Proyek" : "View Details"
        }
      },
      stats: [
        { id: "projectsCompleted", label: isId ? "Proyek Selesai" : "Completed Projects", value: 8, suffix: "+" },
        { id: "certs", label: isId ? "Pelatihan Berjalan" : "Training in Progress", value: 1, suffix: "" },
        { id: "gamesDeveloped", label: isId ? "Game Dikembangkan" : "Games Developed", value: 3, suffix: "+", desc: isId ? "Game menggunakan Scratch" : "Games created with Scratch" },
        { id: "organizationalExperience", label: isId ? "Pengalaman Organisasi" : "Organizational Experience", value: 1, suffix: "" }
      ],
      projects: [
        {
          id: "kalkulator-clay",
          title: isId ? "Kalkulator Clay 3D Interaktif" : "Interactive Clay 3D Calculator",
          category: "app",
          shortDesc: isId ? "Kalkulator berbasis web dengan efek taktil tombol plastisin dan suara klik ceria." : "A web calculator with soft tactile clay buttons, playful squish animations, and calculation history.",
          fullDesc: isId ? "Aplikasi kalkulator ini dibuat untuk mengasah pemahaman logika JavaScript DOM dan sistem layout CSS Grid. Menampilkan tombol clay 3D yang dapat ditekan dengan animasi squish lembut, riwayat kalkulasi, serta tema warna pastel yang bersahabat untuk teman-teman sekelas." : "Built to master JavaScript DOM logic and CSS Grid styling. Features tactile 3D clay buttons with responsive squish transitions, persistent calculation history, and pastel palettes.",
          features: isId ? ["Operasi aritmatika dasar & tanda kurung", "Animasi squish tombol clay 3D responsif", "Dukungan input keyboard fisik", "Tampilan riwayat kalkulasi otomatis"] : ["Basic arithmetic & bracket support", "Tactile 3D button squish effects", "Physical keyboard input support", "Automatic calculation history"],
          tech: ["HTML5", "CSS3 Claymorphism", "Vanilla JS"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        },
        {
          id: "mading-digital-pplg",
          title: isId ? "Portal Mading Digital Kelas X PPLG A" : "Digital Bulletin Board of X PPLG A",
          category: "web",
          shortDesc: isId ? "Papan pengumuman dan karya digital siswa kelas X PPLG A berbasis web responsif." : "A digital notice board and student showcase portal for class X PPLG A at SMKN 1 Jakarta.",
          fullDesc: isId ? "Portal web untuk mempublikasikan pengumuman kelas, jadwal piket harian, dan galeri karya koding teman-teman X PPLG A. Dilengkapi dengan filter kategori pengumuman dan penyimpanan lokal (localStorage) untuk catatan pesan interaktif." : "A bulletin portal for class announcements, daily duty schedules, and peer project showcases. Built with category filters and localStorage note pinning.",
          features: isId ? ["Katalog pengumuman kelas real-time", "Filter kategori pengumuman & jadwal", "Kartu pesan sticky note gaya clay", "Desain sepenuhnya responsif di smartphone"] : ["Real-time class announcement catalog", "Category filters & schedules", "Clay sticky note cards", "Fully mobile-responsive layout"],
          tech: ["HTML5 Semantik", "CSS Flexbox/Grid", "JavaScript LocalStorage"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        },
        {
          id: "kuis-koding-pelajar",
          title: isId ? "Kuis Cerdas Cermat Koding Pelajar" : "Student Coding Quiz Mini Game",
          category: "game",
          shortDesc: isId ? "Mini game trivia logika HTML, CSS, dan algoritma dasar untuk pemula." : "A cheerful trivia game testing basic HTML, CSS, and algorithmic logic for coding beginners.",
          fullDesc: isId ? "Game kuis interaktif yang dirancang untuk membantu rekan-rekan sekelas mengingat konsep dasar pemrograman web dengan seru. Menggunakan sound effect sintetis Web Audio API, hitung mundur waktu bertempo ceria, dan papan skor akhir dengan bintang clay." : "Designed to help classmates memorize web concepts joyfully. Features synthesized Web Audio API sound effects, countdown timer, and a star-rated scorecard.",
          features: isId ? ["Bank soal seputar HTML, CSS, dan logika JS", "Penghitung waktu dinamis (timer bar)", "Sistem skor dan feedback jawaban instan", "Efek konfeti visual saat meraih skor tinggi"] : ["Curated questions on HTML, CSS, and JS", "Dynamic progress countdown bar", "Instant score and explanation feedback", "Celebratory visual confetti effect"],
          tech: ["JavaScript Game Logic", "CSS Animations", "Web Audio API"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        },
        {
          id: "redesain-web-perpus",
          title: isId ? "Redesain UI Website Perpustakaan Sekolah" : "School Library UI Redesign Concept",
          category: "uiux",
          shortDesc: isId ? "Konsep antarmuka modern, bersih, dan ramah pengguna untuk sistem perpus SMK." : "A friendly and tactile user interface redesign concept for SMKN 1 Jakarta school library.",
          fullDesc: isId ? "Studi kasus perancangan ulang antarmuka sistem peminjaman buku perpustakaan sekolah. Berangkat dari keluhan siswa mengenai sistem lama yang kaku, konsep ini mengusung hierarki visual yang jelas, kartu buku taktil, dan navigasi ramah sentuhan layar." : "A UI/UX redesign study for the school library catalog system. Features accessible color contrasts, tactile book cards, and intuitive mobile search.",
          features: isId ? ["Wireframe resolusi tinggi di Figma", "Sistem desain warna ramah siswa", "Prototipe interaktif clickable flow", "Peningkatan keterbacaan tipografi"] : ["High-fidelity Figma wireframes", "Student-friendly color system", "Clickable prototype user flow", "Enhanced typography readability"],
          tech: ["Figma UI Design", "User Flow Mapping", "Wireframing"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        },
        {
          id: "cuaca-pelajar",
          title: isId ? "Aplikasi Prakiraan Cuaca Pelajar" : "Student Weather Forecast Web App",
          category: "web",
          shortDesc: isId ? "Informasi cuaca kota Jakarta dengan ilustrasi awan plastisin 3D animasi dinamis." : "Jakarta weather companion featuring animated clay clouds and student activity advice.",
          fullDesc: isId ? "Aplikasi cuaca sederhana yang menampilkan suhu, kelembapan, dan prakiraan kondisi harian di Jakarta. Dilengkapi saran pakaian sekolah (misal: 'Bawa payung lipat!' atau 'Cuaca cerah untuk olahraga di lapangan') dan visual awan plastisin 3D yang berubah sesuai kondisi." : "A weather web application showing temperature, humidity, and daily school activity tips. Highlights animated 3D clay weather conditions.",
          features: isId ? ["Fetch data API cuaca publik", "Ilustrasi cuaca 3D clay dinamis", "Rekomendasi aktivitas siswa sekolah", "Konversi satuan suhu Celsius & Fahrenheit"] : ["Public weather API integration", "Dynamic 3D clay weather icons", "School-day friendly advice", "Celsius & Fahrenheit toggle"],
          tech: ["Fetch API", "Async/Await JS", "CSS3 Transitions"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        },
        {
          id: "todo-jurnal-belajar",
          title: isId ? "To-Do List & Jurnal Belajar Harian" : "Daily Study Journal & Task Planner",
          category: "app",
          shortDesc: isId ? "Aplikasi manajemen tugas sekolah dan catatan target belajar harian siswa PPLG." : "Task planner and reflection log for 10th-grade software engineering coursework.",
          fullDesc: isId ? "Aplikasi pengelola jadwal tugas harian yang dilengkapi fitur checklist dengan animasi centang pegas (bouncy checkmark), filter tugas prioritas, dan input catatan refleksi apa yang dipelajari hari ini. Data disimpan aman di peramban." : "Helps classmates organize homework and daily coding milestones. Features bouncy checkbox interactions, priority tags, and persistent reflection logs.",
          features: isId ? ["Tambah, edit, dan hapus tugas (CRUD)", "Penyimpanan otomatis di localStorage", "Kategori tugas produktif PPLG & umum", "Indikator persentase tugas selesai"] : ["Full task CRUD functionality", "Automatic localStorage persistence", "Vocational & general subjects tags", "Completion progress percentage"],
          tech: ["Vanilla JavaScript", "LocalStorage", "Clay CSS Form"],
          liveDemoUrl: "#",
          githubUrl: "https://github.com"
        }
      ],
      experience: [
        {
          period: isId ? "November 2025" : "November 2025",
          role: isId ? "Peserta Lomba Web Design Pelajar SMK" : "SMK Student Web Design Competitor",
          organization: isId ? "Dinas Pendidikan DKI Jakarta" : "Jakarta Education Board",
          desc: isId ? "Mewakili sekolah dalam kompetisi pembuatan landing page bertema 'Pendidikan Digital Ramah Pelajar' dengan tenggat waktu 6 jam live coding." : "Represented the school in creating an accessible digital education landing page during a 6-hour live coding challenge.",
          highlights: isId ? ["Mendapatkan predikat 5 Besar Kategori Desain Terkreatif", "Menerapkan struktur HTML5 semantik dan aksesibilitas ramah kontras"] : ["Awarded Top 5 Most Creative Design", "Implemented semantic HTML5 and accessible contrasts"]
        },
        {
          period: isId ? "September 2025" : "September 2025",
          role: isId ? "Peserta Mini-Bootcamp Frontend Siswa SMK" : "Frontend Bootcamp Participant",
          organization: "Komunitas Belajar Coding Nusantara",
          desc: isId ? "Mengikuti pelatihan intensif selama 4 minggu yang berfokus pada penguasaan modern CSS layout (Flexbox/Grid), dasar DOM JavaScript, dan Git flow." : "Completed a 4-week intensive training focusing on modern CSS layouts, JavaScript DOM, and Git collaboration workflows.",
          highlights: isId ? ["Lulus dengan predikat Proyek Terbaik Batch 4", "Mempublikasikan repositori GitHub portofolio pertama"] : ["Graduated with Best Project recognition", "Published first public GitHub portfolio repository"]
        }
      ],
      education: [
        {
          period: "2024 - " + (isId ? "Sekarang" : "Present"),
          school: "SMK Negeri 1 Jakarta",
          degree: isId ? "Kelas X - Pengembangan Perangkat Lunak dan Gim (PPLG)" : "10th Grade - Software & Game Development (PPLG)",
          desc: isId ? "Fokus pada algoritma dasar, pemrograman web (HTML, CSS, JS), pemodelan sistem, dan estetika antarmuka." : "Focusing on fundamental algorithms, modern web development, and interactive game logic."
        },
        {
          period: "2021 - 2024",
          school: "SMP Negeri 12 Jakarta",
          degree: isId ? "Lulusan Sekolah Menengah Pertama" : "Junior High School Diploma",
          desc: isId ? "Aktif dalam klub komputer sekolah dan meraih predikat nilai ujian kelulusan memuaskan di bidang sains & matematika." : "Active in school computer club, graduating with honors in science and mathematics."
        }
      ],
      certificates: [
        {
          id: "cert-dicoding-web",
          title: isId ? "Belajar Dasar Pemrograman Web" : "Basic Web Programming Certificate",
          issuer: "Dicoding Indonesia",
          year: "2025",
          credentialId: "DICODING-WEB-2025-9982",
          desc: isId ? "Mempelajari sintaks semantik HTML5, teknik styling CSS3 modern, flexbox, dan pembuatan layout responsif yang ramah mobile." : "Covered semantic HTML5, modern CSS3 styling, flexbox layouts, and mobile-friendly web standards.",
          skills: ["HTML5", "CSS3", "Responsive Web Design"]
        },
        {
          id: "cert-fcc-rwd",
          title: "Responsive Web Design Certification",
          issuer: "freeCodeCamp",
          year: "2025",
          credentialId: "FCC-RWD-CERT-7731",
          desc: isId ? "Menyelesaikan 5 proyek web mandiri mencakup Tribute Page, Survey Form, Product Landing Page, Technical Documentation, dan Portfolio." : "Completed 300 hours of coursework and 5 independent responsive projects.",
          skills: ["CSS Grid", "Flexbox", "Media Queries", "Accessibility"]
        },
        {
          id: "cert-skilvul-js",
          title: isId ? "JavaScript Dasar untuk Siswa SMK" : "Fundamental JavaScript for Students",
          issuer: "Skilvul",
          year: "2025",
          credentialId: "SKV-JS-SMK-2025-412",
          desc: isId ? "Menguasai variabel, tipe data, pengkondisian logika, fungsi, array, manipulasi DOM, dan event listener." : "Mastered variables, conditionals, arrays, functions, and interactive DOM manipulation.",
          skills: ["JavaScript ES6+", "DOM Manipulation", "Event Handling"]
        },
        {
          id: "cert-figma-ui",
          title: isId ? "UI/UX Design Essentials with Figma" : "UI/UX Design Essentials with Figma",
          issuer: "Kelas Koding Pelajar",
          year: "2026",
          credentialId: "KKP-FIGMA-2026-105",
          desc: isId ? "Pelatihan penyusunan wireframe, pemilihan hierarki warna, auto-layout, pembuatan token desain, dan prototipe interaktif." : "Hands-on wireframing, color hierarchy, design systems, and clickable prototyping.",
          skills: ["Figma", "Design Tokens", "Wireframing", "Prototyping"]
        }
      ],
      testimonials: [
        {
          name: "Pak Budi Santoso, S.Kom",
          role: isId ? "Guru Produktif PPLG SMKN 1 Jakarta" : "Vocational Lead Teacher at SMKN 1 Jakarta",
          relation: isId ? "Guru Pengampu Pemrograman Dasar" : "Programming Course Lead",
          quote: isId ? "Putri adalah siswi kelas 10 yang memiliki rasa ingin tahu luar biasa. Ketika menghadapi pesan error di konsol, ia tidak gentar melainkan penasaran mencari solusinya. Kerapian kodenya patut dicontoh teman-teman sekelas!" : "Putri is an exemplary 10th-grade student. When encountering bugs, she approaches them with curiosity rather than fear. Her attention to clean code is truly remarkable.",
          avatarBg: "var(--clay-orange-soft)"
        },
        {
          name: "Kak Sarah Melati",
          role: isId ? "Frontend Engineer & Mentor Komunitas" : "Frontend Engineer & Community Mentor",
          relation: isId ? "Mentor Mini-Bootcamp Pelajar" : "Student Bootcamp Mentor",
          quote: isId ? "Puteri memiliki bakat alami dalam memadukan warna dan interaksi taktil. Proyek kalkulator clay 3D yang ia buat memiliki detail micro-interaction yang matang untuk ukuran murid kelas 10 SMK." : "Puteri has a natural gift for harmonizing colors and tactile micro-interactions. Her 3D clay creations demonstrate an attention to detail well beyond her years.",
          avatarBg: "var(--clay-green-soft)"
        },
        {
          name: "Ahmad Fauzi",
          role: isId ? "Siswa Kelas X PPLG A" : "Student at Class X PPLG A",
          relation: isId ? "Teman Sekelas & Rekan Satu Tim" : "Classmate & Coding Peer",
          quote: isId ? "Kerja kelompok bareng Puteri selalu seru dan tepat waktu! Dia sabar banget kalau ngejelasin cara bikin layout CSS Grid pas kita ngerjain tugas besar semester 1 kemarin." : "Collaborating with Puteri is always joyful and well-organized! She patiently explained CSS Grid concepts when we completed our semester-end team project.",
          avatarBg: "var(--clay-yellow-soft)"
        }
      ],
      blog: [
        {
          id: "box-model-plastisin",
          title: isId ? "Memahami CSS Box Model dengan Analogi Plastisin" : "Understanding CSS Box Model with Clay Analogy",
          date: isId ? "18 Jan 2026" : "Jan 18, 2026",
          readTime: isId ? "4 mnt baca" : "4 min read",
          excerpt: isId ? "Bagaimana membayangkan Content, Padding, Border, dan Margin seperti gumpalan plastisin berlapis yang membentuk kotak empuk di layar web." : "How imagining Content, Padding, Border, and Margin as layers of pliable clay makes CSS layout intuitive and fun.",
          content: isId ? `
            <p>Bagi teman-teman yang baru mulai belajar CSS di kelas 10, istilah <code>margin</code> dan <code>padding</code> sering kali bikin tertukar. Di awal semester, aku pun sempat bingung kenapa sebuah elemen mendadak 'lompat' ke bawah saat diberi padding tambahan!</p>
            <h4>Analogi 4 Lapis Plastisin</h4>
            <p>Untuk memudahkannya, bayangkan kamu sedang membuat patung kotak dari plastisin warna-warni:</p>
            <ul>
              <li><strong>Content (Isi):</strong> Plastisin inti di tengah — ini adalah teks atau gambar utamamu.</li>
              <li><strong>Padding (Bantalan):</strong> Lapisan plastisin transparan empuk yang membungkus isi agar tidak langsung menyentuh dinding kotak.</li>
              <li><strong>Border (Garis Tepi):</strong> Lapisan plastisin berwarna kontras yang menjadi dinding pembatas luar.</li>
              <li><strong>Margin (Ruang Luar):</strong> Jarak kosong agar patung kotakmu tidak bersenggolan dengan patung kotak temanmu di meja belajar.</li>
            </ul>
            <h4>Kunci Utama: box-sizing: border-box</h4>
            <p>Jangan lupa selalu tambahkan aturan sakti ini di awal stylesheet:</p>
            <pre><code>* {
  box-sizing: border-box;
}</code></pre>
            <p>Dengan begitu, saat kamu menambah padding atau border, ukuran total kartu clay tidak akan membesar keluar dari batas kontainer. Selamat mencoba!</p>
          ` : `
            <p>When starting web design in 10th grade, mixing up <code>margin</code> and <code>padding</code> is super common. Let's make it crystal clear using a 4-layer clay sculpture analogy!</p>
            <h4>The 4 Layers of Tactile Clay</h4>
            <ul>
              <li><strong>Content:</strong> The inner core of clay — your actual text or image.</li>
              <li><strong>Padding:</strong> Soft inner cushion spacing the core from the border.</li>
              <li><strong>Border:</strong> The extruded clay frame around the item.</li>
              <li><strong>Margin:</strong> The breathing distance keeping other sculptures apart on the desk.</li>
            </ul>
            <p>Always remember to apply <code>box-sizing: border-box;</code> to prevent surprises!</p>
          `
        },
        {
          id: "mengapa-vanilla-js",
          title: isId ? "Mengapa Siswa X PPLG Harus Menguasai Vanilla JS Dulu?" : "Why Beginners Should Master Vanilla JS First",
          date: isId ? "28 Des 2025" : "Dec 28, 2025",
          readTime: isId ? "5 mnt baca" : "5 min read",
          excerpt: isId ? "Godaan langsung memakai framework memang besar, namun memahami dasar manipulasi DOM murni memberikan fondasi logika yang kokoh." : "Why resisting framework hype and embracing pure DOM manipulation builds unbreakable problem-solving foundations.",
          content: isId ? `
            <p>Sebagai siswa baru di jurusan PPLG, kita sering melihat video tutorial di internet yang langsung mengajarkan framework canggih. Namun, guru pembimbing kami selalu menekankan: <em>'Kuasai fondasi logikanya dulu, baru pelajari peralatannya.'</em></p>
            <h4>Apa yang Kupelajari dari Vanilla JavaScript?</h4>
            <p>Dengan menulis JavaScript murni tanpa pustaka eksternal, kita memahami:</p>
            <ol>
              <li>Bagaimana peramban (browser) membaca pohon elemen HTML melalui <code>document.querySelector</code>.</li>
              <li>Cara kerja penangkap aksi pengguna melalui <code>addEventListener</code>.</li>
              <li>Penyimpanan data lokal di peramban menggunakan <code>localStorage</code>.</li>
              <li>Pentingnya penanganan kondisi kosong (edge cases) dan debugging pesan error di Developer Tools Console.</li>
            </ol>
            <p>Ketika logika dasar ini sudah tertanam di kepala kita, belajar framework apa pun di kelas 11 atau 12 nanti akan terasa jauh lebih mudah dan menyenangkan!</p>
          ` : `
            <p>In our vocational coding classes, teachers always emphasize: <em>'Master the fundamentals before reaching for heavy tools.'</em> Writing pure JavaScript teaches event cycles, state caching, and confident console debugging.</p>
          `
        },
        {
          id: "hosting-github-pages",
          title: isId ? "Langkah Mudah Hosting Web Portofolio di GitHub Pages" : "Simple Guide to Hosting on GitHub Pages",
          date: isId ? "12 Des 2025" : "Dec 12, 2025",
          readTime: isId ? "3 mnt baca" : "3 min read",
          excerpt: isId ? "Cara mempublikasikan karya portofolio web hasil tugas kelas 10 agar bisa diakses oleh siapa saja secara gratis dan cepat." : "How to publish your HTML, CSS, and JS coursework live to the world for free in just a few clicks.",
          content: isId ? `
            <p>Salah satu momen paling membanggakan bagi seorang siswi koding adalah saat link website karya sendiri bisa dikirimkan ke grup keluarga atau teman sekelas dan bisa dibuka langsung dari HP mereka!</p>
            <h4>Langkah Praktis 4 Menit:</h4>
            <ol>
              <li>Buat repositori baru di GitHub dengan nama misalnya <code>portofolio-puteri</code>.</li>
              <li>Pastikan file utama bernama tepat <code>index.html</code> (huruf kecil semua).</li>
              <li>Unggah file HTML, folder CSS, dan folder JS ke repositori tersebut melalui git commit atau web upload.</li>
              <li>Buka menu <strong>Settings</strong> > <strong>Pages</strong>, lalu pilih branch <strong>main</strong> sebagai sumber publikasi.</li>
              <li>Tunggu sekitar 1 menit, dan tautan web portofoliomu resmi mengudara di internet!</li>
            </ol>
          ` : `
            <p>Nothing beats the excitement of sending your own live website link to family and classmates! GitHub Pages provides free, fast hosting for static HTML/CSS/JS websites.</p>
          `
        },
        {
          id: "tips-claymorphism-css",
          title: isId ? "Tips Desain Claymorphism 3D yang Menarik di CSS" : "Tips for Tactile Claymorphism in Pure CSS",
          date: isId ? "20 Nov 2025" : "Nov 20, 2025",
          readTime: isId ? "4 mnt baca" : "4 min read",
          excerpt: isId ? "Rahasia meracik kombinasi extruded drop shadow, inset highlight, dan sudut bulat agar elemen web tampak empuk disentuh." : "The formula behind extruded drop shadows, soft inset highlights, and pill radii that make UI elements feel touchable.",
          content: isId ? `
            <p>Gaya Claymorphism 3D adalah evolusi hangat dari Neumorphism. Ciri khasnya adalah kartu plastisin dengan outline tegas, bayangan jatuh solid (extruded shadow), dan kilau cahaya lembut di bagian dalam.</p>
            <h4>Rumus CSS Kartu Clay Empuk:</h4>
            <pre><code>.clay-card {
  border-radius: 28px;
  background: #FFFFFF;
  border: 3px solid #4A3B32;
  box-shadow: 
    6px 7px 0px #4A3B32,
    inset 3px 3px 6px rgba(255, 255, 255, 0.7),
    inset -3px -3px 6px rgba(74, 59, 50, 0.1);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}</code></pre>
            <p>Untuk tombol, tambahkan efek squish taktil saat ditekan dengan <code>transform: translateY(4px);</code> dan bayangan yang mengecil agar terasa benar-benar empuk!</p>
          ` : `
            <p>Claymorphism brings physical warmth back into digital screens through solid extruded drop shadows, rounded pill geometries, and tactile spring interactions.</p>
          `
        }
      ]
    };
  }

  /* ====================================================================
   * 15. INITIALIZATION DISPATCHER
   * ==================================================================== */
  function init() {
    cacheDom();
    initTheme();
    initLanguage();
    initFilterAndSearch();
    initCounters();
    initSkillMeterAnimation();
    initContactForm();
    initDownloadCv();
    initBackToTop();
    initMobileDrawer();
    initScrollSpy();
    initModals();
    initSiteSearch();
    initScratchProjects();

    console.log('🎨 Portofolio Claymation 3D Puteri Salsabila (X PPLG A) berhasil diinisialisasi.');
  }

  // Jalankan saat DOM telah siap
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
