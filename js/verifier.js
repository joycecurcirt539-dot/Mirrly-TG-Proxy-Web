import { KEYSTORE_SHA256, PROJECTS, STATIC_RELEASES, formatBytes } from "./catalog.js?v=20261217b";

function buildHashIndex(releasesBySlug) {
  const index = new Map();
  for (const project of PROJECTS) {
    const rel = (releasesBySlug && releasesBySlug[project.slug]) || STATIC_RELEASES[project.slug];
    if (!rel || !rel.assets) continue;
    for (const asset of rel.assets) {
      if (asset.sha256) {
        index.set(asset.sha256.toUpperCase(), {
          project: project.name,
          slug: project.slug,
          tag: rel.tag,
          file: asset.name,
          pagePath: project.pagePath
        });
      }
    }
  }
  return index;
}

export function initVerifier(releasesBySlug = null, scopeSlug = null) {
  const dropZone = document.getElementById("apkDropZone");
  const fileInput = document.getElementById("apkFileInput");
  const resultBox = document.getElementById("verifierResult");
  const fileMetaEl = document.getElementById("verifierFileMeta");
  const shaEl = document.getElementById("calculatedSha256");
  const verdictEl = document.getElementById("statusVerdict");
  const manualInput = document.getElementById("manualHashInput");
  const manualBtn = document.getElementById("manualHashBtn");

  if (!dropZone || !fileInput || !resultBox || !shaEl || !verdictEl) return;

  let hashIndex = buildHashIndex(releasesBySlug);
  const updateIndex = (newReleases) => {
    hashIndex = buildHashIndex(newReleases);
  };

  const evaluateHex = (hexRaw, fileName = "") => {
    const hex = hexRaw.replace(/[^A-Fa-f0-9]/g, "").toUpperCase();
    resultBox.hidden = false;
    shaEl.textContent = hex || "Неверный формат хеша";

    if (hex.length !== 64) {
      verdictEl.className = "verdict-warn";
      verdictEl.textContent = "SHA-256 должен содержать ровно 64 шестнадцатеричных символа.";
      return;
    }

    const hit = hashIndex.get(hex);
    if (hit) {
      const sameProjectNote =
        scopeSlug && hit.slug !== scopeSlug
          ? ` (относится к другому проекту экосистемы: ${hit.project})`
          : "";
      verdictEl.className = "verdict-ok";
      verdictEl.textContent = `Совпадение подтверждено: ${hit.project} ${hit.tag} (${hit.file})${sameProjectNote}. Официальный отпечаток ключа APK: ${KEYSTORE_SHA256}`;
      return;
    }

    verdictEl.className = "verdict-warn";
    verdictEl.textContent = fileName
      ? `Файл "${fileName}" не найден в таблице последних релизов. Сверьте хеш вручную со страницей конкретного релиза на GitHub.`
      : "Указанный хеш не совпадает ни с одним актуальным релизом. Проверьте, не скачан ли файл из стороннего источника или из более раннего тега.";
  };

  const processFile = async (file) => {
    if (!file) return;
    resultBox.hidden = false;
    if (fileMetaEl) {
      fileMetaEl.textContent = `Файл: ${file.name} (${formatBytes(file.size)})`;
    }
    shaEl.textContent = "Вычисление SHA-256 локально в браузере...";
    verdictEl.className = "verdict-info";
    verdictEl.textContent = "Идёт хеширование, файл не отправляется на сервер.";

    try {
      const buffer = await file.arrayBuffer();
      const digest = await crypto.subtle.digest("SHA-256", buffer);
      const bytes = Array.from(new Uint8Array(digest));
      const hex = bytes.map((b) => (b >> 4).toString(16) + (b & 15).toString(16)).join("").toUpperCase();
      evaluateHex(hex, file.name);
    } catch {
      verdictEl.className = "verdict-warn";
      verdictEl.textContent = "Браузер не смог прочитать файл для вычисления SHA-256.";
    }
  };

  fileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  });

  if (manualBtn && manualInput) {
    manualBtn.addEventListener("click", () => {
      if (fileMetaEl) fileMetaEl.textContent = "Проверка введённой строки SHA-256";
      evaluateHex(manualInput.value);
    });
    manualInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (fileMetaEl) fileMetaEl.textContent = "Проверка введённой строки SHA-256";
        evaluateHex(manualInput.value);
      }
    });
  }

  return { updateIndex };
}
