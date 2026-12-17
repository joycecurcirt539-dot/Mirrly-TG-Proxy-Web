import { OWNER, PROJECTS, STATIC_RELEASES } from "./catalog.js?v=20261217c";

const CACHE_PREFIX = "mirrly_rel_v2_";
const CACHE_TTL_MS = 30 * 60 * 1000;

function parseBodyHashes(bodyText) {
  const map = new Map();
  if (!bodyText) return map;
  const lines = bodyText.split(/\r?\n/);
  const shaRe = /\b([A-Fa-f0-9]{64})\b/g;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const matches = [...line.matchAll(shaRe)];
    if (!matches.length) continue;

    const context = `${lines[i - 1] || ""} ${line}`;
    const tokens = context.match(/[A-Za-z0-9._+\[\]-]+\.(?:apk|exe|zip|so|h)/gi) || [];
    for (const m of matches) {
      const hex = m[1].toUpperCase();
      if (tokens.length === 1) {
        map.set(tokens[0].toLowerCase(), hex);
      } else if (tokens.length > 0) {
        for (const t of tokens) {
          if (!map.has(t.toLowerCase())) map.set(t.toLowerCase(), hex);
        }
      }
      map.set(`__hex_${hex}`, hex);
    }
  }
  return map;
}

function normalizeNameKey(name) {
  return name.toLowerCase().replace(/[\[\]\s]+/g, "-").replace(/-+/g, "-");
}

function mergeReleaseData(project, liveJson) {
  const fallback = STATIC_RELEASES[project.slug] || {
    tag: "",
    publishedAt: "",
    htmlUrl: project.releasesUrl,
    primaryAsset: "",
    assets: []
  };

  if (!liveJson || !liveJson.tag_name) {
    return { ...fallback, source: "static" };
  }

  const sameTag = liveJson.tag_name === fallback.tag;
  const bodyHashes = parseBodyHashes(liveJson.body || "");
  const fallbackMap = new Map();
  if (sameTag) {
    for (const a of fallback.assets) {
      fallbackMap.set(a.name.toLowerCase(), a);
      fallbackMap.set(normalizeNameKey(a.name), a);
    }
  }

  const liveAssets = (liveJson.assets || [])
    .filter((a) => a.name !== "SHA256SUMS.txt")
    .map((a) => {
      const low = a.name.toLowerCase();
      const norm = normalizeNameKey(a.name);
      const fb = fallbackMap.get(low) || fallbackMap.get(norm);
      const shaFromBody = bodyHashes.get(low) || bodyHashes.get(norm);
      return {
        name: a.name,
        note: fb?.note || "Официальный артефакт релиза",
        size: a.size,
        url: a.browser_download_url,
        sha256: shaFromBody || (sameTag ? fb?.sha256 || "" : "")
      };
    });

  return {
    tag: liveJson.tag_name,
    publishedAt: (liveJson.published_at || "").slice(0, 10) || fallback.publishedAt,
    htmlUrl: liveJson.html_url || fallback.htmlUrl,
    primaryAsset: fallback.primaryAsset || (liveAssets[0]?.name ?? ""),
    assets: liveAssets.length ? liveAssets : fallback.assets,
    source: "github-api"
  };
}

export async function loadProjectRelease(slug) {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return null;

  const cacheKey = `${CACHE_PREFIX}${slug}`;
  try {
    const raw = sessionStorage.getItem(cacheKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data) {
        return parsed.data;
      }
    }
  } catch {
    // Ignore storage read restrictions
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const resp = await fetch(
      `https://api.github.com/repos/${OWNER}/${project.repo}/releases/latest`,
      { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal }
    );
    clearTimeout(timer);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    const merged = mergeReleaseData(project, json);
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: merged }));
    } catch {
      // Ignore storage quota errors
    }
    return merged;
  } catch {
    return mergeReleaseData(project, null);
  }
}

export async function loadAllReleases() {
  const entries = await Promise.all(
    PROJECTS.map(async (p) => [p.slug, await loadProjectRelease(p.slug)])
  );
  return Object.fromEntries(entries);
}

export function getPrimaryAssetUrl(project, release) {
  if (!release || !release.assets || !release.assets.length) {
    return `${project.releasesUrl}/latest`;
  }
  const preferred =
    release.assets.find((a) => a.name === release.primaryAsset) ||
    release.assets.find((a) => /arm64-v8a|universal|win-x64|\.exe$/i.test(a.name)) ||
    release.assets[0];
  return preferred.url;
}
