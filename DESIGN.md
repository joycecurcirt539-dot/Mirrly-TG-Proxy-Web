# MirrlyDev Soft-Craft Tabbed Showcase — Design Contract

## 1. Visual Identity & Colour Tokens
Light-first airy workspace (`#F5F7FB`) with subtle white elevated surfaces (`#FFFFFF`), whisper-soft ambient shadow (`0 1px 2px rgba(15,23,42,0.04), 0 12px 32px -16px rgba(15,23,42,0.08)`), 1px delicate hairline borders (`rgba(15,23,42,0.07)`), and a persistent Dark Mode toggle (`#0C1018` / `#141B27`).

### Living Per-Tab Accents
- `overview` (MirrlyDev): `#0EA5E9` (`--accent-strong: #0284C7`, soft `#E0F2FE`)
- `mirrly-tg-proxy`: `#10B981` (`--accent-strong: #059669`, soft `#D1FAE5`)
- `mirrlygram`: `#26A5E4` (`--accent-strong: #0284C7`, soft `#E0F4FF`)
- `zapret-mirrly-gui`: `#F59E0B` (`--accent-strong: #B45309`, soft `#FEF3C7`)
- `mirrly`: `#2563EB` (`--accent-strong: #1D4ED8`, soft `#DBEAFE`)
- `mirrlyengine`: `#0891B2` (`--accent-strong: #0E7490`, soft `#CFFAFE`)
- `mirrlybench`: `#16A34A` (`--accent-strong: #15803D`, soft `#DCFCE7`)

## 2. Concentric Radii & Motion Discipline (Emil Kowalski)
- Outer bento/showcase containers: `24px`
- Inner cards & desktop screenshots: `16px`
- Phone frames (`9:19.5` upright): `22px` outer bezel, `16px` screen crop
- Buttons & inputs: `13px`; squircle app mascots: `16px`; tabs & pills: `999px`
- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Tactile press: `scale(0.97)` on `:active`; GPU `translate3d` sliding pill on tabs; blur(2px) subtle crossfade on view switch; `@media (prefers-reduced-motion: reduce)` honored everywhere.

## 3. Typography
- Primary UI & Display face: `Onest` (`400`, `500`, `600`, `700`) + `tabular-nums` for release tags, sizes, and counts.
- Code & SHA-256 face: `ui-monospace` strictly inside `<code>` / `<pre>`.
