import { PROJECTS, STATIC_RELEASES, resolvePath } from "./catalog.js";
import { loadAllReleases, getPrimaryAssetUrl } from "./releases.js";
import { initVerifier } from "./verifier.js";

document.documentElement.classList.add("js-ready");

function setupMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll("[data-reveal], [data-shutter]");

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || "0";
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));

  // Inline hero image gentle cycle across real screenshots
  const heroSlotImg = document.getElementById("heroInlineImg");
  if (heroSlotImg && !reduced) {
    const frames = [
      resolvePath("assets/media/brand/mirrlydev.jpg"),
      resolvePath("assets/media/zapret/dashboard.png"),
      resolvePath("assets/media/mirrly/hub-live-preview.jpg"),
      resolvePath("assets/media/tg-proxy/home.jpg")
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % frames.length;
      heroSlotImg.src = frames[idx];
    }, 3200);
  }
}

function setupWorkIndex(releasesRef) {
  const buttons = document.querySelectorAll(".work-name-btn[data-slug]");
  const logoEl = document.getElementById("workDetailLogo");
  const titleEl = document.getElementById("workDetailTitle");
  const metaEl = document.getElementById("workDetailMeta");
  const descEl = document.getElementById("workDetailDesc");
  const previewEl = document.getElementById("workDetailPreview");
  const openBtn = document.getElementById("workDetailPage");
  const dlBtn = document.getElementById("workDetailDownload");

  if (!buttons.length || !titleEl) return;

  const activate = (slug) => {
    const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];
    const rel = releasesRef.current[project.slug] || STATIC_RELEASES[project.slug];

    buttons.forEach((b) => {
      const match = b.dataset.slug === project.slug;
      b.classList.toggle("is-active", match);
      b.setAttribute("aria-pressed", match ? "true" : "false");
    });

    if (logoEl) {
      logoEl.src = resolvePath(project.logo);
      logoEl.alt = project.name;
    }
    titleEl.textContent = project.name;
    if (metaEl) {
      metaEl.textContent = `${project.platform}, ${rel ? rel.tag : ""}, ${project.license}`;
    }
    if (descEl) descEl.textContent = project.summary;
    if (previewEl) {
      previewEl.src = resolvePath(project.previewImage);
      previewEl.alt = `Экран ${project.name}`;
    }
    if (openBtn) openBtn.href = resolvePath(project.pagePath);
    if (dlBtn) {
      dlBtn.href = getPrimaryAssetUrl(project, rel);
      dlBtn.textContent = rel ? `Скачать ${rel.tag}` : "Скачать";
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => activate(btn.dataset.slug));
    btn.addEventListener("mouseenter", () => activate(btn.dataset.slug));
  });

  activate(PROJECTS[0].slug);
  return { refresh: () => {
    const active = document.querySelector(".work-name-btn.is-active");
    activate(active ? active.dataset.slug : PROJECTS[0].slug);
  }};
}

function setupTaskFinder(releasesRef) {
  const input = document.getElementById("taskFinderInput");
  const presets = document.querySelectorAll(".finder-preset[data-query]");
  const logoEl = document.getElementById("finderLogo");
  const nameEl = document.getElementById("finderName");
  const subEl = document.getElementById("finderSub");
  const pageEl = document.getElementById("finderPageLink");
  const dlEl = document.getElementById("finderDownloadLink");

  if (!input || !nameEl) return;

  const findMatch = (raw) => {
    const q = raw.trim().toLowerCase();
    if (!q) return PROJECTS[0];

    let best = PROJECTS[0];
    let bestScore = -1;
    for (const p of PROJECTS) {
      let score = 0;
      const hay = `${p.name} ${p.platform} ${p.category} ${p.tagline} ${p.summary}`.toLowerCase();
      if (p.name.toLowerCase().includes(q)) score += 6;
      for (const kw of p.keywords) {
        if (q.includes(kw)) score += 4;
        else if (kw.includes(q) && q.length >= 2) score += 2;
      }
      for (const word of q.split(/\s+/)) {
        if (word.length >= 2 && hay.includes(word)) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    return best;
  };

  const renderMatch = (query) => {
    const match = findMatch(query);
    const rel = releasesRef.current[match.slug] || STATIC_RELEASES[match.slug];
    if (logoEl) {
      logoEl.src = resolvePath(match.logo);
      logoEl.alt = match.name;
    }
    nameEl.textContent = `${match.name} (${match.platform}, ${rel ? rel.tag : ""})`;
    if (subEl) subEl.textContent = match.tagline;
    if (pageEl) pageEl.href = resolvePath(match.pagePath);
    if (dlEl) {
      dlEl.href = getPrimaryAssetUrl(match, rel);
      dlEl.textContent = `Скачать ${rel ? rel.tag : ""}`.trim();
    }

    presets.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.query.toLowerCase() === query.trim().toLowerCase());
    });
  };

  input.addEventListener("input", (e) => renderMatch(e.target.value));
  presets.forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.query;
      renderMatch(btn.dataset.query);
    });
  });

  renderMatch(input.value || "Telegram без системного VPN");
  return { refresh: () => renderMatch(input.value) };
}

function setupArchitectureSlider() {
  const range = document.getElementById("archRange");
  const titleEl = document.getElementById("archStageTitle");
  const copyEl = document.getElementById("archStageCopy");
  const factsEl = document.getElementById("archStageFacts");
  const imgEl = document.getElementById("archStageImg");
  const capLeftEl = document.getElementById("archCapLeft");
  const capRightEl = document.getElementById("archCapRight");
  const linkEl = document.getElementById("archStageLink");
  const stopBtns = document.querySelectorAll(".stage-stop-btn[data-stage]");

  if (!range || !titleEl || !factsEl) return;

  const stages = [
    {
      label: "Шлюз без VPN",
      title: "Шлюз без VPN",
      copy: "Mirrly TG Proxy запускает компактное ядро прямо на Android, поднимает SOCKS5 или MTProto FakeTLS на localhost и пропускает только трафик Telegram.",
      facts: [
        "Не ломает российские банки и госуслуги при работе",
        "Включает отдельный режим WARP MASQUE VPN и генератор AmneziaWG",
        "Подходит для работы поверх мобильной сети и Wi-Fi"
      ],
      img: "assets/media/tg-proxy/workers_manager.jpg",
      capLeft: "Mirrly TG Proxy, Android",
      capRight: "SOCKS5 / MTProto / WARP",
      href: "projects/mirrly-tg-proxy.html"
    },
    {
      label: "Встроенный клиент",
      title: "Клиент с ядром",
      copy: "MirrlyGram объединяет интерфейс Telegram v13.2.2 и нативную библиотеку libmirrlyengine.so через JNI без отдельного прокси-приложения.",
      facts: [
        "Работает сразу после установки: ничего не нужно настраивать",
        "Сохраняет локальную историю правок сообщений и офлайн-заметки",
        "Интеграция Яндекс Карт для корректной работы геопозиции"
      ],
      img: "assets/media/mirrlygram/social.png",
      capLeft: "MirrlyGram, v13.2.2",
      capRight: "JNI + libmirrlyengine.so",
      href: "projects/mirrlygram.html"
    },
    {
      label: "Ядро на Rust",
      title: "Ядро на Rust",
      copy: "Вся криптография (rustls, ring), HTTP/2-мультиплексирование (h2) и алгоритмы AutoPilot живут в одном репозитории mirrlyengine.",
      facts: [
        "101 экспортированная функция C-FFI и 65 функций JNI",
        "Выравнивание ELF LOAD 16 KiB для современных версий Android",
        "225 автоматических тестов в одном ядре для мобильных и ПК-клиентов"
      ],
      img: "assets/media/engine/social.png",
      capLeft: "mirrlyengine, v1.0.0",
      capRight: "Rust + Tokio + C-FFI",
      href: "projects/mirrlyengine.html"
    },
    {
      label: "Замер в изоляции",
      title: "Тесты в изоляции",
      copy: "MirrlyBench запускает каждый проверяемый прокси в отдельном процессе ОС и снимает реальные метрики p50/p99, RAM и нагрева.",
      facts: [
        "Последовательный запуск дочерних PID на Android и Windows",
        "Учёт времени CPU через GetProcessTimes и /proc",
        "Режим OFAT Lab и готовый интерактивный HTML-отчёт"
      ],
      img: "assets/media/bench/social.png",
      capLeft: "MirrlyBench, v1.0.0",
      capRight: "Android APK + Windows CLI",
      href: "projects/mirrlybench.html"
    }
  ];

  const renderStage = (idxRaw) => {
    const idx = Math.max(0, Math.min(stages.length - 1, Number(idxRaw) || 0));
    const s = stages[idx];
    range.value = String(idx);
    titleEl.textContent = s.title;
    copyEl.textContent = s.copy;
    factsEl.innerHTML = s.facts.map((f) => `<li>${f}</li>`).join("");
    if (imgEl) {
      imgEl.src = resolvePath(s.img);
      imgEl.alt = s.capLeft;
    }
    if (capLeftEl) capLeftEl.textContent = s.capLeft;
    if (capRightEl) capRightEl.textContent = s.capRight;
    if (linkEl) {
      linkEl.href = resolvePath(s.href);
      linkEl.textContent = `Открыть ${s.capLeft.split(", ")[0]}`;
    }
    stopBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.stage) === idx);
    });
  };

  range.addEventListener("input", (e) => renderStage(e.target.value));
  stopBtns.forEach((b) => {
    b.addEventListener("click", () => renderStage(b.dataset.stage));
  });

  renderStage(0);
}

async function main() {
  const releasesRef = { current: { ...STATIC_RELEASES } };

  setupMotion();
  const workCtrl = setupWorkIndex(releasesRef);
  const finderCtrl = setupTaskFinder(releasesRef);
  setupArchitectureSlider();
  const verifierCtrl = initVerifier(releasesRef.current, null);

  const live = await loadAllReleases();
  releasesRef.current = live;
  if (workCtrl) workCtrl.refresh();
  if (finderCtrl) finderCtrl.refresh();
  if (verifierCtrl) verifierCtrl.updateIndex(live);
}

main();
