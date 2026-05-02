# kochie.io — rebuild

*Design spec. 2026-05-02. Companion to `docs/01-brand-foundation.md`, `docs/02-visual-identity.md`, `docs/03-per-site-positioning.md`. Codename: none — the property is its own name.*

---

## 1. Summary

Strip-and-rebuild of `kochie.io` as the **consulting business front** of the Kochie Engineering family. Light-leaning dual-mode (cool bluestone in dark), warm Melbourne register, four-colour structural system (paper · bluestone · signal yellow · patina green), Geist Sans only, MDX content, two signature spectacles: an interactive **Sky Chart** of the Southern sky over Melbourne, and a real-time **Live Studio** dashboard. Single PR, no incremental flag, six implementation phases.

The site replaces the current "Web Development, Made Simple" agency-shaped scaffold (multilingual support, services grid, generic space-gradient hero) with a studio-of-one front: hero, live status, selected case studies (with an "Available for engagements" framing while the case-study list is empty), products as studio-POV write-ups, three engagement shapes ("How I work"), a teaser of the latest from the blog, and a clear contact path through cal.com.

## 2. Goals

- Read as **a one-person consulting studio** to engineering peers, not a web agency to SMBs.
- Make case studies the credibility surface and products the receipts; surface both prominently while the case-study list grows over time.
- Establish a Melbourne-specific design language distinct from `blog.kochie.io` (warm soot serif editorial) — same family, different voice.
- Deliver one or two signature moments (spectacles) that elevate the site beyond minimalism without breaking the "engineering, not techy" register.
- Land a single accessible, performant, light-mode-default site with a comfortable dark-mode peer ("dusk bluestone", not midnight).
- Ship the entire rebuild in one PR. No incremental migration; the existing scaffold is misaligned enough that a clean replacement is faster than gradual refactor.

## 3. Non-goals

- Redesigning `me.kochie.io`, `blog.kochie.io`, or `touch-typer.kochie.io`. Those properties are out of scope; this site links to them.
- A headless CMS. MDX in repo is the authoring loop.
- A newsletter on `kochie.io`. Newsletter belongs to the blog (per `kochie-engineering-marketing-strategy.md`).
- Search.
- Multi-author support; Rob is the only author.
- Migrating any existing content from the current site (the existing copy is wrong for the brand and is being discarded).
- Three.js / WebGPU rendering of the Sky Chart in v1. SVG is sufficient; Three.js is reserved as a v2 enhancement.

## 4. Audience and content fit

**Primary.** Hiring managers, engineering leaders, founders, and procurement staff at Series A–C startups and mid-sized enterprises evaluating a small-but-expert engineering engagement (AI security, AWS internals, systems audits). They arrive via direct referral, the blog, or a search for Rob's name.

**Secondary.** Engineering peers (the same audience the blog serves) who want to know "wait, who is this person and what do they ship?" They arrive from a blog post, a product (Touch Typer / MetaFixer), or a conference talk.

**Tertiary.** Conference organisers and podcast hosts doing a 60-second sniff test before reaching out.

The site has to read credibly to the primary audience while not patronising the secondary. The Sky Chart and Live Studio are the moves that earn it credibility with peers; the case-study and engagement-shape content earns it credibility with primary buyers.

## 5. Design principles

These govern every decision below. When tokens conflict, the principle wins.

1. **Engineering, not techy.** No SaaS gradients, no generic dark "tech" mode, no animated particle backgrounds without astronomical meaning, no agency-template language.
2. **Type does the work.** Strong typographic system, minimal ornament. Geist Sans + Geist Mono only.
3. **Four colours, used confidently.** Paper, bluestone, signal yellow, patina green. Each carries structural weight, not just accent decoration.
4. **Spectacle without bloat.** Two signature moments, both under 10KB initial weight, both with static fallbacks for reduced-motion and mobile.
5. **Family resemblance, distinct voice.** kochie.io shares warm Melbourne register, mono kicker discipline, and figure-frame restraint with `blog.kochie.io`, but differs in mode default (light vs dark), body face (sans vs serif), accent (signal vs clay), and content shape (concise studio vs long-form editorial).

## 6. Colour system

### 6.1. Token table

Wired through Tailwind v4 `@theme` from CSS custom properties on `:root` and `:root[data-theme="dark"]`.

| Token | Light hex | Dark hex | Role |
|---|---|---|---|
| `bg` | `#F4EDD9` (cream) | `#2A3340` (dusk bluestone) | Page ground |
| `bg-deep` | `#ECE2C6` (sandstone) | `#1F2933` (bluestone) | Topbar / footer plate · alternating section grounds |
| `bg-soft` | `#FAF6E8` | `#363F4D` | Cards, lifted surfaces, the Sky Chart plate |
| `text` | `#1F2933` | `#F4EDD9` | Primary text |
| `text-mute` | `#3D4754` | `#C9CFD7` | Body / secondary |
| `text-soft` | `#6B7480` | `#8A93A0` | Mono meta, captions, tertiary |
| `signal` | `#DBC23A` | `#F2DC4A` | Primary accent — CTA fill, kicker numbers, lockup slash, α STUDIO node |
| `patina` | `#3D6B5C` | `#88A89A` | Secondary accent — ridgeline, "Now" labels, product top borders, hover-state CTA |
| `rule` | `rgba(31,41,51,0.14)` | `rgba(244,239,217,0.10)` | Hairlines, dividers |
| `rule-strong` | `rgba(31,41,51,0.30)` | `rgba(244,239,217,0.22)` | Frame borders, scrubber tracks |

### 6.2. Tokens reserved (must not appear on this property)

- `clay` `#C46A4A` — owned by the blog. kochie.io does not use it anywhere.
- `terminal` `#00D17A` — retired across the family.
- `coral` `#F26D5B` — reserved for me.kochie.io.
- `key` `#0E7C7B` — reserved for touch-typer.kochie.io.

### 6.3. Mode resolution

- Default: respect `prefers-color-scheme` on first load.
- Persistence: user override stored in `localStorage` via `next-themes`.
- No theme flash: tiny inline script in `<head>` sets `data-theme` on `<html>` before paint.
- Toggle UI: small mono pill in the topbar, just before the Book a Call CTA. Active mode label + glowing dot in the active accent.

### 6.4. Accessibility

- All body text passes WCAG AA on its background in both modes.
- `signal` is never used for body text on either ground.
- `patina` (light) `#3D6B5C` on cream `#F4EDD9` for body links: passes AA at 17px+; pre-test before merge and fall back to `#2F564A` if it fails.
- Focus rings: 2px solid `signal` at 2px offset on every interactive element.
- `prefers-reduced-motion: reduce` disables all rotation, twinkle, hover transitions, and card translateY.

## 7. Typography

| Role | Family | Fallback |
|---|---|---|
| UI + headings + body | **Geist Sans** | `ui-sans-serif, system-ui, sans-serif` |
| Mono (kickers, meta, chart labels, cartouche, code) | **Geist Mono** | `ui-monospace, SFMono-Regular, monospace` |

Self-hosted via `next/font`. No serif on this property — that is blog-only territory. Inter and Lato are removed from the project.

### 7.1. Type scale (rem, base 16px)

| Token | Size | Line | Weight | Use |
|---|---|---|---|---|
| `display-xl` | 4.5rem (72px) | 0.95 | 600 | Homepage hero H1 |
| `display-lg` | 2.625rem (42px) | 1.0 | 400 italic | Hero H1's `Melbourne.` line, hero subtitle |
| `h1` | 2rem (32px) | 1.05 | 600 | Page H1s (work, products, about) |
| `h2` | 2rem (32px) | 1.1 | 600 | Section heads on the homepage |
| `h3` | 1.125rem (18px) | 1.3 | 600 | Card titles |
| `body-lg` | 1.1875rem (19px) | 1.55 | 400 | Hero deck |
| `body` | 1rem (16px) | 1.55 | 400 | UI body |
| `small` | 0.875rem (14px) | 1.5 | 400 | Cards, secondary blocks |
| `meta` | 0.75rem (12px) | 1.5 | 500 | Mono kickers, dates, fig captions |
| `ui` | 0.875rem (14px) | 1.5 | 500 | Sans-serif nav and UI |

### 7.2. Typographic motifs

- Sentence-case headings, always. Title Case is retired.
- Mono meta-line on cards: `2026 · 6 weeks · ai security` with the year coloured `text` (bold) and the rest `text-soft`. **Not** `// 13 · TAGS` — that motif belongs to the blog.
- Section heads: sentence-case sans, no kicker, with the section tools (e.g., "All work →") on the right.
- Hero composition: `A studio of one.` (display-xl, ink/text) above `Melbourne.` (display-lg, italic, patina).

## 8. Layout

- Baseline grid: 8px. Spacing scale `4 8 12 16 24 32 48 64 96 128`.
- Content max-widths: `ui` (1200px) for landing/chrome; `wide` (880px) for hero figures and large diagrams within content pages; `prose` (640px) for long-form body content (case study and product-POV pages).
- Section vertical rhythm: 96px desktop, 64px tablet, 48px mobile.
- Topbar fixed-position by default at desktop, releases at mobile.

## 9. Page architecture

### 9.1. Top nav and footer (every page)

**Topbar.** Bluestone-deep ground. Brand lockup `Kochie Engineering / Studio` (slash in `signal`). Nav: `Work · Products · About`. Theme toggle. `Book a call →` CTA in `signal` fill.

**Polychrome banding.** 8px stripe directly under the topbar: `signal` (44%) · gap · `patina` (22%) · gap · `text` (rest). Manchester Unity tile-band reference. Once per page.

**Footer.** Bluestone-deep ground. Lockup, "Built in Melbourne · © 2026 Robert Koch · the studio side of the family". Filigree mark in `signal`. Nav: `Products · Writing ↗ · Talks ↗ · About · RSS · GitHub ↗`.

### 9.2. Home (`/`)

In order, top to bottom:

1. **Hero** — left/right split. Left: availability pill, H1 (`A studio of one.` / `Melbourne.`), deck, CTAs (`See selected work →` primary, `Book a call` secondary). Right: the Sky Chart spectacle.
2. **Live Studio** — bordered panel with bluestone bar (pulse · clock · data sources), 4-cell grid (Local time · Weather · Studio status · Latest dispatch), bottom strip ticker (AFL · Talk · Reading). Auto-updates every minute.
3. **Selected work** — 2-column card grid showing up to **3 most recent** case studies (`featured: true` first, then by `publishedDate`). Empty state at launch reads "Available for engagements — case studies appear here as engagements complete."
4. **Products** — 2-card grid. Touch Typer + MetaFixer at launch, with patina top borders. Each card: thumbnail, title, mono meta line, deck, CTAs `Studio POV →` (internal) + `Visit ↗` (external subdomain).
5. **How I work** — 3-card grid: Shape 01 Sprint (signal top border), Shape 02 Audit (patina top border), Shape 03 Embedded (text top border). The polychrome moment.
6. **From the blog** — 3-card teaser. Latest essays pulled from `blog.kochie.io/rss.xml` at build time. Patina left-border. CTA `Visit Field Journal ↗`.

### 9.3. Work (`/work`)

Two stacked sections. Top: "Available for engagements" framing — short H1, one-paragraph orientation, the three engagement shapes (reusing the home `HowIWorkGrid`), a Cal.com CTA. Bottom: case-study grid. Empty at launch; populates as engagements complete.

### 9.4. Work detail (`/work/[slug]`)

Page kicker (mono): `WORK · {YEAR} · {duration}`. H1. Italic deck. Mono meta line: `{client} · {role} · {scope tags}`. Optional hero figure. Prose body in 640px tier. Footer block: outcomes (bullet list), prev/next case studies.

### 9.5. Products (`/products`)

Card grid; same `ProductCard` as the home row. No additional framing copy needed.

### 9.6. Product detail (`/products/[slug]`)

Page kicker (mono): `PRODUCT · {YEAR}-`. H1 + tagline + italic deck. Hero figure (full-bleed within `wide` tier, 880px). Prose body in 640px. Footer: a clear "Visit {Product} ↗" CTA pointing to the product's own subdomain.

### 9.7. About (`/about`)

One-page MDX. Studio voice (third person). Brief origin, what kinds of work, links out to `me.kochie.io` for the human, `blog.kochie.io` for the writing.

## 10. The two spectacles

### 10.1. Sky Chart

A signed, dated, plate-framed astronomical chart of the southern sky as seen from Melbourne tonight, with the studio's body of work overlaid as a custom asterism.

**Layers.**
- **Real sky.** Five Southern Cross stars (α/β/γ/δ/ε Crucis) with magnitude-graded radii (α biggest, ε barely a dot; γ Gacrux rendered in `#9B5535` light / `#D4886F` dark to mark its real M-class red giant colour). Pointers (α/β Centauri) labelled in their actual position east of the Cross. 30–40 dim background stars at four magnitude tiers. Only the brightest three twinkle; twinkle disabled at `prefers-reduced-motion`.
- **Studio asterism.** α STUDIO (signal yellow disc with halo) anchored at chart-centre-west. β/γ products (patina green) and δ/ε engagements (bluestone) connected by patina dashed lines. Positions are read from MDX frontmatter (`constellation: α/β/γ/δ/ε/...`) so adding a new case study with `constellation: ζ` automatically lands a new node.

**Coordinate math.** All real stars stored as J2000 RA/Dec in `lib/astronomy.ts`. On client mount, convert to alt/az for Melbourne (37.81°S, 144.96°E) at current local sidereal time, project stereographically. The whole real-sky layer rotates inside one `<g transform="rotate(θ)">` where θ is derived from local time. The studio asterism does **not** rotate — it stays anchored to the studio centre while the real sky drifts over it.

**Default state.** Quiet. Only one label visible: `α STUDIO · kochie engineering`. Real stars are unlabelled dots; other studio nodes are dim.

**Interactive primitives.**
- *Hover any node group* → leader line draws to label, halo pulses, neighbouring nodes dim. Real stars reveal Bayer name (α ACRUX, β MIMOSA, etc.). Studio nodes additionally surface a tooltip popover (foreignObject) with title, mono meta, blurb, "Open studio POV →".
- *Click* a studio node → routes to `/about`, `/products/[slug]`, or `/work/[slug]`. Real stars are non-interactive context.
- *Drag* on the plate → free-rotates θ; `pointerup` resumes time-driven rotation. Mobile: two-finger pan.
- *View toggle* `[Both · Studio · Sky]` above the plate: hides the inactive layer.
- *Time scrubber* below the plate: slide forward/back to see the sky at other times tonight; stars reposition correctly.

**Plate chrome.** Single double-rule frame in `bluestone`. Header strip: `PL. KE — 001 · SOUTHERN SKY · MELBOURNE  ·  2026-05-02 · 21:14 AEST`. Cardinal compass marks (N/E/S/W) on the outer ring. Single-line cartouche bottom: `● Live · rotates with local time   ·   Drawn by R. Koch · Melbourne · J2026`.

**Performance.** Pure inline SVG, ~6KB. No third-party libraries.

**Failure / fallback.** Static SVG poster baked at build time; rendered if JS fails. `prefers-reduced-motion`: rotation halts at the configuration computed for current time on load; click and hover still work.

### 10.2. Live Studio

A real-time dashboard of the studio's current state. Expresses "the site is alive" without manual maintenance.

**Composition.**
- *Top bar* (bluestone-deep ground): `● LIVE · STUDIO STATUS  ·  21:14 AEST · MELBOURNE · MAY 02  ·  data: BOM · Squiggle · RSS`. The pulse dot is `signal` with a subtle box-shadow glow. (Cal.com is the destination for the *Book a call* CTA on every page; it is not a Live Studio data source.)
- *4-cell grid:*

  | Cell | Source | Cache | Failure mode |
  |---|---|---|---|
  | Local time | server-side `Australia/Melbourne` tz | none | impossible |
  | Weather | BOM XML feed (`IDV10450.xml` Melbourne forecast) | 30 min | last-known cached value, with a `~` glyph next to the cell |
  | Studio status | `lib/availability.ts` static config (`{slotsOpen, quarter}`) | n/a | always succeeds |
  | Latest dispatch | `https://blog.kochie.io/rss.xml` first item | 15 min | cell hides entirely if RSS fails |

- *Bottom strip ticker*: AFL fixture in season (Squiggle), upcoming talk (manual), currently reading (manual). Strip hides itself outside footy season or on Squiggle failure.

**Aggregation.** Single route handler at `/api/live-studio` returns one JSON blob. Edge runtime. `cache-control: s-maxage=60, stale-while-revalidate=300`. Client polls via SWR with `refreshInterval: 60_000`.

**Privacy.** No user IP forwarded to upstream APIs. All upstream fetches go server → upstream with `User-Agent: kochie.io/1.0 (rob@kochie.io)`. No client-side keys.

**Reduced motion.** Pulse-dot stops pulsing; values still update on the 60s tick.

## 11. Component inventory

### 11.1. Delete

`HeroSection`, `ProjectsSection`, `ServicesSection`, `GlobalSection`, `BlogSection`, `ContactSection`, `Footer`, `Navbar`, `StarsBackground`. All `space-*` colour tokens and `*-gradient` background utilities. `@fortawesome/*` packages. `tsparticles`. `Inter` and `Space Grotesk` font imports.

### 11.2. Keep

`src/components/ui/*` (shadcn primitives), `Fathom.tsx`, `mdx-components.tsx`, the `lib/`, `hooks/`, `actions/` directories where unrelated. `@calcom/embed-react`. Radix primitives. `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`. `@tailwindcss/typography`. `next-themes` (added).

### 11.3. New

```
src/components/
├── layout/
│   ├── Topbar.tsx, Footer.tsx
│   ├── PolychromeBand.tsx
│   ├── ThemeProvider.tsx, ThemeToggle.tsx
│
├── chrome/
│   ├── Filigree.tsx, Ridgeline.tsx
│   ├── AvailabilityPill.tsx, SectionHead.tsx
│
├── home/
│   ├── Hero.tsx, NowGrid.tsx
│   ├── SelectedWorkRow.tsx, ProductsRow.tsx
│   ├── HowIWorkGrid.tsx, WritingTeaser.tsx
│
├── spectacles/
│   ├── SkyChart/
│   │   ├── SkyChart.tsx, compute.ts
│   │   ├── ViewToggle.tsx, TimeScrubber.tsx
│   │   ├── NodeTooltip.tsx, data.ts
│   │
│   └── LiveStudio/
│       ├── LiveStudio.tsx, LiveBar.tsx
│       ├── LiveCell.tsx, LiveStrip.tsx
│       ├── useLiveStudio.ts
│
├── cards/
│   ├── WorkCard.tsx, ProductCard.tsx
│   ├── EssayCard.tsx, HowCard.tsx
│   ├── TagPill.tsx
│
└── content/
    ├── WorkLayout.tsx, ProductLayout.tsx
    ├── PageKicker.tsx, ProseStyle.tsx

src/lib/
├── content.ts (loadMDX dir helper)
├── time.ts, astronomy.ts
├── blog-rss.ts, bom.ts, squiggle.ts, availability.ts

src/app/
├── api/live-studio/route.ts, api/sky/route.ts
├── work/page.tsx, work/[slug]/page.tsx
├── products/page.tsx, products/[slug]/page.tsx
├── about/page.tsx
```

About 25 new files, ~12 deletions. Sky Chart is the longest at ~350 lines (SVG composition + interactivity + data wiring); most components are 50–150.

## 12. Content model

MDX with frontmatter, read at build time via `gray-matter` + a `loadMDX(dir)` helper in `src/lib/content.ts`. No Contentlayer.

### 12.1. Case study frontmatter (`content/work/[slug].mdx`)

```yaml
title: "Hardening AI agent traffic for a Series B platform"
client: Redactive          # null when anonymised
year: 2026
duration: "6 weeks"
shape: sprint              # sprint | audit | embedded
role: "Lead engineer"
scope: ["AI security", "AWS", "infrastructure"]
outcomes:
  - "Reduced agent attack surface by 40%"
  - "Shipped a written runbook for the on-call team"
deck: "One-sentence orientation for what this engagement was."
hero: ./hero.png
publishedDate: 2026-08-12
featured: true             # surfaces on /
status: completed          # completed | active | reserved
constellation: "δ"         # Bayer letter on the Sky Chart
slug: redactive-agent-hardening   # auto from filename if omitted
```

### 12.2. Product frontmatter (`content/products/[slug].mdx`)

```yaml
title: "Touch Typer"
tagline: "Practice typing. See it stick."
year: "2024–"
platforms: [linux, macos, windows]
oss: true
repoUrl: https://github.com/kochie/touch-typer
siteUrl: https://touch-typer.kochie.io
deck: "A typing tutor that respects your time."
hero: ./hero.png
constellation: "β"
status: active             # active | maintenance | archived
```

### 12.3. Image handling

Hero / thumbnail images colocated in `content/[type]/[slug]/`. `next/image` with the static-import pattern; same convention as the blog repo.

## 13. Migration plan

Six phases on a `feat/rebuild-2026` branch. Squashed into one commit per phase before merge. Single PR to `master`, no incremental flag.

**Phase 1 — Foundation.** Tailwind v4 `@theme` migration, design-token CSS custom properties (light + dark), Geist fonts via `next/font`, Lucide replaces FontAwesome, `ThemeProvider` with no-flash inline script, delete `tsparticles` + `space-*` tokens + `*-gradient` utilities. **Visual change: zero. Smoke-test of new tokens.**

**Phase 2 — Layout shells.** `Topbar`, `Footer`, `PolychromeBand`, `ThemeToggle`. `Filigree`, `Ridgeline`, `AvailabilityPill`, `SectionHead`, `TagPill`. New `app/layout.tsx`. New `app/page.tsx` rendering Hero only (no Sky Chart yet) with placeholders below. Delete the old section components and `Navbar`/`Footer`. **Visual change: home shell on the new tokens.**

**Phase 3 — Content + cards.** `lib/content.ts` and the MDX schemas. Seed `content/work/.gitkeep` (empty for launch) + `content/products/touch-typer.mdx` + `content/products/metafixer.mdx` with real-but-minimal copy. `WorkCard`, `ProductCard`, `EssayCard`, `HowCard`. `SelectedWorkRow` (with empty state), `ProductsRow`, `HowIWorkGrid`, `WritingTeaser`. `/work`, `/work/[slug]`, `/products`, `/products/[slug]`, `/about` routes with their layouts. **Visual change: home is content-complete except the two spectacles.**

**Phase 4 — Sky Chart.** `lib/astronomy.ts` + `lib/time.ts` with Vitest unit tests for the projection math against known star positions. `SkyChart`, `ViewToggle`, `TimeScrubber`, `NodeTooltip`. `data.ts` reads MDX frontmatter and emits the studio asterism. Mobile drag→tap-to-reveal swap. Reduced-motion verification. Static fallback poster baked at build time. **Visual change: hero feature lands.**

**Phase 5 — Live Studio.** `/api/live-studio` route handler. Mock data first, then BOM, then RSS, then Squiggle — each integration is its own commit. `LiveStudio` + `LiveBar` + `LiveCell` + `LiveStrip`. `useLiveStudio` SWR hook. Verify failure modes (network down → BOM stale flag, RSS hide, strip hide outside season). **Visual change: second feature lands.**

**Phase 6 — Polish + ship.** Wire the home composition end to end. Regenerate `next/og` opengraph image with the new lockup. Update `manifest.ts`, `sitemap.ts`, `robots.ts`, `metadata` in `app/layout.tsx`. Lighthouse 95+, INP < 200ms, no CLS. Visual regression sanity walk: every route in both modes, desktop + mobile. Squash, merge, Vercel auto-deploys.

## 14. Out of scope (this rebuild)

- Newsletter integration (belongs to the blog).
- Search.
- Three.js / WebGPU upgrade of the Sky Chart (v2 path).
- Interactive case-study diagrams in the Bartosz Ciechanowski register (per-article, ships when case studies exist).
- Analytics on Sky Chart node clicks (Phase 7+).
- A `/now` page separate from the home Live Studio (current Live Studio is sufficient).
- Any sub-property work on me.kochie.io / blog / Touch Typer.

## 15. Decision log (what was rejected and why)

- **Cool slate + electric grid + warm-soot dark hero (early sketches).** Rejected as SaaS-glossy / "creative agency" — wrong register for an engineering studio. Replaced with warm-Melbourne register sharing the blog's paper warmth.
- **Mono `// 01` and `// SECTION` kicker motif.** Owned by the blog. Reusing it on kochie.io would erase the family distinction. Replaced with sentence-case section heads, hairline section dividers, and coordinate-style mono meta (`2026 · 6 weeks · ai security` without `//`).
- **Clay terracotta as accent.** Owned by the blog. kochie.io's Melbourne complement is **patina green** (Royal Exhibition Building copper dome + Manchester Unity faience reference) — historically grounded and visually distinct.
- **Light-only mode (interim direction).** Initially adopted to maximise family contrast with the dark-first blog. Walked back to dual mode after user feedback; dark mode added as "dusk bluestone" (`#2A3340`) — comfortably above pure black, still distinct from the blog's warm soot.
- **Three.js hero in v1.** Tempting given the studio's existing n-body work, but mismatched register (reads "creative agency" not "engineering studio") and high implementation cost relative to spectacle value. SVG Sky Chart delivers the same conceptual move at one-tenth the weight; Three.js is reserved as a v2 enhancement.
- **Bruno Simon-style 3D playground / Stripe-globe-style WebGL Earth.** Too generic / not Melbourne-specific. The Sky Chart says "looking south from Melbourne" in a way a globe cannot.
- **Interactive Ciechanowski-style explainer diagrams as a homepage spectacle.** Per-article, not per-site. Belong inside future case studies, not the homepage.
- **Filigree at every section break.** Tested in v3 and read as "decorative agency" rather than "studio mark." Pulled back to two appearances per page (top of the hero, in the footer).
- **Hosier-Lane-style layered paste-up / collage register.** Tempting but reads as "creative agency", not "engineering studio." Restraint wins.
- **A paid Letterbox display face for the hero.** Over-budget for v1. Geist Sans does the work.
- **A separate `/now` route.** The Live Studio panel on the homepage is sufficient. A dedicated `/now` page would duplicate content.

## 16. Open questions (pre-implementation)

These are decided enough to proceed, but flagged for the implementation plan to surface.

- **Light-mode `patina` body-link contrast.** `#3D6B5C` on `#F4EDD9` should pass AA at 17px+; pre-test before merge. Fall back to `#2F564A` if borderline.
- **Sky Chart hover/leader-line rendering on touch devices.** Tap-to-reveal first tap shows the label, second tap navigates. Verify the affordance is clear; if not, swap to a long-press preview.
- **BOM XML feed reliability.** If BOM proves flaky in production, switch to OpenWeather as a fallback adapter behind the same `/api/live-studio` interface.
- **Squiggle in the off-season.** Strip hides itself outside footy season. Confirm the season boundary detection (March → September each year) covers finals correctly.
- **Constellation field overflow.** The Greek alphabet runs out at 24 letters. If the studio accumulates >24 cases + products, the chart paginates or compresses. Defer; a problem to enjoy.

## 17. References

- `docs/01-brand-foundation.md` — voice, audience, brand architecture
- `docs/02-visual-identity.md` — master visual identity (kochie.io guidance)
- `docs/03-per-site-positioning.md` — kochie.io role, hero copy, IA
- `docs/2026-04-30-blog-redesign-design.md` — sister property, Field Journal — for family distinction
- `docs/2026-05-01-projects-design.md` — sister property, Projects on the blog — for content-model precedent
- `docs/kochie-engineering-marketing-strategy.md` — strategy context, channel positioning
- `.superpowers/brainstorm/72445-1777687719/melbourne-research.md` — Tavily-cited Melbourne design language brief (architecture, typography, materials, references)
- `.superpowers/brainstorm/72445-1777687719/spectacle-research.md` — Tavily-cited spectacle taxonomy (Bruno Simon, Ciechanowski, Maggie Appleton, Sivers /now, Squiggle, BOM)

---

*Locked direction: kochie.io rebuild. Next: implementation plan.*
