/**
 * OK희망열쇠 공통 UI 및 인터랙션 스크립트
 */
(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const currentPage = document.body.dataset.page || "home";
  const isSolidHeaderPage = currentPage !== "home";

  function iconSvg(name) {
    const icons = {
      car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16l-1.2-3.6A2 2 0 0 1 5.7 9.8l1.7-3.4A2 2 0 0 1 9.2 5.2h5.6a2 2 0 0 1 1.8 1.2l1.7 3.4a2 2 0 0 1 1.9 2.6L19 16"/><path d="M3 16h18v2.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V17.5h-11v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V16z"/><circle cx="7" cy="13.5" r="1"/><circle cx="17" cy="13.5" r="1"/></svg>`,
      key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="14" rx="3"/><circle cx="12" cy="8" r="1.5"/><path d="M10 12h4"/><path d="M12 17v4"/><path d="M12 19.5h2.5"/></svg>`,
      shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.6-3.8"/></svg>`,
      headset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><path d="M4 13a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h1v-5H4z"/><path d="M20 13h-1v5h1a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2z"/><path d="M19 18v1a3 3 0 0 1-3 3h-3"/></svg>`,
      phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
      menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
      close: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
      arrowUp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`
    };
    return icons[name] || "";
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    if (isSolidHeaderPage) {
      header.classList.add("solid-header");
    }

    const navHtml = cfg.navLinks
      .map(
        (item) =>
          `<a href="${item.href}" class="nav-link ${currentPage === item.id ? "active" : ""}">${item.label}</a>`
      )
      .join("");

    header.innerHTML = `
      <div class="header-inner">
        <button class="mobile-menu-btn" id="mobileMenuOpenBtn" aria-label="메뉴 열기">
          ${iconSvg("menu")}
        </button>
        <a href="index.html" class="brand-logo">${cfg.brandName}</a>
        <nav class="nav-center" aria-label="주요 메뉴">${navHtml}</nav>
        <div class="header-right">
          <a href="tel:${cfg.phone}" class="header-tel-link js-open-contact" aria-label="전화 문의">
            ${iconSvg("phone")}
            <span class="header-tel-text">${cfg.phone}</span>
          </a>
        </div>
      </div>
    `;

    // Mobile drawer
    const drawerMarkup = `
      <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop"></div>
      <aside class="mobile-drawer" id="mobileDrawer" aria-label="모바일 내비게이션">
        <div class="mobile-drawer-head">
          <span class="mobile-drawer-brand">${cfg.brandName}</span>
          <button class="mobile-drawer-close" id="mobileMenuCloseBtn" aria-label="메뉴 닫기">${iconSvg("close")}</button>
        </div>
        <nav class="mobile-drawer-nav">
          <a href="index.html" class="${currentPage === "home" ? "active" : ""}">홈</a>
          ${cfg.navLinks
            .map(
              (item) =>
                `<a href="${item.href}" class="${currentPage === item.id ? "active" : ""}">${item.label}</a>`
            )
            .join("")}
        </nav>
        <div class="mobile-drawer-foot">
          <div>${cfg.hours}</div>
          <a href="tel:${cfg.phone}" class="mobile-drawer-call">
            ${iconSvg("phone")}
            <span>${cfg.phone} 바로 연결</span>
          </a>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML("beforeend", drawerMarkup);

    const openBtn = document.getElementById("mobileMenuOpenBtn");
    const closeBtn = document.getElementById("mobileMenuCloseBtn");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileDrawerBackdrop");

    function toggleDrawer(open) {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
    }

    openBtn.addEventListener("click", () => toggleDrawer(true));
    closeBtn.addEventListener("click", () => toggleDrawer(false));
    backdrop.addEventListener("click", () => toggleDrawer(false));

    function updateScrollState() {
      if (isSolidHeaderPage) return;
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const navHtml = cfg.navLinks
      .map((item) => `<a href="${item.href}">${item.label}</a>`)
      .join("");

    footer.innerHTML = `
      <div class="container">
        <div class="footer-top">
          <a href="index.html" class="footer-brand">${cfg.brandName}</a>
          <div class="footer-nav">${navHtml}</div>
        </div>
        <hr class="footer-rule" />
        <div class="footer-bottom">
          <div class="footer-info">
            <p>Tel. ${cfg.phone}</p>
            <p>Addr. ${cfg.shortAddress}</p>
            <div class="footer-legal">
              <span>${cfg.hours}</span>
              <span>·</span>
              <span>${cfg.copyright}</span>
            </div>
          </div>
          <button class="scroll-top-btn" id="scrollTopBtn" aria-label="맨 위로 이동">
            ${iconSvg("arrowUp")}
          </button>
        </div>
      </div>
    `;

    document.getElementById("scrollTopBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function setupContactModal() {
    const modalHtml = `
      <div class="modal-backdrop" id="contactModalBackdrop" aria-hidden="true">
        <div class="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contactModalTitle">
          <button class="modal-close-btn" id="contactModalClose" aria-label="닫기">${iconSvg("close")}</button>
          <div class="contact-modal-eyebrow">${cfg.brandName} · 빠른 출장 상담</div>
          <h3 id="contactModalTitle">국산·수입 자동차키 전문 문의</h3>
          <p>차종과 연식, 현재 위치(분실·예비키 여부)를 알려주시면 정확한 작업 안내와 신속한 출동 일정을 도와드립니다.</p>
          <div class="contact-phone-display">
            <span>${cfg.hours}</span>
            <strong>${cfg.phone}</strong>
          </div>
          <div class="contact-modal-actions">
            <a href="tel:${cfg.phone}" class="btn-modal-primary">${iconSvg("phone")} 전화 걸기</a>
            <button type="button" class="btn-modal-secondary" id="copyPhoneBtn">번호 복사하기</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const backdrop = document.getElementById("contactModalBackdrop");
    const closeBtn = document.getElementById("contactModalClose");
    const copyBtn = document.getElementById("copyPhoneBtn");

    function openModal(e) {
      if (e) e.preventDefault();
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-open-contact");
      if (trigger) openModal(e);
    });

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cfg.phone);
        copyBtn.textContent = "복사 완료!";
      } catch {
        copyBtn.textContent = cfg.phone;
      }
      setTimeout(() => {
        copyBtn.textContent = "번호 복사하기";
      }, 1800);
    });
  }

  function createStoryCardMarkup(story) {
    return `
      <a href="carkey.html?id=${encodeURIComponent(story.id)}" class="story-card">
        <div class="story-thumb">
          <div class="story-photo-wrap">
            <img src="${story.image}" alt="${story.title}" loading="lazy" />
            <div class="story-photo-badge">${story.badgeText}</div>
          </div>
          <div class="story-navy-banner">
            <div style="min-width:0">
              <div class="story-banner-meta">${story.indexLabel} &nbsp;/&nbsp; ${story.region} &nbsp;/&nbsp; ${story.category}</div>
              <div class="story-banner-title">${story.shortTitle}</div>
              <div class="story-banner-sub">${story.bannerDesc}</div>
            </div>
            <div class="story-banner-brand">
              <span class="story-banner-kicker">국산·수입 스마트키</span>
              <span class="story-banner-logo">${cfg.brandName}</span>
              <span class="story-banner-phone">${cfg.phone}</span>
            </div>
          </div>
        </div>
        <div class="story-card-body">
          <h3 class="story-card-title">${story.title}</h3>
        </div>
      </a>
    `;
  }

  function initHomePage() {
    // 1. Hero Badges
    const badgesWrap = document.getElementById("heroBadges");
    if (badgesWrap) {
      badgesWrap.innerHTML = cfg.heroBadges
        .map(
          (b) => `
          <div class="hero-badge-item">
            <div class="hero-badge-circle">${iconSvg(b.icon)}</div>
            <h3 class="hero-badge-title">${b.title}</h3>
            <p class="hero-badge-desc">${b.desc}</p>
          </div>
        `
        )
        .join("");
    }

    // 2. Gallery 5x3 grid + Lightbox
    const galleryGrid = document.getElementById("galleryGrid");
    if (galleryGrid) {
      galleryGrid.innerHTML = cfg.galleryItems
        .map(
          (item, idx) => `
          <div class="gallery-tile" data-gallery-index="${idx}" role="button" tabindex="0" aria-label="${item.caption}">
            <img src="${item.src}" alt="${item.caption}" style="object-position: ${item.crop || "center center"}" loading="lazy" />
          </div>
        `
        )
        .join("");

      const lightboxHtml = `
        <div class="modal-backdrop" id="lightboxBackdrop" aria-hidden="true">
          <div class="lightbox-box">
            <button class="lightbox-close" id="lightboxClose" aria-label="닫기">&times;</button>
            <img id="lightboxImg" src="" alt="" />
            <div class="lightbox-caption">
              <span id="lightboxCaptionText"></span>
              <span style="opacity:0.65;font-size:12px;">${cfg.brandName} 실제 작업 현장</span>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML("beforeend", lightboxHtml);

      const lbBackdrop = document.getElementById("lightboxBackdrop");
      const lbImg = document.getElementById("lightboxImg");
      const lbCap = document.getElementById("lightboxCaptionText");
      const lbClose = document.getElementById("lightboxClose");

      function openLightbox(idx) {
        const item = cfg.galleryItems[idx];
        if (!item) return;
        lbImg.src = item.src;
        lbImg.alt = item.caption;
        lbCap.textContent = item.caption;
        lbBackdrop.classList.add("open");
        lbBackdrop.setAttribute("aria-hidden", "false");
      }

      function closeLightbox() {
        lbBackdrop.classList.remove("open");
        lbBackdrop.setAttribute("aria-hidden", "true");
      }

      galleryGrid.addEventListener("click", (e) => {
        const tile = e.target.closest(".gallery-tile");
        if (tile) openLightbox(Number(tile.dataset.galleryIndex));
      });
      galleryGrid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const tile = e.target.closest(".gallery-tile");
          if (tile) {
            e.preventDefault();
            openLightbox(Number(tile.dataset.galleryIndex));
          }
        }
      });
      lbClose.addEventListener("click", closeLightbox);
      lbBackdrop.addEventListener("click", (e) => {
        if (e.target === lbBackdrop) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
      });
    }

    // 3. Case Stories 3x2 grid
    const storiesGrid = document.getElementById("storiesGrid");
    if (storiesGrid) {
      storiesGrid.innerHTML = cfg.caseStories.slice(0, 6).map(createStoryCardMarkup).join("");
    }
  }

  function initIntroducePage() {
    const bizList = document.getElementById("introduceBizList");
    if (bizList) {
      bizList.innerHTML = `
        <li><span>상호명</span><span>${cfg.brandName}</span></li>
        <li><span>전문 분야</span><span>국산·수입 자동차 스마트키 · 폴딩키 · 비상키 · 리모컨 복사</span></li>
        <li><span>출장 지역</span><span>${cfg.shortAddress}</span></li>
        <li><span>운영 시간</span><span>${cfg.hours}</span></li>
        <li><span>대표 문의</span><span><a href="tel:${cfg.phone}" style="color:#1e2b5a;font-weight:700">${cfg.phone}</a></span></li>
      `;
    }
  }

  function initCarkeyPage() {
    const container = document.getElementById("carkeyBoardRoot");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const detailId = params.get("id");

    if (detailId) {
      const story = cfg.caseStories.find((s) => s.id === detailId);
      if (story) {
        const detailTag = [story.carGroup, story.serviceType || story.category]
          .filter(Boolean)
          .join(" · ");
        container.innerHTML = `
          <article class="case-detail-card">
            <a href="carkey.html" class="case-detail-back">&larr; 전체 작업 사례 목록으로</a>
            <div class="case-detail-meta">
              <span class="case-detail-tag">${detailTag}</span>
              <span>${story.region}</span>
              <span>·</span>
              <span>${story.date}</span>
            </div>
            <h2 class="case-detail-title">${story.title}</h2>
            <img src="${story.image}" alt="${story.title}" class="case-detail-hero-img" />
            <p class="case-detail-summary">${story.summary}</p>
            <div class="case-steps-box">
              <h3>현장 작업 진행 과정</h3>
              <ol>
                ${story.steps.map((step) => `<li>${step}</li>`).join("")}
              </ol>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <a href="carkey.html" class="btn-outline">목록으로 돌아가기</a>
              <a href="tel:${cfg.phone}" class="btn-outline js-open-contact">
                ${iconSvg("phone")}
                <span>동일 차종 상담 문의 (${cfg.phone})</span>
              </a>
            </div>
          </article>
        `;
        return;
      }
    }

    // List view with filter & search
    let activeFilter = "전체";
    let searchQuery = "";
    const filters = ["전체", "국산차", "수입차", "모듈수리", "잠금해제", "오토바이"];

    container.innerHTML = `
      <div class="board-toolbar">
        <div class="filter-tabs" id="boardFilterTabs">
          ${filters
            .map(
              (f) =>
                `<button type="button" class="filter-tab ${f === "전체" ? "active" : ""}" data-filter="${f}">${f}</button>`
            )
            .join("")}
        </div>
        <div class="board-search">
          <input type="search" id="boardSearchInput" placeholder="차종, 지역, 작업 내용 검색..." aria-label="작업 사례 검색" />
        </div>
      </div>
      <div class="stories-grid" id="boardStoriesGrid"></div>
    `;

    const gridEl = document.getElementById("boardStoriesGrid");
    const tabsEl = document.getElementById("boardFilterTabs");
    const searchEl = document.getElementById("boardSearchInput");

    function renderFiltered() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = cfg.caseStories.filter((item) => {
        const matchesFilter =
          activeFilter === "전체" ||
          item.carGroup === activeFilter ||
          item.serviceType === activeFilter;
        const matchesQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.region.toLowerCase().includes(q) ||
          item.shortTitle.toLowerCase().includes(q);
        return matchesFilter && matchesQuery;
      });

      if (filtered.length === 0) {
        gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:64px 20px;background:#fff;color:#666;">검색 조건에 맞는 작업 사례가 없습니다.</div>`;
        return;
      }
      gridEl.innerHTML = filtered.map(createStoryCardMarkup).join("");
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      tabsEl.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFiltered();
    });

    searchEl.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderFiltered();
    });

    renderFiltered();
  }

  // Hydrate dynamic text slots
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = cfg.brandName;
  });
  document.querySelectorAll("[data-hero-title]").forEach((el) => {
    el.textContent = cfg.heroTitle || cfg.brandName;
  });
  document.querySelectorAll("[data-hero-subtitle]").forEach((el) => {
    el.textContent = cfg.heroSubtitle;
  });
  document.querySelectorAll("[data-hero-tagline]").forEach((el) => {
    el.textContent = cfg.heroTagline;
  });

  renderHeader();
  renderFooter();
  setupContactModal();

  if (currentPage === "home") initHomePage();
  if (currentPage === "introduce") initIntroducePage();
  if (currentPage === "carkey") initCarkeyPage();
})();
