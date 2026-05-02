# Kochie Engineering — Visual Identity Guide

*The "how it looks" companion to `01-brand-foundation.md`. Opinionated. Implementable in Tailwind in an afternoon.*

*Revised 2026-05-02 to absorb the **Field Journal** blog redesign (`superpowers/specs/2026-04-30-blog-redesign-design.md`) and the **Projects** content concept (`superpowers/specs/2026-05-01-projects-design.md`). Where the blog spec is the source of truth for blog.kochie.io specifics, this document cross-links rather than duplicates.*

---

## 1. Design principle

> **Engineering, not "techy".**

Most personal-engineer brands fall into one of two visual traps: (a) generic SaaS gradient soup, or (b) maximalist "look at my terminal" cyberpunk. Kochie Engineering should look like *the engineering itself* — clean, exact, slightly utilitarian, with enough warmth to remind you a person made it. Think the visual register of *Stripe docs*, *Linear*, *Vercel*, *Geist UI* — but with a Melbourne softness rather than San Francisco gloss.

Three rules for every design decision:

1. **Type does most of the work.** Strong typographic system; minimal ornament.
2. **One signal colour, used sparingly.** Restraint reads as confidence.
3. **The mono font is a brand asset, not a cliché.** Use it deliberately for code, metadata, and small accents — not as decoration.

## 2. Colour system

### Master palette — Kochie Engineering

| Token | Hex | Role |
|---|---|---|
| `ink` | `#0B0F14` | Primary text on light, primary background on dark |
| `paper` | `#F7F6F1` | Primary background on light, primary text on dark. Slight warm cast keeps it from feeling sterile |
| `signal` | `#E8FF3F` | The one accent. Electric/hazard yellow. CTAs, hover states, key highlights |
| `wire` | `#1F4FFF` | Secondary accent. Use for links, code-token highlights, info states |
| `steel-700` | `#2A3340` | UI chrome on dark, borders, disabled states |
| `steel-300` | `#C7CDD4` | Borders on light, secondary text |
| `steel-100` | `#EDEEF0` | Subtle surfaces, table stripes, code block bg on light |

**Rationale.** The yellow does several jobs at once: it nods to electrical engineering (Rob's actual background), reads as energetic without being childish, and is rare enough in dev brands that it'll be recognisable. The blue is a safety valve for any context where yellow doesn't have enough contrast (it has WCAG AA issues on white at small sizes — see §6).

**Modes.** Build dark-first. Most of your audience reads in dark mode anyway, and the existing blog imagery (PCB green-on-dark) already cues that. Light mode is the polite fallback.

### Sub-brand accents

Each property keeps the master ink/paper/type system. They differ by **one accent colour** and **one motif**. That's it.

| Property | Accent | Hex | Motif |
|---|---|---|---|
| **kochie.io** (master) | `signal` yellow | `#E8FF3F` | Faint grid background; mono callouts |
| **me.kochie.io** | `coral` warm | `#F26D5B` | Hand-drawn arrows, photographs, more whitespace |
| **blog.kochie.io** (Field Journal) | `clay` warm | `#C46A4A` light / `#DA8665` dark | Numbered figure frames; mono `// 13` article-number kickers; italic serif decks; `FIG.` / `EQ.` captions |
| **touch-typer.kochie.io** | `key` teal | `#0E7C7B` (honour existing logo) | Keyboard imagery, layered haikei waves stay |

The system reads as a family because: same ink/paper, same fonts, same grid, same iconography. The accent is the only thing each sub-brand gets to negotiate.

**Blog warm-leaning subset.** The blog (codename *Field Journal*) doesn't just swap the accent — it sits on a warm-Melbourne neutral set rather than the master cool slate. Page background is warm soot `#1A1815` (dark) / cream paper `#F4EDD9` (light); body text inverts; signal yellow is biased buttery (`#F2DC4A` dark / `#DBC23A` light) and used only for spotlights. `wire` blue is **replaced** on the blog by `clay` for body links (with a darker `#A9583E` fallback if the lighter clay misses AA at 17px). `terminal` green and `coral` are explicitly **not** used in blog chrome, though they remain master tokens for other properties. Full token table in `superpowers/specs/2026-04-30-blog-redesign-design.md` §6.

**Why the swap.** Terminal green read as IDE/coding cosplay; the blog's actual register is editorial — a warm reading surface for 10-minute essays, not a docs site. Clay carries the same energy as coral but stays distinct from `me.kochie.io` and is AA-safe on cream. Decision log in spec §20.

### Future products

When MetaFixer (or the next product) graduates to its own marketing site, give it one accent and add a row to this table. Don't reach for gradients or multiple "brand colours" per product. One. Always one.

## 3. Typography

### The stack

| Role | Family | Fallback | Where |
|---|---|---|---|
| **Display + UI (sans)** | **Geist Sans** | `ui-sans-serif, system-ui` | Headings, buttons, nav, chrome on master/me/Touch Typer |
| **Long-form body (serif)** | **Source Serif 4** | `'Iowan Old Style', 'Source Serif Pro', Georgia, serif` | Blog article body and headlines (Field Journal). Italic decks live here too. |
| **Mono (accent + code)** | **Geist Mono** | `ui-monospace, SFMono-Regular, monospace` | Code blocks, metadata, kickers, captions, lockups, small UI labels |

Geist + Geist Mono are open source, sit cleanly together, and are first-class on Vercel/Next.js — which all four sites are already on. **Inter and Lato are retired from the system.** The blog uses Source Serif 4 for its editorial register; everything else uses Geist Sans for UI and headings.

The serif is a blog-only commitment: the blog is the only property where reading comfort over a 10-minute essay outranks chrome neutrality. On master, me, and product sites, Geist Sans does both the UI and the (limited) body work.

### Type scale (rem, base 16px)

This is the master / family scale. The blog runs a parallel editorial scale on Source Serif 4 — see `superpowers/specs/2026-04-30-blog-redesign-design.md` §7.2 for `display-hero` 60px, `display-h1` 44px, `body` 17px/1.7, `deck` 19px italic, `meta` 12px mono, `ui` 14px sans.

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `display-xl` | 4.5rem | 1.05 | 600 | Hero on kochie.io / me.kochie.io |
| `display-lg` | 3rem | 1.1 | 600 | Section headers |
| `h1` | 2.25rem | 1.15 | 600 | Article H1 (non-blog) |
| `h2` | 1.625rem | 1.25 | 600 | Section H2 |
| `h3` | 1.25rem | 1.3 | 600 | Subsection |
| `body-lg` | 1.125rem | 1.65 | 400 | UI body, long-form on non-blog properties |
| `body` | 1rem | 1.55 | 400 | UI body |
| `small` | 0.875rem | 1.5 | 400 | Metadata, footer |
| `mono-sm` | 0.875rem | 1.5 | 500 | Inline code, tags, captions |

### Typographic motifs

These are the "small things that make it feel like Kochie Engineering":

- **Article-number kicker** (`// 13`). Mono, in `text-soft`, with the **number itself coloured `accent`** (clay on the blog). Sits above the H1 on every blog article. The blog's filenames already number themselves (`13-lambda-recursion`); the kicker just surfaces that.
- **Section labels** (`// RECENT`, `// ARCHIVE`, `// 2025`). Mono, with the **word after `//` in `accent`**. Used on homepage section heads and archive year groupings. *(Reassigned from the old `// section name` motif — same form, sharper semantics: numbers for articles, words for sections.)*
- **Italic decks.** One sentence under the H1, ≤25 words, in serif italic. Blog-only. The deck is a one-sentence orientation for readers who need more context before committing.
- **Figure and equation captions.** Mono `FIG. 01 · description` and `EQ. 01`, with the number in `accent`. Two separate counters per article. The blog's unified figure frame is the canonical home for this — see §13.
- **Mono for metadata.** Dates, read-time, tags, file paths, IDs — all mono.
- **Sentence-case headings.** Always. Title Case Looks Corporate.

## 4. Logo system

### Master mark

Keep the existing `KochieEngineeringLogo.svg` as the master mark. It already does the work and has equity across kochie.io and the blog. Don't redesign it without a reason.

### Lockup variants

```
Primary lockup        [mark]  Kochie Engineering
Compact (favicon)     [mark]
Wordmark only         Kochie Engineering        (Geist Sans, 600)
Mono wordmark         kochie::engineering       (Geist Mono, 500) — for footers, conference slides, signatures
Sub-property lockup   [mark]  Kochie Engineering / Blog
                       [mark]  Kochie Engineering / Touch Typer
```

The slash is the brand-architecture cue. Use it consistently in headers and footers across the family.

### Touch Typer logo

Keep the existing Touch Typer mark — it's already shipped on the App Store / Snap Store, and reskinning it now would cost more than it'd earn. In its marketing site footer, add `Touch Typer is part of Kochie Engineering →` with a link back to kochie.io. That's the integration.

### Clearspace and minimum size

- Clearspace = the height of the "K" in the wordmark, on all sides.
- Minimum size: 24px tall for digital, 12mm for print.
- Never put the mark on a busy photo without a solid plate behind it.

## 5. Layout, grid, spacing

- **Baseline grid:** 8px. Everything snaps.
- **Spacing scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`. No in-between values.
- **Content widths:**
  - UI / landing: `max-width: 1200px` (master and product sites).
  - Hero / wide visuals: full-bleed allowed, contained content still respects 1200px.
- **Blog tier system.** Field Journal articles use three width tiers, opted into by the `<Figure>` frame's `tier` prop:
  - `prose` — 640px. Paragraphs, lists, blockquotes, inline code, default text. Narrower than the master `68ch` because Source Serif 4 reads better at this measure.
  - `wide` — 880px. Code blocks, KaTeX block equations, GitHub project cards, side-by-side images.
  - `bleed` — 1080px. Hero figures, full-width interactive canvases, large diagrams.
- **Section rhythm:** Vertical space between major sections = 96px desktop, 64px tablet, 48px mobile. Consistency here is what separates "engineered" from "thrown together".

## 6. Accessibility & contrast

- **Body text:** must hit WCAG AA on its background. `ink` on `paper` and `paper` on `ink` both pass comfortably; the blog's warm soot / cream paper pairings do too.
- **Signal yellow** does *not* pass AA on `paper` for body text — only use it for: (a) large display elements, (b) backgrounds with `ink` text on top, (c) iconographic accents. Never for body copy on white. (The blog's buttery `signal` is governed by the same rule and is reserved for spotlights.)
- **Link colours.**
  - On master / me / Touch Typer: `wire` blue (`#1F4FFF`) is the AA-safe link colour on `paper`.
  - On the blog: `clay` `#C46A4A` for body links on cream; pre-test contrast and fall back to **`#A9583E`** at 17px if borderline. `wire` is **not** used in blog chrome.
- **Focus states.** 2px outline at 2px offset on every interactive element. Colour: `signal` on dark, `wire` on light for non-blog properties; `accent` (clay) for the blog in both modes. Never remove focus rings.
- **Reduced motion.** `prefers-reduced-motion: reduce` disables all transitions and scroll-driven animation across the family.

## 7. Iconography

- **Library:** [Lucide](https://lucide.dev) (open source, Geist-aligned aesthetic) or [Phosphor](https://phosphoricons.com).
- **Stroke:** 1.5px, rounded caps and joins.
- **Sizing:** 16, 20, 24px. Keep one size within a single component.
- **Don't mix icon libraries.** Pick Lucide and stay.

## 8. Imagery

- **Photography:** when used (me.kochie.io, occasional blog hero figures), prefer natural light, slight grain, real environments. The City2Surf photo on me.kochie.io is exactly the right register — keep that energy. Avoid stock-tech photography (server racks, abstract data viz, hooded coders). On the blog, the article opening defaults to *no* hero figure — the first paragraph is the hook; an image only appears when it earns its place.
- **Illustration:** use sparingly, and keep it line-based / monochrome with a single accent fill in the relevant sub-brand colour.
- **Diagrams:** treat them as primary content. The blog earns its credibility partly on whether the diagrams are good. Use the property's `accent` for highlight strokes (`signal`/`wire` on master, `accent` clay on the blog); warm or cool `steel` greys for everything else.
- **No emoji as decoration.** Emoji is fine in casual prose but not as section markers or button content.

## 9. Code blocks

Code blocks are some of the most-viewed surfaces on the entire brand (the blog is a code-heavy site). Treat them like a first-class design element.

- **Theme.** A custom Kochie Engineering syntax theme, applied uniformly across the family. The blog's warm-leaning version is the canonical palette:
  - Background: `bg-deep` (`#14110E` dark / `#ECE2C6` light) — slightly off-page for separation inside articles.
  - Comments: italic `text-soft` (`#8C8576` dark / `#847A6B` light).
  - Strings: `signal` (`#F2DC4A` dark / `#DBC23A` light).
  - Keywords: `accent` clay (`#DA8665` dark / `#C46A4A` light).
  - Identifiers: `text-mute` (`#C9C0B0` dark / `#4D4538` light).
  - Functions: `accent` darkened (`#E89D7E` dark / `#A9583E` light).
  - Numbers / constants: `signal` (same as strings).
- **Non-blog properties** can use the same role assignments mapped onto the master palette (cool ink/paper) until each property's pass lands. Do not mix terminal green into code blocks anywhere — it's retired from this role.
- **Always show language label** in mono, top-right of the block, in `text-soft`.
- **Filename header**, when relevant, in mono, above the block, in `signal`.

## 10. Motion

- **Default duration:** 150ms for small surfaces (hover, focus, links), 250ms for larger ones (theme switch, drawer, modal).
- **Default easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo-ish — feels decisive).
- **Where motion belongs:** focus states, hover/press feedback (cards: `translateY(-2px)`), drawer/modal open, theme cross-fade, the blog's hairline scroll-progress bar (`accent` → `signal` gradient, fills with scroll), TOC active-state slide, anchor `§` reveal on heading hover.
- **Where it doesn't:** hero text moving on scroll, animated gradients, type that flies in, diagrams animating on scroll-into-view (only animate on user interaction), code blocks animating ever, page transitions. Engineering brands don't need to dance.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables all of the above. Required.

## 11. Implementation hand-off

For when this becomes Tailwind config:

```ts
// tailwind.config.ts (excerpt)
export default {
  theme: {
    extend: {
      colors: {
        // master cool tokens (kochie.io / me / Touch Typer)
        ink:    '#0B0F14',
        paper:  '#F7F6F1',
        signal: '#E8FF3F',
        wire:   '#1F4FFF',
        steel: {
          100: '#EDEEF0',
          300: '#C7CDD4',
          700: '#2A3340',
        },

        // sub-brand accents
        coral: '#F26D5B', // me.kochie.io
        clay:  '#C46A4A', // blog.kochie.io (Field Journal) — light-mode value; dark uses #DA8665
        key:   '#0E7C7B', // touch-typer.kochie.io
        // terminal: kept as a master token for future use; retired from blog chrome.

        // blog warm subset (Field Journal). Wire to CSS custom properties via @theme.
        soot:  '#1A1815', // blog dark bg
        cream: '#F4EDD9', // blog light bg
        'steel-warm': {
          300: '#C9C0B0',
          500: '#8C8576',
          700: '#58504A',
        },
      },
      fontFamily: {
        sans:  ['Geist', 'ui-sans-serif', 'system-ui'],
        mono:  ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        serif: ['"Source Serif 4"', '"Iowan Old Style"', '"Source Serif Pro"', 'Georgia', 'serif'], // blog body + headlines
      },
      maxWidth: {
        // master / non-blog
        ui:    '1200px',
        // blog tier system (used by <Figure tier="...">)
        prose: '640px',
        wide:  '880px',
        bleed: '1080px',
      },
    },
  },
}
```

## 12. What a page looks like, in three rules

1. **Warm soot or cream on the blog, ink on paper everywhere else; mono for the metadata; the property's one accent for the one thing you actually want clicked.**
2. **Sentence-case heading, generous line-height. 640px serif prose on the blog; 68ch sans elsewhere.**
3. **The figure frame does the heavy lifting on the blog (any embed, same frame); photo does it on me.kochie.io; nothing else asks for attention.**

That's the visual identity. Everything else is taste.

## 13. The unified figure frame (blog)

The single most important component on the blog, and the visual move that ties the editorial register together. Every embed type — image, code, video, KaTeX equation, tweet, LinkedIn post, Spotify clip, GitHub project card, pull-quote, interactive canvas — renders inside the same `<Figure>` frame, auto-numbered per article, with a mono caption.

```jsx
<Figure tier="prose | wide | bleed" caption="..." source="..." kind="image | code | video | tweet | linkedin | spotify | github | equation | canvas | quote">
  {children}
</Figure>
```

- **Frame chrome.** 1px border in `rule`, 4px radius, no shadows. The frame is silent so the embed can speak.
- **Captions.** Mono `FIG. 01 · description` below; the number is `accent`. Optional smaller mono `source` line underneath.
- **Counters.** One per article for figures, a separate one for equations (`EQ. 01`).
- **Why it matters.** Mixing a tweet, a code block, and a math equation in one essay normally produces a visual zoo. The frame makes them siblings. It is the brand's editorial signature on the blog.

Per-embed styling and the wider component inventory live in the spec — `superpowers/specs/2026-04-30-blog-redesign-design.md` §11–12.

## 14. Projects (blog)

A *project* is a sequence of related articles that tell a longer story (e.g. *The Foundry*) — short chapters that compound into a sustained body of work. Visually, a project article on the blog gets three additions to the standard article shell, all using `accent` (clay):

- **Project segment in the kicker.** The mono kicker grows from `// 13 · TAGS` to `// 14 · FOUNDRY · CH.04 · TAGS`.
- **Clay-bordered project banner** sitting between the meta line and the body. Links to the project hub.
- **Chapter pager** at the article foot, replacing the similar-essays rail. On chapter 1 / last chapter, the unavailable side becomes a `VIEW PROJECT →` card.

There are also two new routes — `/projects` (card grid of all projects) and `/projects/[slug]` (two-column hub: hero / title / deck / meta on the left, numbered chapter timeline on the right). Card status pills (`ongoing` / `completed` / `paused`) reuse the warm-neutral palette with `accent` for the active state. Topbar grows a `Projects` link between `Archive` and `Tags`.

Membership is frontmatter-driven; chapter ordering is manifest- or `publishedDate`-driven; full data model and validation in `superpowers/specs/2026-05-01-projects-design.md`.

---

*Companion documents: `01-brand-foundation.md`, `03-per-site-positioning.md`. Source-of-truth specs: `superpowers/specs/2026-04-30-blog-redesign-design.md` (Field Journal), `superpowers/specs/2026-05-01-projects-design.md` (Projects).*
