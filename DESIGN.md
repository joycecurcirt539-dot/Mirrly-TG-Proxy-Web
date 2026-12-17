# MirrlyDev Unified Web Design Contract

Direction: `sentence-as-layout` (adapted for MirrlyDev bilingual/Russian software hub, seed `1253852828`).
Target routes: `/` (`index.html`) and `/projects/<slug>.html` for all 6 active repositories (`Mirrly-TG-Proxy`, `MirrlyGram`, `zapret-mirrly-gui`, `Mirrly`, `mirrlyengine`, `MirrlyBench`).

## 1. Colour System

Surfaces alternate strictly between deep dark fields and high-contrast light editorial fields, separated by tonal steps and vertical whitespace (zero gradients, zero drop shadows at rest, zero 1px decorative rules).

| Token | Role | Value |
| :--- | :--- | :--- |
| `--bg` | Dark ground (Hero, Showcase, Gallery, FAQ) | `#080B10` |
| `--surface` | Dark elevated panel (tone step) | `#121722` |
| `--surface-2` | Dark secondary panel / hover state | `#1A2230` |
| `--ink` | Primary ink on dark | `#F4F6FA` |
| `--muted` | Secondary ink on dark | `#9BA8BD` |
| `--light-bg` | Light ground (Projects, Architecture, Verifier) | `#F3F5F8` |
| `--light-surface` | Light elevated panel (tone step) | `#E5EAF0` |
| `--light-ink` | Primary ink on light | `#0B0F17` |
| `--light-muted` | Secondary ink on light | `#465163` |
| `--accent` | Brand highlight on dark | `#00AEEF` |
| `--accent-btn` | Solid primary action fill (AA+ with `#FFFFFF`) | `#0077B6` |
| `--accent-btn-hover` | Action hover / active fill | `#005F94` |
| `--ok` | Verification pass status | `#0D9488` |
| `--warn` | Notice / mismatch status | `#D97706` |
| `--err` | Invalid / failed status | `#E11D48` |

## 2. Typography

* Primary display & body face: **`Onest`** (`400`, `500`, `600`, `700`).
* Code & checksum face: **`JetBrains Mono`** — used strictly inside `<code>` / `<pre>` elements.
* 5-step fluid type scale (`tabular-nums` on metrics, versions, file sizes):
  * `--step-small`: `clamp(0.875rem, 0.84rem + 0.15vw, 0.9375rem)` (`14–15px`)
  * `--step-body`: `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` (`16–18px`, line-height `1.55`)
  * `--step-lead`: `clamp(1.25rem, 1.12rem + 0.55vw, 1.5rem)` (`20–24px`, line-height `1.38`)
  * `--step-head`: `clamp(2rem, 1.4rem + 2.6vw, 3.5rem)` (`32–56px`, line-height `1.04`, tracking `-0.03em`)
  * `--step-display`: `clamp(2.35rem, 1.5rem + 4.4vw, 5rem)` (`37.6–80px`, line-height `0.98`, tracking `-0.035em`)
* Every heading (`h1`–`h6`) fits in **2 lines or fewer** across `1440px`, `768px`, and `390px`.

## 3. Spatial Frame & Geometry

* Equal outer horizontal margins: `--gutter: clamp(20px, 3vw, 44px)`.
* Max content measure: `1360px`, centered with balanced asymmetrical inner columns (no orphaned half-width text sections).
* Section spacing: vertical padding `clamp(72px, 8vw, 128px)` so section transitions via tone flips feel decisive without dead voids.
* Square corners (`0px`) on primary CTA buttons and showcase frames; rounded-square (`14px`) only on existing brand app icons matching Android/WinUI adaptive launcher shapes.
* No eyebrow tags, no `01/02/03` numbering, no glassmorphism, no emoji UI chrome.
