import { PROJECTS, STATIC_RELEASES, formatBytes } from "./catalog.js";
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
    { threshold: 0.08 }
  );
  targets.forEach((el) => observer.observe(el));
}

function renderReleaseSection(project, release) {
  const tagEls = document.querySelectorAll("[data-release-tag]");
  const dateEls = document.querySelectorAll("[data-release-date]");
  const primaryBtns = document.querySelectorAll("[data-download-primary]");
  const assetsBody = document.getElementById("releaseAssetsBody");
  const releasePageLink = document.getElementById("releasePageLink");

  tagEls.forEach((el) => {
    el.textContent = release.tag || "-";
  });
  dateEls.forEach((el) => {
    el.textContent = release.publishedAt || "-";
  });
  const primaryUrl = getPrimaryAssetUrl(project, release);
  primaryBtns.forEach((btn) => {
    btn.href = primaryUrl;
    if (release.tag) {
      btn.textContent = `Скачать ${release.tag}`;
    }
  });
  if (releasePageLink && release.htmlUrl) {
    releasePageLink.href = release.htmlUrl;
  }

  if (!assetsBody) return;
  assetsBody.innerHTML = "";

  for (const asset of release.assets || []) {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    const strong = document.createElement("strong");
    strong.textContent = asset.name;
    const note = document.createElement("div");
    note.style.fontSize = "13px";
    note.style.color = "var(--light-muted)";
    note.textContent = asset.note || "";
    tdName.append(strong, note);

    const tdSize = document.createElement("td");
    tdSize.className = "tabular";
    tdSize.textContent = formatBytes(asset.size);

    const tdSha = document.createElement("td");
    if (asset.sha256) {
      const wrap = document.createElement("div");
      wrap.className = "sha-cell";
      const code = document.createElement("code");
      code.textContent = `${asset.sha256.slice(0, 16)}...${asset.sha256.slice(-8)}`;
      code.title = asset.sha256;
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.textContent = "Копировать";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(asset.sha256);
          copyBtn.textContent = "Скопировано";
          setTimeout(() => {
            copyBtn.textContent = "Копировать";
          }, 1600);
        } catch {
          copyBtn.textContent = "Выделите код";
        }
      });
      wrap.append(code, copyBtn);
      tdSha.appendChild(wrap);
    } else {
      const span = document.createElement("span");
      span.style.color = "var(--light-muted)";
      span.textContent = "См. страницу релиза";
      tdSha.appendChild(span);
    }

    const tdDl = document.createElement("td");
    const dlLink = document.createElement("a");
    dlLink.href = asset.url;
    dlLink.className = "btn nav-cta";
    dlLink.textContent = "Скачать";
    tdDl.appendChild(dlLink);

    tr.append(tdName, tdSize, tdSha, tdDl);
    assetsBody.appendChild(tr);
  }
}

async function main() {
  setupMotion();
  const slug = document.body?.dataset?.project;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return;

  const fallbackRel = STATIC_RELEASES[slug];
  if (fallbackRel) {
    renderReleaseSection(project, fallbackRel);
  }

  const verifier = initVerifier(STATIC_RELEASES, slug);
  const allLive = await loadAllReleases();
  if (allLive[slug]) {
    renderReleaseSection(project, allLive[slug]);
  }
  if (verifier) {
    verifier.updateIndex(allLive);
  }
}

main();
