import { PROJECTS, STATIC_RELEASES, resolveAsset, getAppRoot, formatBytes } from "./catalog.js?v=20261217c";
import { loadAllReleases, getPrimaryAssetUrl } from "./releases.js?v=20261217c";
import { initVerifier } from "./verifier.js?v=20261217c";

const ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
};

const state = {
  activeTab: "overview",
  selectedPickerSlug: "mirrly-tg-proxy",
  releases: { ...STATIC_RELEASES },
  theme: "light",
  lightboxItems: [],
  lightboxIndex: 0
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("appToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

function getInitialTab() {
  const params = new URLSearchParams(window.location.search);
  const qTab = params.get("tab");
  if (qTab && (qTab === "overview" || PROJECTS.some((p) => p.slug === qTab))) return qTab;
  const hTab = window.location.hash.replace(/^#/, "");
  if (hTab && (hTab === "overview" || PROJECTS.some((p) => p.slug === hTab))) return hTab;
  const bodyTab = document.body?.dataset?.initialTab;
  if (bodyTab && (bodyTab === "overview" || PROJECTS.some((p) => p.slug === bodyTab))) return bodyTab;
  return "overview";
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  try {
    localStorage.setItem("mirrly_theme", state.theme);
  } catch {
    // Ignore storage restriction
  }
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", state.theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
    btn.title = state.theme === "dark" ? "Светлая тема" : "Тёмная тема";
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("mirrly_theme");
  } catch {
    // Ignore
  }
  applyTheme(saved === "dark" ? "dark" : "light");
}

function updateTabPill(instant = false) {
  const track = document.getElementById("tabsTrack");
  const pill = document.getElementById("tabPillBg");
  const activeBtn = track?.querySelector(`.tab-btn[data-tab="${state.activeTab}"]`);
  if (!track || !pill || !activeBtn) return;

  if (instant) pill.style.transition = "none";
  const x = activeBtn.offsetLeft;
  const w = activeBtn.offsetWidth;
  pill.style.width = `${w}px`;
  pill.style.transform = `translate3d(${x}px, 0, 0)`;

  if (instant) {
    pill.getBoundingClientRect();
    pill.style.transition = "";
  }

  // Keep active tab gently centered on mobile horizontal strip
  const scroller = document.getElementById("tabsScroll");
  if (scroller && scroller.scrollWidth > scroller.clientWidth) {
    const targetScroll = x - (scroller.clientWidth - w) / 2;
    scroller.scrollTo({ left: Math.max(0, targetScroll), behavior: instant ? "auto" : "smooth" });
  }
}

function buildTopbar() {
  const tabsTrack = document.getElementById("tabsTrack");
  if (!tabsTrack) return;

  const items = [
    { slug: "overview", label: "Обзор", icon: "assets/media/brand/mirrlydev.jpg", darkBg: false },
    ...PROJECTS.map((p) => ({ slug: p.slug, label: p.shortName, icon: p.logo, darkBg: !!p.logoDarkBg }))
  ];

  tabsTrack.innerHTML = `<div id="tabPillBg" class="tab-pill-bg" aria-hidden="true"></div>` +
    items.map((item) => `
      <button
        type="button"
        class="tab-btn${state.activeTab === item.slug ? " is-active" : ""}"
        data-tab="${item.slug}"
        role="tab"
        aria-selected="${state.activeTab === item.slug ? "true" : "false"}"
      >
        <img class="tab-icon${item.darkBg ? " logo-dark-frame" : ""}" src="${resolveAsset(item.icon)}" alt="" width="18" height="18" />
        <span>${item.label}</span>
      </button>
    `).join("");

  tabsTrack.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  const brandBtn = document.getElementById("brandHomeBtn");
  if (brandBtn) {
    brandBtn.addEventListener("click", () => switchTab("overview"));
  }

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  }

  const verifyModalBtn = document.getElementById("openVerifierModalBtn");
  if (verifyModalBtn) {
    verifyModalBtn.addEventListener("click", () => openVerifierDialog());
  }

  const brandImg = document.getElementById("brandMarkImg");
  if (brandImg) brandImg.src = resolveAsset("assets/media/brand/mirrlydev.jpg");

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => updateTabPill(true));
    ro.observe(tabsTrack);
  }
}

function renderAppCard(project) {
  const rel = state.releases[project.slug] || STATIC_RELEASES[project.slug];
  const isBanner = project.previewKind === "banner";
  return `
    <article class="app-card" data-open-tab="${project.slug}" tabindex="0" role="button" aria-label="Открыть вкладку ${project.name}">
      <div class="app-card-top">
        <div class="app-card-id">
          <img class="app-card-logo${project.logoDarkBg ? " logo-dark-frame" : ""}" src="${resolveAsset(project.logo)}" alt="${project.name}" width="54" height="54" />
          <div>
            <h3 class="app-card-name">${project.name}</h3>
            <div class="app-card-cat">${project.category}</div>
          </div>
        </div>
        <div class="app-card-badges">
          <span class="pill pill-accent tabular">${rel ? rel.tag : ""}</span>
        </div>
      </div>

      <p class="app-card-desc">${project.cardDesc || project.tagline}</p>

      <div class="app-card-preview">
        <img src="${resolveAsset(project.previewImage)}" alt="Обзор ${project.name}" width="560" height="315" />
      </div>

      <div class="app-card-foot">
        <span class="app-card-platform">${project.platform}</span>
        <span class="btn btn-soft btn-sm">Открыть вкладку</span>
      </div>
    </article>
  `;
}

function renderOverviewTab() {
  const pickerProject = PROJECTS.find((p) => p.slug === state.selectedPickerSlug) || PROJECTS[0];
  const pickerRel = state.releases[pickerProject.slug] || STATIC_RELEASES[pickerProject.slug];
  const consumerApps = PROJECTS.filter((p) => p.group === "apps");
  const devTools = PROJECTS.filter((p) => p.group === "dev");

  return `
    <section class="card hero-card">
      <div>
        <div class="hero-brand-line">
          <img class="hero-avatar" src="${resolveAsset("assets/media/brand/mirrlydev.jpg")}" alt="MirrlyDev" width="54" height="54" />
          <span class="pill pill-accent">MirrlyDev · 6 открытых проектов</span>
        </div>
        <h1 class="hero-title">Удобные программы для Android и Windows</h1>
        <p class="hero-sub">
          Локальный прокси и клиент для Telegram, обход замедлений YouTube и Discord на ПК, управление телефоном с компьютера, общее ядро на Rust и бенчмарк.
        </p>

        <div class="picker-box" style="margin-top: 22px;">
          <div class="picker-title">Что нужно прямо сейчас?</div>
          <div class="picker-chips">
            ${PROJECTS.map((p) => `
              <button type="button" class="chip-btn${p.slug === pickerProject.slug ? " is-active" : ""}" data-pick-slug="${p.slug}">
                ${p.pickerLabel}
              </button>
            `).join("")}
          </div>
          <div class="picker-result">
            <div class="picker-res-id">
              <img src="${resolveAsset(pickerProject.logo)}" class="${pickerProject.logoDarkBg ? "logo-dark-frame" : ""}" alt="${pickerProject.name}" width="48" height="48" />
              <div>
                <div class="picker-res-name">${pickerProject.name} <span class="pill tabular" style="margin-left: 6px;">${pickerRel ? pickerRel.tag : ""}</span></div>
                <div class="picker-res-desc">${pickerProject.tagline} (${pickerProject.platform})</div>
              </div>
            </div>
            <div class="picker-res-actions">
              <a class="btn btn-sm" href="${getPrimaryAssetUrl(pickerProject, pickerRel)}">${ICONS.download}<span>Скачать</span></a>
              <button type="button" class="btn btn-soft btn-sm" data-open-tab="${pickerProject.slug}">Подробнее</button>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-side">
        <button type="button" class="hero-visual" data-open-tab="${pickerProject.slug}" aria-label="Открыть вкладку ${pickerProject.name}" style="cursor: pointer; width: 100%; padding: 0;">
          <img src="${resolveAsset(pickerProject.socialImage)}" alt="Обзор ${pickerProject.name}" width="640" height="320" />
        </button>
        <div class="hero-facts">
          <div class="hero-facts-row">
            <span class="pill pill-accent">${pickerProject.category}</span>
            <span class="pill">${pickerProject.platform}</span>
            <span class="pill">${pickerProject.license}</span>
          </div>
          <div class="hero-facts-foot">
            <span style="font-size: 0.9rem; color: var(--muted);">Каждая программа открывается во вкладке сверху</span>
            <a class="btn btn-accent-soft btn-sm" href="https://t.me/WhyOKyHb" target="_blank" rel="noopener">Канал Telegram</a>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-title">Приложения для пользователей</h2>
        <span class="section-note">Готовые сборки без сложной настройки</span>
      </div>
      <div class="apps-grid">
        ${consumerApps.map(renderAppCard).join("")}
      </div>
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-title">Ядро и инструменты для разработчиков</h2>
        <span class="section-note">Кроссплатформенный Rust, C-FFI, JNI и замеры</span>
      </div>
      <div class="apps-grid">
        ${devTools.map(renderAppCard).join("")}
      </div>
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-title">Частые вопросы</h2>
        <span class="section-note">Коротко о главном</span>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary><span>Что выбрать для Telegram на Android: Mirrly TG Proxy или MirrlyGram?</span><span class="faq-plus">+</span></summary>
          <p class="faq-answer">Если хотите остаться на официальном приложении Telegram, установите Mirrly TG Proxy. Если удобнее клиент с уже встроенным прокси внутри одного APK без лишних переключений, выбирайте MirrlyGram.</p>
        </details>
        <details class="faq-item">
          <summary><span>Мешает ли прокси российским банкам и другим приложениям?</span><span class="faq-plus">+</span></summary>
          <p class="faq-answer">Нет. В стандартном режиме локальный прокси пропускает только трафик Telegram. Остальные приложения выходят в сеть напрямую.</p>
        </details>
        <details class="faq-item">
          <summary><span>Откуда берутся ссылки на скачивание и версии?</span><span class="faq-plus">+</span></summary>
          <p class="faq-answer">Напрямую из официальных GitHub Releases каждого репозитория. Вверху в любой вкладке есть кнопка SHA-256, чтобы проверить скачанный файл локально прямо в браузере.</p>
        </details>
      </div>
    </section>
  `;
}

function renderProjectTab(project) {
  const rel = state.releases[project.slug] || STATIC_RELEASES[project.slug];
  const primaryUrl = getPrimaryAssetUrl(project, rel);
  const hasPortrait = project.screenshots.some((s) => s.kind === "portrait");
  const isBannerOnly = project.screenshots.every((s) => s.kind === "banner");

  return `
    <section class="proj-banner">
      <div>
        <div class="proj-head">
          <img class="proj-mascot${project.logoDarkBg ? " logo-dark-frame" : ""}" src="${resolveAsset(project.logo)}" alt="${project.name}" width="72" height="72" />
          <div>
            <h1 class="proj-title">${project.name}</h1>
            <div class="proj-tags">
              <span class="pill pill-accent tabular">${rel ? rel.tag : ""}</span>
              <span class="pill">${project.platform}</span>
              <span class="pill">${project.license}</span>
              <span class="pill tabular">${rel ? rel.publishedAt : ""}</span>
            </div>
          </div>
        </div>
        <p class="proj-desc">${project.summary}</p>
        <div class="proj-actions">
          <a class="btn" href="${primaryUrl}">${ICONS.download}<span>Скачать ${rel ? rel.tag : ""}</span></a>
          <a class="btn btn-soft" href="${project.repoUrl}" target="_blank" rel="noopener">Исходный код (GitHub)</a>
          <button type="button" class="btn btn-accent-soft" data-scroll-verifier>Проверить SHA-256</button>
        </div>
      </div>

      <button type="button" class="proj-social-box" data-lightbox-src="${project.socialImage}" data-lightbox-cap="${project.name} обзор">
        <img src="${resolveAsset(project.socialImage)}" alt="${project.name}" width="640" height="320" />
      </button>
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-title">Что умеет ${project.name}</h2>
      </div>
      <div class="highlights-grid">
        ${project.features.map((f) => `
          <div class="highlight-card">
            <div class="highlight-badge">${ICONS[f.icon] || ICONS.zap}</div>
            <div>
              <h3 class="highlight-title">${f.title}</h3>
              <p class="highlight-text">${f.desc}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <section>
      <div class="section-head">
        <h2 class="section-title">${hasPortrait ? "Экраны приложения" : isBannerOnly ? "Архитектура и схема" : "Скриншоты интерфейса"}</h2>
        <span class="section-note">Нажмите на изображение, чтобы открыть крупно</span>
      </div>
      <div class="gallery-row${hasPortrait ? "" : " is-wide"}">
        ${project.screenshots.map((s, idx) => `
          <button type="button" class="shot-card is-${s.kind}" data-shot-idx="${idx}">
            <div class="shot-frame">
              <img src="${resolveAsset(s.src)}" alt="${s.caption}" />
            </div>
            <span class="shot-caption">${s.caption}</span>
          </button>
        `).join("")}
      </div>
    </section>

    <section id="projectDownloads" class="downloads-split">
      <div class="table-card">
        <div class="table-card-head">
          <div>
            <h2 class="section-title">Файлы для скачивания</h2>
            <div class="section-note">Релиз <span class="tabular">${rel ? rel.tag : ""}</span> от <span class="tabular">${rel ? rel.publishedAt : ""}</span></div>
          </div>
          <a class="btn btn-soft btn-sm" href="${rel?.htmlUrl || project.releasesUrl}" target="_blank" rel="noopener">Страница релиза</a>
        </div>
        <table class="asset-table">
          <thead>
            <tr>
              <th>Файл</th>
              <th>Размер</th>
              <th>SHA-256</th>
              <th>Скачать</th>
            </tr>
          </thead>
          <tbody>
            ${(rel?.assets || []).map((a) => `
              <tr>
                <td>
                  <div class="asset-name">${a.name}</div>
                  <div class="asset-note">${a.note || ""}</div>
                </td>
                <td class="tabular size-col">${formatBytes(a.size)}</td>
                <td>
                  ${a.sha256 ? `
                    <div class="sha-row">
                      <code title="${a.sha256}">${a.sha256.slice(0, 10)}...${a.sha256.slice(-8)}</code>
                      <button type="button" class="copy-btn" data-copy-sha="${a.sha256}">
                        ${ICONS.copy}<span>Копировать</span>
                      </button>
                    </div>
                  ` : `<span class="section-note">На GitHub</span>`}
                </td>
                <td>
                  <a class="btn btn-sm" href="${a.url}">Скачать</a>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <aside class="spec-card">
        <h2 style="font-size: 1.15rem; font-weight: 700;">Характеристики</h2>
        <div class="spec-list">
          ${project.specs.map((sp) => `
            <div class="spec-row">
              <span class="spec-k">${sp.k}</span>
              <span class="spec-v">${sp.v}</span>
            </div>
          `).join("")}
        </div>
        ${project.keystoreSha256 ? `
          <div class="keystore-box">
            <span class="keystore-label">Официальный отпечаток ключа (APK Keystore SHA-256)</span>
            <code class="keystore-code">${project.keystoreSha256}</code>
          </div>
        ` : ""}
        ${project.cliSnippet ? `<pre><code>${project.cliSnippet}</code></pre>` : ""}
      </aside>
    </section>

    <section id="projectVerifier" class="verifier-card">
      <div>
        <h2 class="section-title">Проверить скачанный файл ${project.name}</h2>
        <p class="section-note" style="margin-top: 4px;">Проверка SHA-256 проходит прямо у вас в браузере, файл никуда не отправляется.</p>
      </div>
      <label class="dropzone" id="apkDropZone" for="apkFileInput">
        <span class="dropzone-title">Выберите файл с устройства или перетащите сюда</span>
        <span class="dropzone-sub">Поддерживаются APK, EXE, ZIP и .so файлы всех проектов MirrlyDev</span>
        <input id="apkFileInput" class="sr-only" type="file" />
      </label>
      <div class="hash-form">
        <input id="manualHashInput" class="hash-input" type="text" placeholder="Или вставьте 64-символьный SHA-256 хеш вручную" aria-label="Вставить SHA-256 хеш" />
        <button id="manualHashBtn" type="button" class="btn">Сверить</button>
      </div>
      <div id="verifierResult" class="verifier-result" hidden>
        <div id="verifierFileMeta" style="font-weight: 600;"></div>
        <code id="calculatedSha256" class="verifier-hash"></code>
        <div id="statusVerdict" class="verdict-info"></div>
      </div>
    </section>
  `;
}

function wireOverviewEvents(container) {
  container.querySelectorAll("[data-pick-slug]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPickerSlug = btn.dataset.pickSlug;
      renderStage(false);
    });
  });

  container.querySelectorAll("[data-open-tab]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      switchTab(card.dataset.openTab);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        switchTab(card.dataset.openTab);
      }
    });
  });
}

function wireProjectEvents(container, project) {
  const buildShots = () => project.screenshots.map((s) => ({
    src: resolveAsset(s.src),
    caption: s.caption
  }));

  container.querySelectorAll("[data-shot-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lightboxItems = buildShots();
      openLightbox(Number(btn.dataset.shotIdx));
    });
  });

  container.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lightboxItems = [{ src: resolveAsset(btn.dataset.lightboxSrc), caption: btn.dataset.lightboxCap }];
      openLightbox(0);
    });
  });

  container.querySelectorAll("[data-copy-sha]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hex = btn.dataset.copySha;
      let copied = false;
      try {
        await navigator.clipboard.writeText(hex);
        copied = true;
      } catch {
        const ta = document.createElement("textarea");
        ta.value = hex;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      }
      if (copied) {
        btn.classList.add("is-copied");
        btn.innerHTML = `${ICONS.check}<span>Скопировано</span>`;
        showToast("SHA-256 скопирован в буфер обмена");
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.innerHTML = `${ICONS.copy}<span>Копировать</span>`;
        }, 1800);
      } else {
        showToast("Не удалось скопировать автоматически");
      }
    });
  });

  const scrollVerBtn = container.querySelector("[data-scroll-verifier]");
  if (scrollVerBtn) {
    scrollVerBtn.addEventListener("click", () => {
      document.getElementById("projectVerifier")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  initVerifier(state.releases, project.slug);
}

function renderStage(animate = false) {
  const stage = document.getElementById("tabStage");
  if (!stage) return;

  const project = PROJECTS.find((p) => p.slug === state.activeTab) || null;
  document.body.dataset.accent = project ? project.slug : "overview";
  document.title = project
    ? `${project.name} — MirrlyDev`
    : "MirrlyDev: программы для Android и Windows";

  document.querySelectorAll(".tab-btn").forEach((b) => {
    const active = b.dataset.tab === state.activeTab;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });
  updateTabPill(!animate);

  const paint = () => {
    stage.innerHTML = project ? renderProjectTab(project) : renderOverviewTab();
    if (project) wireProjectEvents(stage, project);
    else wireOverviewEvents(stage);
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animate || reduced) {
    paint();
    return;
  }

  stage.classList.add("is-switching");
  setTimeout(() => {
    paint();
    requestAnimationFrame(() => stage.classList.remove("is-switching"));
  }, 140);
}

function switchTab(slug, pushUrl = true) {
  const valid = slug === "overview" || PROJECTS.some((p) => p.slug === slug);
  const next = valid ? slug : "overview";
  if (state.activeTab === next) return;

  state.activeTab = next;
  if (pushUrl) {
    const targetUrl = next === "overview"
      ? resolveAsset("index.html")
      : resolveAsset(`projects/${next}.html`);
    try {
      window.history.pushState({ tab: next }, "", targetUrl);
    } catch {
      // Ignore file:// history errors
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderStage(true);
}

function openLightbox(index) {
  const dialog = document.getElementById("lightboxDialog");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCap");
  if (!dialog || !img || !state.lightboxItems.length) return;

  state.lightboxIndex = (index + state.lightboxItems.length) % state.lightboxItems.length;
  const item = state.lightboxItems[state.lightboxIndex];
  img.src = item.src;
  img.alt = item.caption;
  if (cap) cap.textContent = item.caption;

  const navRow = document.getElementById("lightboxNav");
  if (navRow) navRow.hidden = state.lightboxItems.length <= 1;

  if (!dialog.open) dialog.showModal();
}

function openVerifierDialog() {
  const existingInline = document.getElementById("projectVerifier");
  if (existingInline) {
    existingInline.scrollIntoView({ behavior: "smooth" });
    return;
  }
  const dialog = document.getElementById("verifierDialog");
  if (!dialog) return;
  initVerifier(state.releases, null);
  if (!dialog.open) dialog.showModal();
}

function setupDialogs() {
  const lb = document.getElementById("lightboxDialog");
  if (lb) {
    document.getElementById("lightboxClose")?.addEventListener("click", () => lb.close());
    document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.close();
    });
  }

  const vd = document.getElementById("verifierDialog");
  if (vd) {
    document.getElementById("verifierDialogClose")?.addEventListener("click", () => vd.close());
    vd.addEventListener("click", (e) => {
      if (e.target === vd) vd.close();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (lb && lb.open && state.lightboxItems.length > 1) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    }
  });
}

function renderFooterLinks() {
  const container = document.getElementById("footerProjects");
  if (!container) return;
  container.innerHTML = PROJECTS.map((p) =>
    `<a href="${resolveAsset(p.pagePath)}" data-footer-tab="${p.slug}">${p.name}</a>`
  ).join("");
  container.querySelectorAll("[data-footer-tab]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(a.dataset.footerTab);
    });
  });
}

async function main() {
  getAppRoot();
  initTheme();
  state.activeTab = getInitialTab();
  buildTopbar();
  renderFooterLinks();
  setupDialogs();
  renderStage(false);
  requestAnimationFrame(() => updateTabPill(true));

  window.addEventListener("popstate", (e) => {
    const t = e.state?.tab || getInitialTab();
    if (t !== state.activeTab) {
      state.activeTab = t;
      renderStage(true);
    }
  });

  const live = await loadAllReleases();
  const changed = Object.keys(live).some((k) => live[k]?.tag !== state.releases[k]?.tag);
  state.releases = live;
  if (changed) renderStage(false);
}

main();
