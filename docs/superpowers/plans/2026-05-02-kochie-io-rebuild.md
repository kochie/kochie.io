# kochie.io Rebuild — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strip-and-rebuild `kochie.io` per spec `docs/superpowers/specs/2026-05-02-kochie-io-rebuild-design.md` — a Melbourne-register consulting-studio site with two signature spectacles (Sky Chart + Live Studio).

**Architecture:** Next.js 15 App Router + Tailwind v4 (`@theme` tokens) + MDX content + dual-mode (light default, dusk-bluestone dark) + SVG-only spectacles. Single feature branch, single PR. Six phases, ~50 tasks.

**Tech Stack:** Next 15, React 18, TypeScript, Tailwind v4, `@next/mdx`, `next-themes` (already installed), `swr` (already installed), `lucide-react`, `gray-matter` (to add), Jest + jsdom (already installed), `@testing-library/react` (to add). Self-hosted Geist Sans / Geist Mono via `next/font`.

**Branch:** `feat/rebuild-2026`. Single PR to `master` after Phase 6.

---

## Phase 1 — Foundation

The foundation phase changes infrastructure with no visible result. The smoke test at the end is just "the dev server starts and the page is white-on-black blank." Tokens and fonts wire through; visual changes land in Phase 2.

### Task 1: Create the feature branch

**Files:** none

- [ ] **Step 1: Create and switch to the feature branch**

```bash
git checkout -b feat/rebuild-2026
```

- [ ] **Step 2: Verify branch**

```bash
git branch --show-current
```

Expected: `feat/rebuild-2026`

### Task 2: Remove obsolete dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Remove obsolete packages**

```bash
pnpm remove @fortawesome/fontawesome-svg-core @fortawesome/free-brands-svg-icons @fortawesome/free-solid-svg-icons @fortawesome/pro-duotone-svg-icons @fortawesome/react-fontawesome @tsparticles/react @tsparticles/slim tsparticles @vitejs/plugin-react-swc vite lovable-tagger react-router-dom babel-preset-env babel-preset-react
```

- [ ] **Step 2: Run install and confirm clean tree**

```bash
pnpm install
```

Expected: no errors, lockfile updated.

- [ ] **Step 3: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "remove fontawesome, tsparticles, vite leftovers, react-router-dom"
```

### Task 3: Add new dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Add `gray-matter` and `@testing-library/react`**

```bash
pnpm add gray-matter
pnpm add -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 2: Verify install**

```bash
pnpm install
```

Expected: clean install.

- [ ] **Step 3: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "add gray-matter, testing-library"
```

### Task 4: Migrate Tailwind config to v4 `@theme`

**Files:**
- Create: `src/app/globals.css` (overwrite existing)
- Delete: `tailwind.config.mjs` (Tailwind v4 reads from CSS, not JS config)

- [ ] **Step 1: Replace `src/app/globals.css` with the token system**

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  /* light tokens (default) */
  --color-bg: #F4EDD9;
  --color-bg-deep: #ECE2C6;
  --color-bg-soft: #FAF6E8;
  --color-text: #1F2933;
  --color-text-mute: #3D4754;
  --color-text-soft: #6B7480;
  --color-signal: #DBC23A;
  --color-signal-deep: #B89D24;
  --color-patina: #3D6B5C;
  --color-patina-soft: #C9DAD2;
  --color-rule: rgba(31, 41, 51, 0.14);
  --color-rule-strong: rgba(31, 41, 51, 0.30);

  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SFMono-Regular", monospace;

  --container-ui: 1200px;
  --container-wide: 880px;
  --container-prose: 640px;
}

/* dark theme overrides via [data-theme="dark"] on <html> */
:root[data-theme="dark"] {
  --color-bg: #2A3340;
  --color-bg-deep: #1F2933;
  --color-bg-soft: #363F4D;
  --color-text: #F4EDD9;
  --color-text-mute: #C9CFD7;
  --color-text-soft: #8A93A0;
  --color-signal: #F2DC4A;
  --color-signal-deep: #DBC23A;
  --color-patina: #88A89A;
  --color-patina-soft: #5C7A6E;
  --color-rule: rgba(244, 237, 217, 0.10);
  --color-rule-strong: rgba(244, 237, 217, 0.22);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    /* respect OS dark mode when no explicit user choice */
    --color-bg: #2A3340;
    --color-bg-deep: #1F2933;
    --color-bg-soft: #363F4D;
    --color-text: #F4EDD9;
    --color-text-mute: #C9CFD7;
    --color-text-soft: #8A93A0;
    --color-signal: #F2DC4A;
    --color-signal-deep: #DBC23A;
    --color-patina: #88A89A;
    --color-patina-soft: #5C7A6E;
    --color-rule: rgba(244, 237, 217, 0.10);
    --color-rule-strong: rgba(244, 237, 217, 0.22);
  }
}

html, body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: Delete `tailwind.config.mjs`**

```bash
rm tailwind.config.mjs
```

- [ ] **Step 3: Verify build**

```bash
pnpm build
```

Expected: build succeeds (may have unrelated errors from old components — fine for now).

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css tailwind.config.mjs
git commit -m "tailwind v4 @theme with light + dark tokens"
```

### Task 5: Add Geist Sans + Geist Mono via `next/font`

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Install Geist**

```bash
pnpm add geist
```

- [ ] **Step 2: Replace the font imports in layout.tsx**

Add to the top of `src/app/layout.tsx`:

```tsx
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
```

Update the `<body>` element to add the font variables:

```tsx
<body className={`${GeistSans.variable} ${GeistMono.variable}`}>
```

- [ ] **Step 3: Verify dev**

```bash
pnpm dev
```

Open `http://localhost:3000`. Expected: page renders, Geist visible in computed styles. Stop the server with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add package.json pnpm-lock.yaml src/app/layout.tsx
git commit -m "self-hosted geist sans + mono via next/font"
```

### Task 6: Set up `ThemeProvider` with no-flash inline script

**Files:**
- Create: `src/components/layout/ThemeProvider.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create the ThemeProvider**

```tsx
// src/components/layout/ThemeProvider.tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
```

- [ ] **Step 2: Wire into layout.tsx**

Wrap the existing children in `<ThemeProvider>`. Add `suppressHydrationWarning` to `<html>` (next-themes requirement):

```tsx
<html lang="en" suppressHydrationWarning>
  <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
    <ThemeProvider>
      {/* existing children */}
    </ThemeProvider>
  </body>
</html>
```

- [ ] **Step 3: Verify no theme flash**

```bash
pnpm dev
```

Hard-refresh the page in dark-mode-system. Expected: no flash of light. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/ThemeProvider.tsx src/app/layout.tsx
git commit -m "next-themes provider with no-flash setup"
```

### Task 7: Delete obsolete components and assets

**Files:**
- Delete: `src/components/HeroSection.tsx`, `src/components/ProjectsSection.tsx`, `src/components/ServicesSection.tsx`, `src/components/GlobalSection.tsx`, `src/components/BlogSection.tsx`, `src/components/ContactSection.tsx`, `src/components/Footer.tsx`, `src/components/Navbar.tsx`, `src/components/StarsBackground.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Delete the obsolete section components**

```bash
rm src/components/HeroSection.tsx \
   src/components/ProjectsSection.tsx \
   src/components/ServicesSection.tsx \
   src/components/GlobalSection.tsx \
   src/components/BlogSection.tsx \
   src/components/ContactSection.tsx \
   src/components/Footer.tsx \
   src/components/Navbar.tsx \
   src/components/StarsBackground.tsx
```

- [ ] **Step 2: Replace `src/app/page.tsx` with a minimal placeholder**

```tsx
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="font-mono text-sm text-[--color-text-soft]">
        kochie.io / studio · rebuild in progress
      </p>
    </main>
  );
}
```

- [ ] **Step 3: Verify dev compiles**

```bash
pnpm dev
```

Expected: blank-ish page with the placeholder text. No build errors. Stop the server.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "delete obsolete section components and the space-themed home"
```

### Task 8: Phase 1 smoke test

**Files:** none

- [ ] **Step 1: Run the build**

```bash
pnpm build
```

Expected: build succeeds. No lingering imports of deleted components or `space-*` tokens.

- [ ] **Step 2: Run typecheck**

```bash
npx tsc --noEmit
```

Expected: no type errors.

---

## Phase 2 — Layout shells

Build chrome (topbar, footer, primitives). Each component is small. Visual smoke test in dev: open `localhost:3000` and check the chrome looks right.

### Task 9: `Filigree` SVG component

**Files:**
- Create: `src/components/chrome/Filigree.tsx`

- [ ] **Step 1: Create the Filigree component**

```tsx
// src/components/chrome/Filigree.tsx
type Props = { width?: number; className?: string };

export function Filigree({ width = 240, className = "" }: Props) {
  return (
    <svg
      width={width}
      height={(width / 240) * 14}
      viewBox="0 0 240 14"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M0 7 L70 7" />
        <path d="M170 7 L240 7" />
        <circle cx="84" cy="7" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="156" cy="7" r="1.4" fill="currentColor" stroke="none" />
        <path d="M92 7 Q100 1, 110 7 T128 7 T148 7" />
        <path d="M120 2 L120 12" />
      </g>
    </svg>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/chrome/Filigree.tsx
git commit -m "filigree svg component"
```

### Task 10: `ThemeToggle` component

**Files:**
- Create: `src/components/layout/ThemeToggle.tsx`

- [ ] **Step 1: Create the toggle**

```tsx
// src/components/layout/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const next = isDark ? "light" : "dark";
  const label = mounted ? (isDark ? "DARK" : "LIGHT") : "···";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="font-mono text-xs uppercase tracking-wider px-2 py-0.5 border border-[--color-rule] rounded-full inline-flex items-center gap-1.5 text-[--color-text-soft] hover:text-[--color-text]"
      aria-label={`Switch to ${next} mode`}
    >
      <span
        className="w-2 h-2 rounded-full bg-[--color-signal]"
        style={{ boxShadow: "0 0 6px var(--color-signal)" }}
        aria-hidden="true"
      />
      {label}
    </button>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/ThemeToggle.tsx
git commit -m "theme toggle pill"
```

### Task 11: `Topbar` component

**Files:**
- Create: `src/components/layout/Topbar.tsx`

- [ ] **Step 1: Create the Topbar**

```tsx
// src/components/layout/Topbar.tsx
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Topbar() {
  return (
    <header className="bg-[--color-bg-deep] text-[--color-text]">
      <div className="max-w-[--container-ui] mx-auto px-8 py-4 flex justify-between items-baseline text-sm">
        <Link href="/" className="font-medium">
          Kochie Engineering<span className="text-[--color-signal]"> /</span> Studio
        </Link>
        <nav className="flex gap-6 items-baseline text-[--color-text-soft]">
          <Link href="/work" className="hover:text-[--color-text]">Work</Link>
          <Link href="/products" className="hover:text-[--color-text]">Products</Link>
          <Link href="/about" className="hover:text-[--color-text]">About</Link>
          <ThemeToggle />
          <a
            href="https://cal.com/kochie"
            className="bg-[--color-signal] text-[--color-bg-deep] px-3 py-1 rounded-sm font-semibold"
          >
            Book a call →
          </a>
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Topbar.tsx
git commit -m "topbar with brand lockup, nav, theme toggle, book-a-call CTA"
```

### Task 12: `PolychromeBand` component

**Files:**
- Create: `src/components/layout/PolychromeBand.tsx`

- [ ] **Step 1: Create the band**

```tsx
// src/components/layout/PolychromeBand.tsx
export function PolychromeBand() {
  return (
    <div className="h-2 flex" aria-hidden="true">
      <span className="bg-[--color-signal]" style={{ flex: "0 0 44%" }} />
      <span className="bg-[--color-bg]" style={{ flex: "0 0 1.5%" }} />
      <span className="bg-[--color-patina]" style={{ flex: "0 0 22%" }} />
      <span className="bg-[--color-bg]" style={{ flex: "0 0 1.5%" }} />
      <span className="bg-[--color-text]" style={{ flex: 1 }} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/PolychromeBand.tsx
git commit -m "polychrome banding rule between topbar and hero"
```

### Task 13: `Footer` component

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create the footer**

```tsx
// src/components/layout/Footer.tsx
import { Filigree } from "../chrome/Filigree";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[--color-bg-deep] text-[--color-text-soft]">
      <div className="max-w-[--container-ui] mx-auto px-8 py-9 grid grid-cols-[1fr_auto] gap-6 items-end text-sm">
        <div>
          <div className="text-[--color-text] font-medium">
            Kochie Engineering<span className="text-[--color-signal]"> /</span> Studio
          </div>
          <div className="text-xs mt-1.5 text-[--color-text-soft]/70">
            Built in Melbourne · © {new Date().getFullYear()} Robert Koch · the studio side of the family
          </div>
          <div className="mt-3.5 text-[--color-signal] opacity-70">
            <Filigree width={240} />
          </div>
        </div>
        <nav className="flex gap-5">
          <Link href="/products" className="hover:text-[--color-signal]">Products</Link>
          <a href="https://blog.kochie.io" className="hover:text-[--color-signal]">Writing ↗</a>
          <a href="https://me.kochie.io#talks" className="hover:text-[--color-signal]">Talks ↗</a>
          <Link href="/about" className="hover:text-[--color-signal]">About</Link>
          <a href="/feed.xml" className="hover:text-[--color-signal]">RSS</a>
          <a href="https://github.com/kochie" className="hover:text-[--color-signal]">GitHub ↗</a>
        </nav>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "footer with filigree mark and slash lockup"
```

### Task 14: `AvailabilityPill` component

**Files:**
- Create: `src/components/chrome/AvailabilityPill.tsx`

- [ ] **Step 1: Create the pill**

```tsx
// src/components/chrome/AvailabilityPill.tsx
type Props = { slotsOpen: number; quarter: string };

export function AvailabilityPill({ slotsOpen, quarter }: Props) {
  return (
    <span className="inline-flex items-baseline gap-3 text-xs text-[--color-text-mute] mb-6 px-3 py-1.5 border border-[--color-rule-strong] rounded-full bg-[--color-bg-soft]">
      <span
        className="w-2 h-2 rounded-full bg-[--color-patina]"
        style={{ boxShadow: "0 0 8px color-mix(in oklab, var(--color-patina) 40%, transparent)" }}
        aria-hidden="true"
      />
      <strong className="text-[--color-text] font-semibold">Available</strong>
      <span aria-hidden="true">·</span>
      <span>{slotsOpen} engagement {slotsOpen === 1 ? "slot" : "slots"} open · {quarter}</span>
    </span>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/chrome/AvailabilityPill.tsx
git commit -m "availability pill with patina dot"
```

### Task 15: `SectionHead` component

**Files:**
- Create: `src/components/chrome/SectionHead.tsx`

- [ ] **Step 1: Create**

```tsx
// src/components/chrome/SectionHead.tsx
import Link from "next/link";

type Props = {
  title: string;
  sub?: string;
  more?: { href: string; label: string; external?: boolean };
};

export function SectionHead({ title, sub, more }: Props) {
  return (
    <div className="flex items-baseline justify-between mb-7">
      <div className="flex items-baseline gap-4">
        <h2 className="text-[2rem] font-semibold tracking-tight leading-tight">{title}</h2>
        {sub && <span className="text-xs text-[--color-text-soft]">{sub}</span>}
      </div>
      {more && (
        more.external ? (
          <a href={more.href} className="text-sm text-[--color-text-mute] border-b border-current hover:text-[--color-patina]">
            {more.label}
          </a>
        ) : (
          <Link href={more.href} className="text-sm text-[--color-text-mute] border-b border-current hover:text-[--color-patina]">
            {more.label}
          </Link>
        )
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/chrome/SectionHead.tsx
git commit -m "section head with optional sub and more link"
```

### Task 16: `TagPill` and `Ridgeline`

**Files:**
- Create: `src/components/cards/TagPill.tsx`
- Create: `src/components/chrome/Ridgeline.tsx`

- [ ] **Step 1: TagPill**

```tsx
// src/components/cards/TagPill.tsx
export function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] px-2 py-0.5 rounded-sm border border-[--color-rule] text-[--color-text-mute] bg-[--color-bg]">
      {children}
    </span>
  );
}
```

- [ ] **Step 2: Ridgeline**

```tsx
// src/components/chrome/Ridgeline.tsx
export function Ridgeline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 130"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 130 L0 100 L60 100 L60 88 L120 88 L120 96 L180 96 L180 70 L240 70 L240 80 L260 80 L260 60 L300 60 L300 88 L360 88 L360 74 L420 74 L420 40 L460 40 L460 60 L500 60 L500 28 L520 28 L520 60 L560 60 L560 46 L620 46 L620 70 L680 70 L680 32 L720 32 L720 60 L760 60 L760 80 L820 80 L820 66 L880 66 L880 90 L940 90 L940 74 L1000 74 L1000 96 L1060 96 L1060 80 L1120 80 L1120 100 L1200 100 L1200 130 Z"
      />
    </svg>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/cards/TagPill.tsx src/components/chrome/Ridgeline.tsx
git commit -m "tag pill and ridgeline svg"
```

### Task 17: New `app/layout.tsx` with chrome

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace layout.tsx with the new shell**

```tsx
// src/app/layout.tsx
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";
import { PolychromeBand } from "@/components/layout/PolychromeBand";
import Fathom from "@/components/Fathom";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kochie Engineering / Studio",
  description: "A studio of one. Melbourne. Rob Koch builds small, sharp software and writes about how it gets made.",
  metadataBase: new URL("https://kochie.io"),
  alternates: { canonical: "https://kochie.io" },
  openGraph: {
    title: "Kochie Engineering / Studio",
    description: "A studio of one. Melbourne.",
    url: "https://kochie.io",
    siteName: "Kochie Engineering",
    locale: "en_AU",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@kochie" },
  authors: [{ name: "Robert Koch", url: "https://me.kochie.io" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider>
          <Fathom />
          <Topbar />
          <PolychromeBand />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Smoke test**

```bash
pnpm dev
```

Expected: topbar + polychrome band visible at top, footer at bottom, blank middle. Theme toggle works (clicking swaps light↔dark, page colours flip). No theme flash.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "wire chrome into root layout"
```

### Task 18: Hero component (without Sky Chart slot wired yet)

**Files:**
- Create: `src/components/home/Hero.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create the Hero**

```tsx
// src/components/home/Hero.tsx
import { AvailabilityPill } from "@/components/chrome/AvailabilityPill";
import { Ridgeline } from "@/components/chrome/Ridgeline";
import type { ReactNode } from "react";

type Props = {
  slotsOpen: number;
  quarter: string;
  /** Right column slot — Sky Chart goes here once Phase 4 lands. */
  aside?: ReactNode;
};

export function Hero({ slotsOpen, quarter, aside }: Props) {
  return (
    <section className="relative">
      <div className="max-w-[--container-ui] mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center relative z-10">
        <div>
          <AvailabilityPill slotsOpen={slotsOpen} quarter={quarter} />
          <h1 className="text-[4.5rem] leading-[0.95] font-semibold -tracking-[0.025em] max-w-[12ch]">
            A studio of one.
            <span className="block text-[2.625rem] leading-[1] font-normal italic text-[--color-patina] mt-2">
              Melbourne.
            </span>
          </h1>
          <p className="text-[1.1875rem] leading-relaxed text-[--color-text-mute] max-w-[50ch] mt-7 mb-8">
            Rob Koch builds small, sharp software and writes about how it gets made. Available for a small number of engineering engagements per year — AI security, AWS internals, and systems work.
          </p>
          <div className="flex gap-3">
            <a href="#work" className="text-sm font-semibold px-5 py-3 rounded-sm bg-[--color-signal] text-[--color-bg-deep] border border-[--color-signal] hover:bg-[--color-patina] hover:border-[--color-patina] hover:text-[--color-text] transition-colors">
              See selected work →
            </a>
            <a href="https://cal.com/kochie" className="text-sm font-semibold px-5 py-3 rounded-sm border border-[--color-text] text-[--color-text] hover:bg-[--color-text] hover:text-[--color-bg-deep] transition-colors">
              Book a call
            </a>
          </div>
        </div>
        <div>{aside}</div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[130px] pointer-events-none text-[--color-patina] opacity-85">
        <Ridgeline className="absolute bottom-0 w-full h-full" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-[--color-bg-deep]" />
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/app/page.tsx`**

```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";

export default function Home() {
  return (
    <main>
      <Hero slotsOpen={2} quarter="Q3 2026" />
    </main>
  );
}
```

- [ ] **Step 3: Smoke test**

```bash
pnpm dev
```

Expected: hero visible with availability pill, two-tier headline, deck, CTAs, ridgeline at the bottom of the hero. Toggle theme: hero re-renders correctly in dark.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/Hero.tsx src/app/page.tsx
git commit -m "hero on the home page"
```

---

## Phase 3 — Content + cards

Build the MDX content layer, the card components, the section rows, and the inner routes (`/work`, `/products`, `/about`).

### Task 19: TypeScript types for content

**Files:**
- Create: `src/lib/content/types.ts`

- [ ] **Step 1: Create the types**

```ts
// src/lib/content/types.ts
export type EngagementShape = "sprint" | "audit" | "embedded";
export type Status = "completed" | "active" | "reserved";
export type ProductStatus = "active" | "maintenance" | "archived";
export type Constellation = "α" | "β" | "γ" | "δ" | "ε" | "ζ" | "η" | "θ";

export type WorkItem = {
  slug: string;
  title: string;
  client: string | null;
  year: number;
  duration: string;
  shape: EngagementShape;
  role: string;
  scope: string[];
  outcomes: string[];
  deck: string;
  hero?: string;
  publishedDate: string;
  featured: boolean;
  status: Status;
  constellation: Constellation;
  body: string;
};

export type Product = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  platforms: string[];
  oss: boolean;
  repoUrl?: string;
  siteUrl: string;
  deck: string;
  hero?: string;
  constellation: Constellation;
  status: ProductStatus;
  body: string;
};
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/content/types.ts
git commit -m "content types for work and products"
```

### Task 20: `loadMDX` helper with TDD

**Files:**
- Create: `src/lib/content/load.ts`
- Create: `src/lib/content/__tests__/load.test.ts`
- Create: `content/work/.gitkeep`
- Create: `content/products/.gitkeep`

- [ ] **Step 1: Create empty content directories**

```bash
mkdir -p content/work content/products
touch content/work/.gitkeep content/products/.gitkeep
```

- [ ] **Step 2: Write the failing test**

```ts
// src/lib/content/__tests__/load.test.ts
import { describe, it, expect } from "@jest/globals";
import { loadMDX } from "../load";
import path from "node:path";

const fixtureDir = path.resolve(__dirname, "fixtures");

describe("loadMDX", () => {
  it("returns an empty array when the directory is empty", () => {
    const items = loadMDX<{ title: string }>(path.resolve(__dirname, "fixtures-empty"));
    expect(items).toEqual([]);
  });

  it("parses frontmatter and body from each .mdx file", () => {
    const items = loadMDX<{ title: string; year: number }>(fixtureDir);
    expect(items).toHaveLength(2);
    const first = items.find((i) => i.slug === "first");
    expect(first?.title).toBe("First");
    expect(first?.year).toBe(2026);
    expect(first?.body.trim()).toBe("Body of first.");
  });
});
```

- [ ] **Step 3: Create test fixtures**

```bash
mkdir -p src/lib/content/__tests__/fixtures src/lib/content/__tests__/fixtures-empty
```

```mdx
<!-- src/lib/content/__tests__/fixtures/first.mdx -->
---
title: First
year: 2026
---
Body of first.
```

```mdx
<!-- src/lib/content/__tests__/fixtures/second.mdx -->
---
title: Second
year: 2025
---
Body of second.
```

- [ ] **Step 4: Run the test**

```bash
pnpm test src/lib/content/__tests__/load.test.ts
```

Expected: FAIL (loadMDX not defined).

- [ ] **Step 5: Implement `loadMDX`**

```ts
// src/lib/content/load.ts
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Loaded<T> = T & { slug: string; body: string };

export function loadMDX<T extends Record<string, unknown>>(dir: string): Loaded<T>[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => path.join(dir, f));

  return entries.map((file) => {
    const raw = fs.readFileSync(file, "utf-8");
    const parsed = matter(raw);
    const slug = (parsed.data.slug as string | undefined) ?? path.basename(file, ".mdx");
    return {
      ...(parsed.data as T),
      slug,
      body: parsed.content,
    };
  });
}
```

- [ ] **Step 6: Run test**

```bash
pnpm test src/lib/content/__tests__/load.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/lib/content/ content/
git commit -m "loadMDX helper with gray-matter"
```

### Task 21: Content fetchers (`work`, `products`)

**Files:**
- Create: `src/lib/content/work.ts`
- Create: `src/lib/content/products.ts`

- [ ] **Step 1: Work fetcher**

```ts
// src/lib/content/work.ts
import path from "node:path";
import { loadMDX } from "./load";
import type { WorkItem } from "./types";

const WORK_DIR = path.join(process.cwd(), "content/work");

export function getAllWork(): WorkItem[] {
  return loadMDX<Omit<WorkItem, "slug" | "body">>(WORK_DIR)
    .sort((a, b) => {
      // featured first, then by publishedDate desc
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
    });
}

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return getAllWork().find((w) => w.slug === slug);
}
```

- [ ] **Step 2: Products fetcher**

```ts
// src/lib/content/products.ts
import path from "node:path";
import { loadMDX } from "./load";
import type { Product } from "./types";

const PRODUCTS_DIR = path.join(process.cwd(), "content/products");

const STATUS_RANK: Record<Product["status"], number> = { active: 0, maintenance: 1, archived: 2 };

export function getAllProducts(): Product[] {
  return loadMDX<Omit<Product, "slug" | "body">>(PRODUCTS_DIR)
    .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.title.localeCompare(b.title));
}

export function getProductBySlug(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}
```

- [ ] **Step 3: Commit**

```bash
git add src/lib/content/work.ts src/lib/content/products.ts
git commit -m "work + products content fetchers"
```

### Task 22: Seed Touch Typer + MetaFixer MDX

**Files:**
- Create: `content/products/touch-typer.mdx`
- Create: `content/products/metafixer.mdx`

- [ ] **Step 1: Touch Typer**

```mdx
---
title: Touch Typer
tagline: "Practice typing. See it stick."
year: "2024–"
platforms: [linux, macos, windows]
oss: true
repoUrl: https://github.com/kochie/touch-typer
siteUrl: https://touch-typer.kochie.io
deck: "A typing tutor that respects your time. Free, open source, made in Melbourne."
constellation: "β"
status: active
---

Touch Typer started as a frustration with the existing typing tutors — most are either dressed-up keystroke games or paid web apps with telemetry as the product. Touch Typer is the simple version: cross-platform, free, the source is on GitHub, and it tracks the few metrics that actually let you measure improvement.

Built in TypeScript with Electron for desktop and a thin web build. Layout-agnostic — Dvorak, Colemak, QWERTY all supported.
```

- [ ] **Step 2: MetaFixer**

```mdx
---
title: MetaFixer
tagline: "Recover lost EXIF metadata from your photos."
year: "2025–"
platforms: [macos]
oss: false
siteUrl: https://metafixer.kochie.io
deck: "A small Mac app that exists because I ran into the problem and couldn't find a tool that handled it well."
constellation: "γ"
status: active
---

MetaFixer rebuilds EXIF metadata from filesystem dates and OS-level photo libraries, then writes the corrected metadata back into the image files. SwiftUI for the front, a native Swift tool for the heavy lifting.
```

- [ ] **Step 3: Commit**

```bash
git add content/products/
git commit -m "seed touch typer + metafixer products"
```

### Task 23: `WorkCard` component

**Files:**
- Create: `src/components/cards/WorkCard.tsx`

- [ ] **Step 1: Create**

```tsx
// src/components/cards/WorkCard.tsx
import Link from "next/link";
import type { WorkItem } from "@/lib/content/types";
import { TagPill } from "./TagPill";

export function WorkCard({ item }: { item: WorkItem }) {
  const isUpcoming = item.status === "reserved";
  return (
    <Link
      href={`/work/${item.slug}`}
      className={`block bg-[--color-bg-soft] border border-[--color-rule] rounded-sm overflow-hidden border-t-[3px] border-t-[--color-signal] transition-transform hover:-translate-y-0.5 hover:border-[--color-text] hover:border-t-[--color-patina] ${isUpcoming ? "border-t-[--color-rule-strong]" : ""}`}
    >
      <div className="h-[168px] border-b border-[--color-rule] flex items-center justify-center text-[--color-text-soft] text-[11px] tracking-widest"
           style={{
             backgroundImage: "radial-gradient(circle at 50% 65%, color-mix(in oklab, var(--color-signal) 18%, transparent) 0%, transparent 70%), linear-gradient(135deg, var(--color-bg-deep) 0%, var(--color-bg) 100%)"
           }}>
        FIG. {item.constellation.toUpperCase()}
      </div>
      <div className={`p-5 pt-4 ${isUpcoming ? "opacity-60" : ""}`}>
        <div className="text-xs text-[--color-text-soft] tracking-wider mb-2 font-medium">
          <span className="text-[--color-text] font-semibold">{item.year}</span> · {item.duration} · {item.scope[0]}
        </div>
        <h3 className="text-lg font-semibold text-[--color-text] mb-2">{item.title}</h3>
        <p className={`text-sm text-[--color-text-mute] leading-snug mb-3.5 ${isUpcoming ? "italic" : ""}`}>{item.deck}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.scope.map((s) => <TagPill key={s}>{s}</TagPill>)}
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/cards/WorkCard.tsx
git commit -m "work card with constellation thumb fallback"
```

### Task 24: `ProductCard`, `EssayCard`, `HowCard`

**Files:**
- Create: `src/components/cards/ProductCard.tsx`
- Create: `src/components/cards/EssayCard.tsx`
- Create: `src/components/cards/HowCard.tsx`

- [ ] **Step 1: ProductCard**

```tsx
// src/components/cards/ProductCard.tsx
import Link from "next/link";
import type { Product } from "@/lib/content/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-[--color-bg-soft] border border-[--color-rule] border-t-[3px] border-t-[--color-patina] rounded-sm overflow-hidden transition-transform hover:-translate-y-0.5 hover:border-[--color-text]">
      <div className="h-[200px] border-b border-[--color-rule] flex items-center justify-center text-[--color-text-soft] text-[11px] tracking-widest"
           style={{ background: "linear-gradient(135deg, var(--color-bg-deep), var(--color-bg))" }}>
        SCREENSHOT · {product.title.toUpperCase()}
      </div>
      <div className="p-6">
        <h3 className="text-[1.375rem] font-semibold text-[--color-text] mb-1.5">{product.title}</h3>
        <div className="text-xs text-[--color-patina] font-semibold tracking-wider uppercase mb-3">
          {product.platforms.join(" · ")} · {product.year}
        </div>
        <p className="text-[15px] text-[--color-text-mute] leading-relaxed mb-3.5">{product.deck}</p>
        <div className="text-[13px] text-[--color-text] font-semibold flex gap-2 items-baseline">
          <Link href={`/products/${product.slug}`} className="hover:text-[--color-patina]">
            Studio POV <span className="text-[--color-patina]">→</span>
          </Link>
          <span aria-hidden="true">·</span>
          <a href={product.siteUrl} className="hover:text-[--color-patina]">
            Visit {product.title} ↗
          </a>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: EssayCard**

```tsx
// src/components/cards/EssayCard.tsx
type Props = {
  title: string;
  url: string;
  meta: string;
  blurb: string;
};

export function EssayCard({ title, url, meta, blurb }: Props) {
  return (
    <a
      href={url}
      className="block p-5 border border-[--color-rule] border-l-[3px] border-l-[--color-patina] rounded-sm bg-[--color-bg] hover:border-[--color-text] transition-colors"
    >
      <div className="text-xs text-[--color-patina] font-semibold tracking-wider uppercase mb-2">{meta}</div>
      <h4 className="text-[17px] font-semibold mb-1.5 text-[--color-text]">{title}</h4>
      <p className="text-[13px] text-[--color-text-mute] leading-snug">{blurb}</p>
    </a>
  );
}
```

- [ ] **Step 3: HowCard**

```tsx
// src/components/cards/HowCard.tsx
type Shape = 1 | 2 | 3;
type Props = {
  shape: Shape;
  label: string;
  title: string;
  body: string;
};

const TOP = {
  1: "border-t-[--color-signal]",
  2: "border-t-[--color-patina]",
  3: "border-t-[--color-text]",
} as const;

const LABEL = {
  1: "text-[--color-signal-deep]",
  2: "text-[--color-patina]",
  3: "text-[--color-text]",
} as const;

export function HowCard({ shape, label, title, body }: Props) {
  return (
    <div className={`p-6 border border-[--color-rule] border-t-[4px] ${TOP[shape]} rounded-sm bg-[--color-bg-soft]`}>
      <div className={`text-xs font-bold tracking-wider mb-2 ${LABEL[shape]}`}>{label}</div>
      <h4 className="text-lg font-semibold text-[--color-text] mb-2">{title}</h4>
      <p className="text-sm text-[--color-text-mute] leading-relaxed">{body}</p>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/cards/
git commit -m "product, essay, and how-i-work cards"
```

### Task 25: `SelectedWorkRow`, `ProductsRow`, `HowIWorkGrid`

**Files:**
- Create: `src/components/home/SelectedWorkRow.tsx`
- Create: `src/components/home/ProductsRow.tsx`
- Create: `src/components/home/HowIWorkGrid.tsx`

- [ ] **Step 1: SelectedWorkRow**

```tsx
// src/components/home/SelectedWorkRow.tsx
import { getAllWork } from "@/lib/content/work";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function SelectedWorkRow() {
  const items = getAllWork().slice(0, 3);
  return (
    <section id="work" className="max-w-[--container-ui] mx-auto px-8 py-20 bg-[--color-bg-deep]">
      <SectionHead title="Selected work" more={{ href: "/work", label: "All work →" }} />
      {items.length === 0 ? (
        <div className="border border-[--color-rule] rounded-sm p-9 bg-[--color-bg-soft] text-[--color-text-mute] max-w-[60ch]">
          <p className="text-base leading-relaxed">
            <strong className="text-[--color-text] font-semibold">Available for engagements.</strong>{" "}
            Case studies appear here as engagements complete. In the meantime, see <a href="/work" className="underline decoration-[--color-patina] underline-offset-2 hover:text-[--color-patina]">how I work</a> or <a href="https://cal.com/kochie" className="underline decoration-[--color-patina] underline-offset-2 hover:text-[--color-patina]">book a call</a>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => <WorkCard key={item.slug} item={item} />)}
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 2: ProductsRow**

```tsx
// src/components/home/ProductsRow.tsx
import { getAllProducts } from "@/lib/content/products";
import { ProductCard } from "@/components/cards/ProductCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function ProductsRow() {
  const products = getAllProducts().slice(0, 2);
  return (
    <section className="max-w-[--container-ui] mx-auto px-8 py-20">
      <SectionHead title="Products" more={{ href: "/products", label: "All products →" }} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: HowIWorkGrid**

```tsx
// src/components/home/HowIWorkGrid.tsx
import { HowCard } from "@/components/cards/HowCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export function HowIWorkGrid() {
  return (
    <section
      className="px-8 py-20"
      style={{ background: "linear-gradient(180deg, var(--color-patina-soft) 0%, var(--color-bg-deep) 100%)" }}
    >
      <div className="max-w-[--container-ui] mx-auto">
        <SectionHead title="How I work" />
        <p className="max-w-[60ch] text-[--color-text-mute] text-base mb-7">
          Small scope. Fast feedback. Real numbers. Three engagement shapes — pick whichever fits.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <HowCard shape={1} label="SHAPE 01 · SPRINT" title="Six-week sprint" body="Scope a problem. Ship a thing. Land with a written postmortem and what to do next." />
          <HowCard shape={2} label="SHAPE 02 · AUDIT" title="Audit + roadmap" body="Two weeks deep. A written report, real numbers, and a path forward you can hand to your team." />
          <HowCard shape={3} label="SHAPE 03 · EMBEDDED" title="Embedded fractional" body="Two days a week for a quarter. I work as part of your team — design docs, code reviews, the lot." />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/home/SelectedWorkRow.tsx src/components/home/ProductsRow.tsx src/components/home/HowIWorkGrid.tsx
git commit -m "selected work, products, and how-i-work home sections"
```

### Task 26: Blog RSS fetcher with TDD

**Files:**
- Create: `src/lib/blog-rss.ts`
- Create: `src/lib/__tests__/blog-rss.test.ts`

- [ ] **Step 1: Write the test**

```ts
// src/lib/__tests__/blog-rss.test.ts
import { describe, it, expect } from "@jest/globals";
import { parseBlogRss } from "../blog-rss";

const SAMPLE = `<?xml version="1.0"?>
<rss version="2.0"><channel>
  <title>Field Journal</title>
  <item>
    <title>Stop writing recursive Lambdas</title>
    <link>https://blog.kochie.io/articles/13-lambda-recursion</link>
    <description>I'm not sure why this still needs repeating, but please.</description>
    <category>Contrarian</category>
    <pubDate>Sun, 27 Apr 2026 10:00:00 +1000</pubDate>
  </item>
  <item>
    <title>Halo physics, properly</title>
    <link>https://blog.kochie.io/articles/12-halo</link>
    <description>How fast does a halo need to spin to generate its own gravity?</description>
    <category>Maths</category>
    <pubDate>Sat, 12 Apr 2026 10:00:00 +1000</pubDate>
  </item>
</channel></rss>`;

describe("parseBlogRss", () => {
  it("returns the most recent items with title, url, blurb, category", () => {
    const items = parseBlogRss(SAMPLE).slice(0, 3);
    expect(items[0].title).toBe("Stop writing recursive Lambdas");
    expect(items[0].url).toBe("https://blog.kochie.io/articles/13-lambda-recursion");
    expect(items[0].category).toBe("Contrarian");
    expect(items[0].blurb).toContain("repeating");
  });
});
```

- [ ] **Step 2: Run, expect fail**

```bash
pnpm test src/lib/__tests__/blog-rss.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement**

```ts
// src/lib/blog-rss.ts
export type BlogItem = {
  title: string;
  url: string;
  blurb: string;
  category: string;
  publishedAt: Date;
};

const BLOG_RSS_URL = "https://blog.kochie.io/rss.xml";

export function parseBlogRss(xml: string): BlogItem[] {
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  const pickTag = (block: string, tag: string) => {
    const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
    return m ? m[1].trim() : "";
  };

  const items: BlogItem[] = [];
  for (const match of xml.matchAll(itemRegex)) {
    const block = match[1];
    items.push({
      title: pickTag(block, "title"),
      url: pickTag(block, "link"),
      blurb: pickTag(block, "description"),
      category: pickTag(block, "category"),
      publishedAt: new Date(pickTag(block, "pubDate")),
    });
  }
  return items.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export async function fetchBlogItems(limit = 3): Promise<BlogItem[]> {
  try {
    const res = await fetch(BLOG_RSS_URL, { next: { revalidate: 900 } }); // 15 min
    if (!res.ok) return [];
    const xml = await res.text();
    return parseBlogRss(xml).slice(0, limit);
  } catch {
    return [];
  }
}
```

- [ ] **Step 4: Run test**

```bash
pnpm test src/lib/__tests__/blog-rss.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/blog-rss.ts src/lib/__tests__/blog-rss.test.ts
git commit -m "blog rss fetcher with parser test"
```

### Task 27: `WritingTeaser` component

**Files:**
- Create: `src/components/home/WritingTeaser.tsx`

- [ ] **Step 1: Create**

```tsx
// src/components/home/WritingTeaser.tsx
import { fetchBlogItems } from "@/lib/blog-rss";
import { EssayCard } from "@/components/cards/EssayCard";
import { SectionHead } from "@/components/chrome/SectionHead";

export async function WritingTeaser() {
  const items = await fetchBlogItems(3);
  if (items.length === 0) return null;
  return (
    <section className="max-w-[--container-ui] mx-auto px-8 py-20">
      <SectionHead
        title="From the blog"
        more={{ href: "https://blog.kochie.io", label: "Visit Field Journal ↗", external: true }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item) => (
          <EssayCard
            key={item.url}
            title={item.title}
            url={item.url}
            meta={`${item.category} · 5 min read`}
            blurb={item.blurb}
          />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/home/WritingTeaser.tsx
git commit -m "writing teaser pulled from blog rss"
```

### Task 28: Compose the home page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Compose all sections (Sky Chart and Live Studio still placeholders)**

```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";

export default function Home() {
  return (
    <main>
      <Hero slotsOpen={2} quarter="Q3 2026" />
      {/* Live Studio panel lands in Phase 5 */}
      <SelectedWorkRow />
      <ProductsRow />
      <HowIWorkGrid />
      <WritingTeaser />
    </main>
  );
}
```

- [ ] **Step 2: Smoke test**

```bash
pnpm dev
```

Expected: full home page minus the two spectacles. Sections flow correctly. No console errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "compose home page sections"
```

### Task 29: `/work` route — available for engagements

**Files:**
- Create: `src/app/work/page.tsx`

- [ ] **Step 1: Create**

```tsx
// src/app/work/page.tsx
import { getAllWork } from "@/lib/content/work";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHead } from "@/components/chrome/SectionHead";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";

export const metadata = { title: "Work · Kochie Engineering / Studio" };

export default function WorkIndex() {
  const items = getAllWork();
  return (
    <main>
      <section className="max-w-[--container-ui] mx-auto px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight">Available for engagements</h1>
        <p className="text-[1.1875rem] text-[--color-text-mute] max-w-[56ch] mt-4">
          A small number of engineering engagements per year — AI security, AWS internals, systems audits.
          Below is how I work; case studies appear as engagements complete.
        </p>
        <div className="mt-8">
          <a href="https://cal.com/kochie" className="text-sm font-semibold px-5 py-3 rounded-sm bg-[--color-signal] text-[--color-bg-deep] border border-[--color-signal]">
            Book a call →
          </a>
        </div>
      </section>
      <HowIWorkGrid />
      <section className="max-w-[--container-ui] mx-auto px-8 py-20">
        <SectionHead title="Case studies" sub={items.length === 0 ? "first one ships soon" : undefined} />
        {items.length === 0 ? (
          <div className="border border-[--color-rule] rounded-sm p-8 bg-[--color-bg-soft] text-[--color-text-mute] max-w-[60ch] italic">
            No completed case studies yet. Check back, or reach out to discuss what's possible.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => <WorkCard key={item.slug} item={item} />)}
          </div>
        )}
      </section>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/work/page.tsx
git commit -m "work index with available-for-engagements framing"
```

### Task 30: `/work/[slug]` route + `WorkLayout`

**Files:**
- Create: `src/app/work/[slug]/page.tsx`
- Create: `src/components/content/WorkLayout.tsx`
- Create: `src/components/content/PageKicker.tsx`

- [ ] **Step 1: PageKicker**

```tsx
// src/components/content/PageKicker.tsx
export function PageKicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-xs uppercase tracking-widest text-[--color-text-soft] mb-3">
      {children}
    </div>
  );
}
```

- [ ] **Step 2: WorkLayout**

```tsx
// src/components/content/WorkLayout.tsx
import type { WorkItem } from "@/lib/content/types";
import { PageKicker } from "./PageKicker";

export function WorkLayout({ item, children }: { item: WorkItem; children: React.ReactNode }) {
  return (
    <article className="max-w-[--container-prose] mx-auto px-8 py-20">
      <PageKicker>WORK · {item.year} · {item.duration}</PageKicker>
      <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{item.title}</h1>
      <p className="text-[1.1875rem] italic text-[--color-text-mute] mt-3 mb-5">{item.deck}</p>
      <div className="font-mono text-xs uppercase tracking-wider text-[--color-text-soft] mb-10 pb-5 border-b border-[--color-rule]">
        {item.client && <>{item.client} · </>}{item.role} · {item.scope.join(" · ")}
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {children}
      </div>
      {item.outcomes.length > 0 && (
        <section className="mt-12 pt-8 border-t border-[--color-rule]">
          <h2 className="text-base font-semibold uppercase tracking-wider text-[--color-patina] mb-3">Outcomes</h2>
          <ul className="list-disc pl-6 text-[--color-text-mute] space-y-1.5">
            {item.outcomes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
```

- [ ] **Step 3: Page route**

```tsx
// src/app/work/[slug]/page.tsx
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllWork, getWorkBySlug } from "@/lib/content/work";
import { WorkLayout } from "@/components/content/WorkLayout";

export function generateStaticParams() {
  return getAllWork().map((w) => ({ slug: w.slug }));
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) notFound();
  return (
    <main>
      <WorkLayout item={item}>
        <MDXRemote source={item.body} />
      </WorkLayout>
    </main>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/work/[slug]/ src/components/content/
git commit -m "work detail route with MDX rendering"
```

### Task 31: `/products` and `/products/[slug]` routes

**Files:**
- Create: `src/app/products/page.tsx`
- Create: `src/app/products/[slug]/page.tsx`
- Create: `src/components/content/ProductLayout.tsx`

- [ ] **Step 1: Products index**

```tsx
// src/app/products/page.tsx
import { getAllProducts } from "@/lib/content/products";
import { ProductCard } from "@/components/cards/ProductCard";

export const metadata = { title: "Products · Kochie Engineering / Studio" };

export default function ProductsIndex() {
  const products = getAllProducts();
  return (
    <main>
      <section className="max-w-[--container-ui] mx-auto px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight mb-3">Products</h1>
        <p className="text-[1.1875rem] text-[--color-text-mute] max-w-[56ch] mb-10">
          Small, sharp software. Built for engineers who don't want to be sold to.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 2: ProductLayout**

```tsx
// src/components/content/ProductLayout.tsx
import type { Product } from "@/lib/content/types";
import { PageKicker } from "./PageKicker";

export function ProductLayout({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <article className="max-w-[--container-prose] mx-auto px-8 py-20">
      <PageKicker>PRODUCT · {product.year}</PageKicker>
      <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{product.title}</h1>
      <p className="text-[1.25rem] text-[--color-patina] mt-2 mb-1">{product.tagline}</p>
      <p className="text-[1.1875rem] italic text-[--color-text-mute] mb-5">{product.deck}</p>
      <div className="font-mono text-xs uppercase tracking-wider text-[--color-text-soft] mb-10 pb-5 border-b border-[--color-rule]">
        {product.platforms.join(" · ")}{product.oss && " · open source"}
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        {children}
      </div>
      <section className="mt-12 pt-8 border-t border-[--color-rule] flex gap-3 flex-wrap">
        <a href={product.siteUrl} className="text-sm font-semibold px-5 py-3 rounded-sm bg-[--color-signal] text-[--color-bg-deep]">
          Visit {product.title} ↗
        </a>
        {product.repoUrl && (
          <a href={product.repoUrl} className="text-sm font-semibold px-5 py-3 rounded-sm border border-[--color-text] text-[--color-text]">
            View source ↗
          </a>
        )}
      </section>
    </article>
  );
}
```

- [ ] **Step 3: Product detail page**

```tsx
// src/app/products/[slug]/page.tsx
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllProducts, getProductBySlug } from "@/lib/content/products";
import { ProductLayout } from "@/components/content/ProductLayout";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return (
    <main>
      <ProductLayout product={product}>
        <MDXRemote source={product.body} />
      </ProductLayout>
    </main>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/products/ src/components/content/ProductLayout.tsx
git commit -m "products index and detail routes with MDX"
```

### Task 32: `/about` route

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Create**

```tsx
// src/app/about/page.tsx
export const metadata = { title: "About · Kochie Engineering / Studio" };

export default function About() {
  return (
    <main>
      <article className="max-w-[--container-prose] mx-auto px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight">About the studio</h1>
        <div className="prose prose-neutral max-w-none dark:prose-invert mt-6">
          <p>
            Kochie Engineering is a Melbourne-based engineering studio of one — Rob Koch — building software for people who like software done well.
          </p>
          <p>
            The studio takes a small number of engineering engagements per year (AI security, AWS internals, systems work), ships small, sharp products, and writes about how it gets made.
          </p>
          <p>
            Looking for Rob the human — bio, talks, recent things? <a href="https://me.kochie.io">me.kochie.io →</a>
          </p>
          <p>
            Looking for the writing? <a href="https://blog.kochie.io">blog.kochie.io →</a>
          </p>
        </div>
      </article>
    </main>
  );
}
```

- [ ] **Step 2: Smoke test**

Visit `/`, `/work`, `/products`, `/about` in dev. All should render correctly.

- [ ] **Step 3: Commit**

```bash
git add src/app/about/page.tsx
git commit -m "about route — studio one-pager with links to me.kochie.io and the blog"
```

---

## Phase 4 — Sky Chart spectacle

### Task 33: `lib/time.ts` — Melbourne tz + sidereal time, with TDD

**Files:**
- Create: `src/lib/time.ts`
- Create: `src/lib/__tests__/time.test.ts`

- [ ] **Step 1: Test**

```ts
// src/lib/__tests__/time.test.ts
import { describe, it, expect } from "@jest/globals";
import { localSiderealTime, melbourneNow } from "../time";

describe("localSiderealTime", () => {
  it("returns LST in hours for a known date", () => {
    // 2000-01-01 00:00:00 UTC at Melbourne longitude 144.96°E
    const lst = localSiderealTime(new Date("2000-01-01T00:00:00Z"), 144.96);
    // Greenwich sidereal at J2000 epoch midnight UTC ≈ 6.697h
    // + (144.96 / 15) ≈ 9.664h
    // total ≈ 16.36h, modulo 24
    expect(lst).toBeGreaterThan(16);
    expect(lst).toBeLessThan(17);
  });
});

describe("melbourneNow", () => {
  it("returns a date object roughly tracking real now", () => {
    const m = melbourneNow();
    expect(m.getTime()).toBeCloseTo(Date.now(), -3);
  });
});
```

- [ ] **Step 2: Run, expect fail**

```bash
pnpm test src/lib/__tests__/time.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement**

```ts
// src/lib/time.ts
export const MELBOURNE_LAT = -37.8136;
export const MELBOURNE_LON = 144.9631;

/** Returns Greenwich Mean Sidereal Time in hours [0, 24). */
function gmstHours(d: Date): number {
  // Meeus Astronomical Algorithms, ch. 12 — simplified
  const JD = d.getTime() / 86400000 + 2440587.5;
  const T = (JD - 2451545.0) / 36525;
  let gmst =
    280.46061837 +
    360.98564736629 * (JD - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  gmst = ((gmst % 360) + 360) % 360;
  return gmst / 15;
}

/** Local Sidereal Time in hours [0, 24) for a given longitude (east positive). */
export function localSiderealTime(d: Date, lonDeg: number): number {
  const lst = gmstHours(d) + lonDeg / 15;
  return ((lst % 24) + 24) % 24;
}

/** Returns the current moment as a Date. (Wrapper exists for testability.) */
export function melbourneNow(): Date {
  return new Date();
}
```

- [ ] **Step 4: Run test**

```bash
pnpm test src/lib/__tests__/time.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/time.ts src/lib/__tests__/time.test.ts
git commit -m "lib/time with melbourne lst calculation"
```

### Task 34: `lib/astronomy.ts` — RA/Dec → alt/az → projection, with TDD

**Files:**
- Create: `src/lib/astronomy.ts`
- Create: `src/lib/__tests__/astronomy.test.ts`

- [ ] **Step 1: Test**

```ts
// src/lib/__tests__/astronomy.test.ts
import { describe, it, expect } from "@jest/globals";
import { equatorialToHorizontal, stereographicProject } from "../astronomy";

describe("equatorialToHorizontal", () => {
  it("for an observer at the south pole, declination = altitude (negated)", () => {
    const { altitude } = equatorialToHorizontal(0, -45, 0, -90);
    expect(altitude).toBeCloseTo(-45, 1);
  });
});

describe("stereographicProject", () => {
  it("maps zenith to origin", () => {
    const p = stereographicProject(90, 0);
    expect(p.x).toBeCloseTo(0, 5);
    expect(p.y).toBeCloseTo(0, 5);
  });
  it("maps horizon to unit circle radius", () => {
    const p = stereographicProject(0, 0);
    expect(Math.hypot(p.x, p.y)).toBeCloseTo(1, 2);
  });
});
```

- [ ] **Step 2: Run, expect fail**

```bash
pnpm test src/lib/__tests__/astronomy.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement**

```ts
// src/lib/astronomy.ts
const D2R = Math.PI / 180;

/** Convert equatorial coordinates (RA hours, Dec degrees) to horizontal (altitude, azimuth in degrees) for a given LST and latitude. */
export function equatorialToHorizontal(raHours: number, decDeg: number, lstHours: number, latDeg: number): { altitude: number; azimuth: number } {
  const haDeg = (lstHours - raHours) * 15;
  const ha = haDeg * D2R;
  const dec = decDeg * D2R;
  const lat = latDeg * D2R;

  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const altitude = Math.asin(sinAlt);
  const cosAz = (Math.sin(dec) - Math.sin(altitude) * Math.sin(lat)) / (Math.cos(altitude) * Math.cos(lat));
  let azimuth = Math.acos(Math.min(1, Math.max(-1, cosAz)));
  if (Math.sin(ha) > 0) azimuth = 2 * Math.PI - azimuth;
  return { altitude: altitude / D2R, azimuth: azimuth / D2R };
}

/** Stereographic projection of altitude/azimuth onto a unit-radius chart. Zenith = origin, horizon = unit circle. Azimuth measured from north, increasing east. */
export function stereographicProject(altitudeDeg: number, azimuthDeg: number): { x: number; y: number } {
  const r = Math.tan((90 - altitudeDeg) * D2R / 2);
  const az = azimuthDeg * D2R;
  return { x: r * Math.sin(az), y: -r * Math.cos(az) };
}
```

- [ ] **Step 4: Run test**

```bash
pnpm test src/lib/__tests__/astronomy.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/astronomy.ts src/lib/__tests__/astronomy.test.ts
git commit -m "lib/astronomy with stereographic projection"
```

### Task 35: Sky Chart star catalog data

**Files:**
- Create: `src/lib/sky-data.ts`

- [ ] **Step 1: Catalog data**

```ts
// src/lib/sky-data.ts
export type CatalogStar = {
  name: string;
  bayer: string;
  ra: number;       // hours
  dec: number;      // degrees
  magnitude: number;
  color?: string;   // hex override (e.g. red giant)
};

/** Real Southern Cross (Crux) — anchors the chart. */
export const SOUTHERN_CROSS: CatalogStar[] = [
  { name: "Acrux",  bayer: "α", ra: 12.4433, dec: -63.0991, magnitude: 0.77 },
  { name: "Mimosa", bayer: "β", ra: 12.7953, dec: -59.6886, magnitude: 1.25 },
  { name: "Gacrux", bayer: "γ", ra: 12.5194, dec: -57.1133, magnitude: 1.59, color: "#9B5535" },
  { name: "Imai",   bayer: "δ", ra: 12.2522, dec: -58.7489, magnitude: 2.79 },
  { name: "Ginan",  bayer: "ε", ra: 12.3561, dec: -60.4011, magnitude: 3.59 },
];

export const POINTERS: CatalogStar[] = [
  { name: "Rigil Kent", bayer: "α", ra: 14.6601, dec: -60.8354, magnitude: 0.01 },
  { name: "Hadar",      bayer: "β", ra: 14.0637, dec: -60.3729, magnitude: 0.61 },
];

export const BACKGROUND_STARS: CatalogStar[] = [
  { name: "Achernar",  bayer: "α", ra:  1.6286, dec: -57.2367, magnitude: 0.46 },
  { name: "Canopus",   bayer: "α", ra:  6.3992, dec: -52.6957, magnitude: -0.74 },
  { name: "Miaplacidus", bayer: "β", ra: 9.2200, dec: -69.7172, magnitude: 1.69 },
  { name: "Avior",     bayer: "ε", ra:  8.3753, dec: -59.5097, magnitude: 1.86 },
  { name: "Atria",     bayer: "α", ra: 16.8112, dec: -69.0277, magnitude: 1.91 },
  { name: "Sargas",    bayer: "θ", ra: 17.6217, dec: -42.9978, magnitude: 1.86 },
];
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/sky-data.ts
git commit -m "real-star catalog for the sky chart"
```

### Task 36: Studio asterism layout

**Files:**
- Create: `src/components/spectacles/SkyChart/asterism.ts`

- [ ] **Step 1: Build the asterism**

```ts
// src/components/spectacles/SkyChart/asterism.ts
import { getAllWork } from "@/lib/content/work";
import { getAllProducts } from "@/lib/content/products";
import type { Constellation } from "@/lib/content/types";

export type StudioNode = {
  letter: Constellation;
  kind: "studio" | "product" | "engagement";
  label: string;
  sublabel?: string;
  href: string;
  /** Position in chart-radius units, with origin at chart center. */
  x: number;
  y: number;
};

const STUDIO_CENTER = { x: -0.55, y: 0 };

const POSITIONS: Record<Constellation, { x: number; y: number }> = {
  α: STUDIO_CENTER,
  β: { x: -0.70, y: -0.20 },
  γ: { x: -0.40, y: -0.20 },
  δ: { x: -0.65, y: 0.22 },
  ε: { x: -0.40, y: 0.22 },
  ζ: { x: -0.85, y: 0.04 },
  η: { x: -0.25, y: 0.04 },
  θ: { x: -0.55, y: 0.42 },
};

export function getStudioAsterism(): StudioNode[] {
  const nodes: StudioNode[] = [
    {
      letter: "α",
      kind: "studio",
      label: "α STUDIO",
      sublabel: "kochie engineering",
      href: "/about",
      x: POSITIONS.α.x,
      y: POSITIONS.α.y,
    },
  ];

  for (const product of getAllProducts()) {
    const pos = POSITIONS[product.constellation];
    if (!pos) continue;
    nodes.push({
      letter: product.constellation,
      kind: "product",
      label: `${product.constellation} ${product.title.toUpperCase()}`,
      sublabel: `${product.platforms.join(" · ")} · ${product.year}`,
      href: `/products/${product.slug}`,
      ...pos,
    });
  }

  for (const work of getAllWork()) {
    const pos = POSITIONS[work.constellation];
    if (!pos) continue;
    nodes.push({
      letter: work.constellation,
      kind: "engagement",
      label: `${work.constellation} ${work.client?.toUpperCase() ?? "ENG."} ${work.year}`,
      sublabel: `${work.duration} · ${work.scope[0] ?? ""}`,
      href: `/work/${work.slug}`,
      ...pos,
    });
  }
  return nodes;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/spectacles/SkyChart/asterism.ts
git commit -m "studio asterism layout from MDX content"
```

### Task 37: `SkyChart` component (interactive SVG)

**Files:**
- Create: `src/components/spectacles/SkyChart/SkyChart.tsx`

- [ ] **Step 1: Build the chart**

```tsx
// src/components/spectacles/SkyChart/SkyChart.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SOUTHERN_CROSS, POINTERS, BACKGROUND_STARS, type CatalogStar } from "@/lib/sky-data";
import { localSiderealTime, MELBOURNE_LAT, MELBOURNE_LON } from "@/lib/time";
import { equatorialToHorizontal, stereographicProject } from "@/lib/astronomy";
import type { StudioNode } from "./asterism";

const SIZE = 360;
const CENTER = SIZE / 2;
const RADIUS = SIZE * 0.46;

type Layer = "both" | "studio" | "sky";

type Props = {
  asterism: StudioNode[];
  initialDate: string;
};

function magnitudeRadius(mag: number): number {
  if (mag < 1) return 2.4;
  if (mag < 1.5) return 2.0;
  if (mag < 2) return 1.6;
  if (mag < 2.5) return 1.3;
  if (mag < 3.5) return 0.9;
  return 0.6;
}

function projectToChart(star: CatalogStar, lstHours: number) {
  const { altitude, azimuth } = equatorialToHorizontal(star.ra, star.dec, lstHours, MELBOURNE_LAT);
  if (altitude < -10) return null;
  const { x, y } = stereographicProject(altitude, azimuth);
  return { cx: CENTER + x * RADIUS, cy: CENTER + y * RADIUS };
}

export function SkyChart({ asterism, initialDate }: Props) {
  const [now, setNow] = useState(() => new Date(initialDate));
  const [layer, setLayer] = useState<Layer>("both");
  const [scrubMinutes, setScrubMinutes] = useState(0);
  const dragRef = useRef<{ startX: number; startTheta: number } | null>(null);
  const [theta, setTheta] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const effectiveDate = useMemo(() => {
    const d = new Date(now);
    d.setMinutes(d.getMinutes() + scrubMinutes);
    return d;
  }, [now, scrubMinutes]);

  const lst = useMemo(
    () => localSiderealTime(effectiveDate, MELBOURNE_LON),
    [effectiveDate]
  );

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { startX: e.clientX, startTheta: theta };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    setTheta(dragRef.current.startTheta + dx * 0.4);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    dragRef.current = null;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  const studio = asterism.find((a) => a.kind === "studio");

  return (
    <div>
      {/* Controls */}
      <div className="flex justify-between items-center mb-3 font-mono text-[11px] text-[--color-text-soft] tracking-wider">
        <div className="inline-flex border border-[--color-rule-strong] rounded-sm overflow-hidden bg-[--color-bg-soft]">
          {(["both", "studio", "sky"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setLayer(opt)}
              className={`px-3 py-1.5 capitalize ${layer === opt ? "bg-[--color-text] text-[--color-bg-deep]" : "text-[--color-text-mute]"}`}
            >
              {opt}
            </button>
          ))}
        </div>
        <span className="opacity-85">DRAG TO ROTATE</span>
      </div>

      {/* Plate */}
      <div
        className="relative bg-[--color-bg-soft] border border-[--color-text] rounded-sm cursor-grab"
        style={{ aspectRatio: "1 / 1.06" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="absolute inset-1 border border-[--color-rule-strong] rounded-sm pointer-events-none" />
        <div className="absolute top-3 left-4 right-4 flex justify-between font-mono text-[10px] text-[--color-text] tracking-widest">
          <span><span className="text-[--color-patina] font-bold">PL. KE — 001</span> · SOUTHERN SKY · MELBOURNE</span>
          <span>{effectiveDate.toLocaleString("en-AU", { timeZone: "Australia/Melbourne", hour12: false })}</span>
        </div>

        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-3 top-9 bottom-14" style={{ overflow: "visible" }}>
          <g transform={`rotate(${theta} ${CENTER} ${CENTER})`}>
            <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--color-rule-strong)" strokeWidth="0.6" />
            <text x={CENTER} y="6" textAnchor="middle" fontSize="6.5" fill="var(--color-text-soft)">N</text>
            <text x={SIZE - 6} y={CENTER + 3} textAnchor="end" fontSize="6.5" fill="var(--color-text-soft)">E</text>
            <text x={CENTER} y={SIZE - 2} textAnchor="middle" fontSize="6.5" fill="var(--color-text-soft)">S</text>
            <text x="6" y={CENTER + 3} fontSize="6.5" fill="var(--color-text-soft)">W</text>

            {(layer === "both" || layer === "sky") && (
              <g>
                {BACKGROUND_STARS.concat(POINTERS).map((s) => {
                  const p = projectToChart(s, lst);
                  if (!p) return null;
                  return <circle key={s.name} cx={p.cx} cy={p.cy} r={magnitudeRadius(s.magnitude) * 0.7} fill="var(--color-text)" opacity="0.7" />;
                })}
                {(() => {
                  const acrux = projectToChart(SOUTHERN_CROSS[0], lst);
                  const mimosa = projectToChart(SOUTHERN_CROSS[1], lst);
                  const gacrux = projectToChart(SOUTHERN_CROSS[2], lst);
                  const imai = projectToChart(SOUTHERN_CROSS[3], lst);
                  if (!acrux || !mimosa || !gacrux || !imai) return null;
                  return (
                    <g stroke="var(--color-text)" strokeWidth="0.5" strokeOpacity="0.55" strokeLinecap="round">
                      <line x1={gacrux.cx} y1={gacrux.cy} x2={acrux.cx} y2={acrux.cy} />
                      <line x1={imai.cx} y1={imai.cy} x2={mimosa.cx} y2={mimosa.cy} />
                    </g>
                  );
                })()}
                {SOUTHERN_CROSS.map((s) => {
                  const p = projectToChart(s, lst);
                  if (!p) return null;
                  return <circle key={s.name} cx={p.cx} cy={p.cy} r={magnitudeRadius(s.magnitude)} fill={s.color ?? "var(--color-text)"} />;
                })}
              </g>
            )}

            {(layer === "both" || layer === "studio") && studio && (
              <g>
                {asterism.filter((n) => n.kind !== "studio").map((n) => (
                  <line
                    key={`l-${n.letter}-${n.kind}`}
                    x1={CENTER + studio.x * RADIUS}
                    y1={CENTER + studio.y * RADIUS}
                    x2={CENTER + n.x * RADIUS}
                    y2={CENTER + n.y * RADIUS}
                    stroke="var(--color-patina)"
                    strokeWidth="0.5"
                    strokeDasharray="1.5 2"
                    opacity="0.6"
                  />
                ))}
                {asterism.map((n) => (
                  <Link key={`${n.letter}-${n.kind}`} href={n.href}>
                    <g className="group cursor-pointer">
                      {n.kind === "studio" && (
                        <circle cx={CENTER + n.x * RADIUS} cy={CENTER + n.y * RADIUS} r="22" fill="var(--color-signal)" opacity="0.18" />
                      )}
                      {n.kind === "product" && (
                        <circle cx={CENTER + n.x * RADIUS} cy={CENTER + n.y * RADIUS} r="14" fill="var(--color-patina)" opacity="0.16" />
                      )}
                      <circle
                        cx={CENTER + n.x * RADIUS}
                        cy={CENTER + n.y * RADIUS}
                        r={n.kind === "studio" ? 5.2 : n.kind === "product" ? 3.4 : 2.4}
                        fill={n.kind === "studio" ? "var(--color-signal)" : n.kind === "product" ? "var(--color-patina)" : "var(--color-text)"}
                        stroke="var(--color-bg-deep)"
                        strokeWidth="0.9"
                      />
                      {n.kind === "studio" && (
                        <g fontSize="7" fontFamily="Geist Mono, ui-monospace, monospace">
                          <line x1={CENTER + n.x * RADIUS} y1={CENTER + n.y * RADIUS} x2={CENTER + n.x * RADIUS - 52} y2={CENTER + n.y * RADIUS} stroke="var(--color-rule-strong)" strokeWidth="0.4" />
                          <text x={CENTER + n.x * RADIUS - 54} y={CENTER + n.y * RADIUS - 2} textAnchor="end" fill="var(--color-text)" fontWeight="700">{n.label}</text>
                          <text x={CENTER + n.x * RADIUS - 54} y={CENTER + n.y * RADIUS + 6} textAnchor="end" fill="var(--color-text-soft)" fontSize="6">{n.sublabel}</text>
                        </g>
                      )}
                    </g>
                  </Link>
                ))}
              </g>
            )}
          </g>
        </svg>

        <div className="absolute bottom-7 left-4 right-4 pt-2 border-t border-[--color-rule] flex justify-between font-mono text-[9.5px] text-[--color-text-soft] tracking-widest">
          <span><span className="text-[--color-patina]">●</span> Live · rotates with local time</span>
          <span>Drawn by <strong className="text-[--color-text] font-semibold">R. Koch</strong> · Melbourne · J2026</span>
        </div>
      </div>

      <div className="mt-3.5 border border-[--color-rule] rounded-sm bg-[--color-bg-soft] px-3.5 py-2.5 grid grid-cols-[auto_1fr_auto] gap-3.5 items-center font-mono text-xs text-[--color-text-mute]">
        <span className="text-[--color-patina] font-bold tracking-wider">TIME</span>
        <input
          type="range"
          min={0}
          max={360}
          step={15}
          value={scrubMinutes}
          onChange={(e) => setScrubMinutes(parseInt(e.target.value))}
          className="w-full accent-[--color-signal]"
        />
        <span className="text-[--color-text] font-semibold whitespace-nowrap">
          {scrubMinutes === 0 ? "now" : `+${Math.round(scrubMinutes / 60)}h`}
        </span>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/spectacles/SkyChart/SkyChart.tsx
git commit -m "sky chart with drag-rotate, time scrubber, layer toggle"
```

### Task 38: Wire SkyChart into Hero

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Wire**

```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";
import { SkyChart } from "@/components/spectacles/SkyChart/SkyChart";
import { getStudioAsterism } from "@/components/spectacles/SkyChart/asterism";

export default function Home() {
  const asterism = getStudioAsterism();
  return (
    <main>
      <Hero
        slotsOpen={2}
        quarter="Q3 2026"
        aside={<SkyChart asterism={asterism} initialDate={new Date().toISOString()} />}
      />
      <SelectedWorkRow />
      <ProductsRow />
      <HowIWorkGrid />
      <WritingTeaser />
    </main>
  );
}
```

- [ ] **Step 2: Smoke test**

```bash
pnpm dev
```

Expected: Sky Chart visible in hero right column. Drag rotates. Toggle works. Time scrubber works. Tap on a studio node navigates.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "wire sky chart into hero aside"
```

---

## Phase 5 — Live Studio spectacle

### Task 39: `lib/availability.ts` static config

**Files:**
- Create: `src/lib/availability.ts`

- [ ] **Step 1: Create**

```ts
// src/lib/availability.ts
export type Availability = {
  status: "available" | "limited" | "closed";
  slotsOpen: number;
  quarter: string;
  notes?: string;
};

export const AVAILABILITY: Availability = {
  status: "available",
  slotsOpen: 2,
  quarter: "Q3 2026",
};
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/availability.ts
git commit -m "availability static config"
```

### Task 40: `lib/bom.ts` — BOM weather fetcher

**Files:**
- Create: `src/lib/bom.ts`

- [ ] **Step 1: Create**

```ts
// src/lib/bom.ts
export type Weather = {
  tempC: number | null;
  rh: number | null;
  conditions: string;
  nextRain: string | null;
  stale: boolean;
};

let cache: { weather: Weather; expires: number } | null = null;

export async function getWeather(): Promise<Weather> {
  if (cache && cache.expires > Date.now()) return cache.weather;
  try {
    // Edge runtime cannot fetch ftp:// directly. Mirror the BOM XML to an HTTPS endpoint.
    const httpsUrl = process.env.BOM_PROXY_URL ?? "https://bom-proxy.kochie.io/melbourne.xml";
    const res = await fetch(httpsUrl, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`BOM HTTP ${res.status}`);
    const xml = await res.text();
    const weather = parseBomXml(xml);
    cache = { weather, expires: Date.now() + 30 * 60 * 1000 };
    return weather;
  } catch {
    return cache?.weather
      ? { ...cache.weather, stale: true }
      : { tempC: null, rh: null, conditions: "—", nextRain: null, stale: true };
  }
}

export function parseBomXml(xml: string): Weather {
  const tempMatch = xml.match(/<element type="air_temperature">([^<]+)<\/element>/);
  const rhMatch = xml.match(/<element type="rel-humidity">([^<]+)<\/element>/);
  const wxMatch = xml.match(/<text type="precis">([^<]+)<\/text>/);
  return {
    tempC: tempMatch ? parseFloat(tempMatch[1]) : null,
    rh: rhMatch ? parseFloat(rhMatch[1]) : null,
    conditions: wxMatch ? wxMatch[1].trim() : "—",
    nextRain: null,
    stale: false,
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/bom.ts
git commit -m "BOM weather fetcher with cache and proxy fallback"
```

### Task 41: `lib/squiggle.ts` — AFL fixture with TDD

**Files:**
- Create: `src/lib/squiggle.ts`
- Create: `src/lib/__tests__/squiggle.test.ts`

- [ ] **Step 1: Test**

```ts
// src/lib/__tests__/squiggle.test.ts
import { describe, it, expect } from "@jest/globals";
import { isAflSeason } from "../squiggle";

describe("isAflSeason", () => {
  it("returns true in mid-July", () => {
    expect(isAflSeason(new Date("2026-07-15"))).toBe(true);
  });
  it("returns false in February", () => {
    expect(isAflSeason(new Date("2026-02-15"))).toBe(false);
  });
  it("returns true in late September (finals)", () => {
    expect(isAflSeason(new Date("2026-09-25"))).toBe(true);
  });
});
```

- [ ] **Step 2: Run, expect fail**

```bash
pnpm test src/lib/__tests__/squiggle.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement**

```ts
// src/lib/squiggle.ts
export type Fixture = {
  home: string;
  away: string;
  venue: string;
  date: string;
  round: number;
};

const SQUIGGLE_URL = "https://api.squiggle.com.au";

/** AFL season runs ~mid-March to early October. */
export function isAflSeason(d: Date = new Date()): boolean {
  const m = d.getMonth() + 1;
  return m >= 3 && m <= 10;
}

export async function getNextFixture(): Promise<Fixture | null> {
  if (!isAflSeason()) return null;
  try {
    const res = await fetch(`${SQUIGGLE_URL}/?q=games;year=${new Date().getFullYear()};complete=0`, {
      headers: { "User-Agent": "kochie.io/1.0 (rob@kochie.io)" },
      next: { revalidate: 1800 },
    });
    if (!res.ok) return null;
    const data: { games: Array<{ hteam: string; ateam: string; venue: string; date: string; round: number }> } = await res.json();
    const next = data.games?.[0];
    if (!next) return null;
    return {
      home: next.hteam,
      away: next.ateam,
      venue: next.venue,
      date: next.date,
      round: next.round,
    };
  } catch {
    return null;
  }
}
```

- [ ] **Step 4: Run test**

```bash
pnpm test src/lib/__tests__/squiggle.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/squiggle.ts src/lib/__tests__/squiggle.test.ts
git commit -m "squiggle AFL fetcher with season detection"
```

### Task 42: `/api/live-studio` route handler

**Files:**
- Create: `src/app/api/live-studio/route.ts`

- [ ] **Step 1: Create**

```ts
// src/app/api/live-studio/route.ts
import { NextResponse } from "next/server";
import { AVAILABILITY } from "@/lib/availability";
import { getWeather } from "@/lib/bom";
import { fetchBlogItems } from "@/lib/blog-rss";
import { getNextFixture } from "@/lib/squiggle";

export const runtime = "edge";
export const revalidate = 60;

export async function GET() {
  const [weather, blogItems, fixture] = await Promise.all([
    getWeather(),
    fetchBlogItems(1),
    getNextFixture(),
  ]);

  const body = {
    timestamp: new Date().toISOString(),
    melbourne: new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Melbourne",
      hour: "2-digit", minute: "2-digit", hour12: false,
    }),
    weather,
    availability: AVAILABILITY,
    latestDispatch: blogItems[0] ?? null,
    fixture,
  };

  return NextResponse.json(body, {
    headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/api/live-studio/route.ts
git commit -m "/api/live-studio route handler aggregating sources"
```

### Task 43: `useLiveStudio` SWR hook

**Files:**
- Create: `src/components/spectacles/LiveStudio/useLiveStudio.ts`

- [ ] **Step 1: Create**

```ts
// src/components/spectacles/LiveStudio/useLiveStudio.ts
"use client";
import useSWR from "swr";
import type { BlogItem } from "@/lib/blog-rss";
import type { Weather } from "@/lib/bom";
import type { Availability } from "@/lib/availability";
import type { Fixture } from "@/lib/squiggle";

export type LiveStudioData = {
  timestamp: string;
  melbourne: string;
  weather: Weather;
  availability: Availability;
  latestDispatch: BlogItem | null;
  fixture: Fixture | null;
};

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<LiveStudioData>);

export function useLiveStudio(initial: LiveStudioData) {
  const { data } = useSWR("/api/live-studio", fetcher, {
    refreshInterval: 60_000,
    fallbackData: initial,
  });
  return data ?? initial;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/spectacles/LiveStudio/useLiveStudio.ts
git commit -m "useLiveStudio SWR hook"
```

### Task 44: `LiveStudio` panel composition

**Files:**
- Create: `src/components/spectacles/LiveStudio/LiveStudio.tsx`
- Create: `src/components/spectacles/LiveStudio/LiveBar.tsx`
- Create: `src/components/spectacles/LiveStudio/LiveCell.tsx`
- Create: `src/components/spectacles/LiveStudio/LiveStrip.tsx`

- [ ] **Step 1: LiveBar**

```tsx
// src/components/spectacles/LiveStudio/LiveBar.tsx
type Props = { melbourne: string };

export function LiveBar({ melbourne }: Props) {
  return (
    <div className="bg-[--color-bg-deep] text-[--color-text] px-4 py-2.5 grid grid-cols-[1fr_auto_1fr] gap-4 items-center font-mono text-xs">
      <span className="inline-flex items-center gap-1.5 text-[--color-signal] font-bold">
        <span className="w-2 h-2 rounded-full bg-[--color-signal]" style={{ boxShadow: "0 0 6px var(--color-signal)" }} />
        LIVE · STUDIO STATUS
      </span>
      <span className="text-sm tracking-wider">{melbourne} AEST · MELBOURNE</span>
      <span className="text-[--color-text-soft] text-[11px] text-right">data: BOM · Squiggle · RSS</span>
    </div>
  );
}
```

- [ ] **Step 2: LiveCell**

```tsx
// src/components/spectacles/LiveStudio/LiveCell.tsx
type Props = { label: string; value: string; meta?: string };

export function LiveCell({ label, value, meta }: Props) {
  return (
    <div className="p-4 border-r border-[--color-rule] last:border-r-0">
      <div className="text-[11px] text-[--color-patina] font-bold tracking-wider uppercase mb-2">{label}</div>
      <div className="text-[17px] text-[--color-text] font-semibold leading-snug">{value}</div>
      {meta && <div className="text-[11px] text-[--color-text-soft] mt-1 font-mono">{meta}</div>}
    </div>
  );
}
```

- [ ] **Step 3: LiveStrip**

```tsx
// src/components/spectacles/LiveStudio/LiveStrip.tsx
import type { Fixture } from "@/lib/squiggle";

type Props = { fixture: Fixture | null };

export function LiveStrip({ fixture }: Props) {
  if (!fixture) return null;
  const date = new Date(fixture.date);
  const day = date.toLocaleString("en-AU", { weekday: "short" });
  const time = date.toLocaleString("en-AU", { hour: "2-digit", minute: "2-digit", hour12: false });
  return (
    <div className="bg-[--color-bg] border-t border-[--color-rule] px-4 py-3 flex gap-7 font-mono text-[13px] text-[--color-text-mute] overflow-hidden">
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <strong className="text-[--color-text] font-semibold">AFL</strong>
        <span aria-hidden>·</span>
        {fixture.home} vs {fixture.away}
        <span aria-hidden>·</span>
        {day} {time} {fixture.venue}
        <span className="text-[--color-patina] font-bold">· R{fixture.round}</span>
      </span>
    </div>
  );
}
```

- [ ] **Step 4: LiveStudio composition**

```tsx
// src/components/spectacles/LiveStudio/LiveStudio.tsx
"use client";

import { useLiveStudio, type LiveStudioData } from "./useLiveStudio";
import { LiveBar } from "./LiveBar";
import { LiveCell } from "./LiveCell";
import { LiveStrip } from "./LiveStrip";

export function LiveStudio({ initial }: { initial: LiveStudioData }) {
  const data = useLiveStudio(initial);
  const tempCell = data.weather.tempC == null
    ? "—"
    : `${Math.round(data.weather.tempC)}°C${data.weather.rh ? ` · ${Math.round(data.weather.rh)}% rh` : ""}${data.weather.stale ? " ~" : ""}`;
  return (
    <div className="border border-[--color-rule-strong] rounded-sm bg-[--color-bg-soft] overflow-hidden">
      <LiveBar melbourne={data.melbourne} />
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[--color-rule]">
        <LiveCell label="Local time" value={data.melbourne} meta="gmt+11" />
        <LiveCell label="Weather (BOM)" value={tempCell} meta={data.weather.conditions} />
        <LiveCell
          label="Studio status"
          value={data.availability.status === "available" ? "Available" : data.availability.status}
          meta={`${data.availability.slotsOpen} ${data.availability.slotsOpen === 1 ? "slot" : "slots"} open · ${data.availability.quarter}`}
        />
        {data.latestDispatch && (
          <LiveCell
            label="Latest dispatch"
            value={data.latestDispatch.title}
            meta={`blog · ${new Date(data.latestDispatch.publishedAt).toLocaleDateString("en-AU")}`}
          />
        )}
      </div>
      <LiveStrip fixture={data.fixture} />
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/spectacles/LiveStudio/
git commit -m "live studio panel with cells, bar, ticker"
```

### Task 45: Wire `LiveStudio` into the home

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Wire**

```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";
import { SelectedWorkRow } from "@/components/home/SelectedWorkRow";
import { ProductsRow } from "@/components/home/ProductsRow";
import { HowIWorkGrid } from "@/components/home/HowIWorkGrid";
import { WritingTeaser } from "@/components/home/WritingTeaser";
import { SkyChart } from "@/components/spectacles/SkyChart/SkyChart";
import { getStudioAsterism } from "@/components/spectacles/SkyChart/asterism";
import { LiveStudio } from "@/components/spectacles/LiveStudio/LiveStudio";
import { SectionHead } from "@/components/chrome/SectionHead";
import { AVAILABILITY } from "@/lib/availability";
import { getWeather } from "@/lib/bom";
import { fetchBlogItems } from "@/lib/blog-rss";
import { getNextFixture } from "@/lib/squiggle";

export default async function Home() {
  const asterism = getStudioAsterism();
  const [weather, blogItems, fixture] = await Promise.all([
    getWeather(),
    fetchBlogItems(1),
    getNextFixture(),
  ]);
  const initial = {
    timestamp: new Date().toISOString(),
    melbourne: new Date().toLocaleString("en-AU", { timeZone: "Australia/Melbourne", hour: "2-digit", minute: "2-digit", hour12: false }),
    weather,
    availability: AVAILABILITY,
    latestDispatch: blogItems[0] ?? null,
    fixture,
  };

  return (
    <main>
      <Hero
        slotsOpen={AVAILABILITY.slotsOpen}
        quarter={AVAILABILITY.quarter}
        aside={<SkyChart asterism={asterism} initialDate={initial.timestamp} />}
      />
      <section className="max-w-[--container-ui] mx-auto px-8 py-20 bg-[--color-bg-deep]">
        <SectionHead title="The studio, today" sub="auto-updates every minute" />
        <LiveStudio initial={initial} />
      </section>
      <SelectedWorkRow />
      <ProductsRow />
      <HowIWorkGrid />
      <WritingTeaser />
    </main>
  );
}
```

- [ ] **Step 2: Smoke test**

```bash
pnpm dev
```

Expected: full home page with both spectacles. Live Studio panel polls every 60s.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "wire live studio into home"
```

---

## Phase 6 — Polish + ship

### Task 46: SEO chrome — sitemap, robots, manifest

**Files:**
- Modify: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`

- [ ] **Step 1: sitemap.ts**

```ts
// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllWork } from "@/lib/content/work";
import { getAllProducts } from "@/lib/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kochie.io";
  const fixed = ["", "/work", "/products", "/about"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
  const work = getAllWork().map((w) => ({ url: `${base}/work/${w.slug}`, lastModified: new Date(w.publishedDate) }));
  const products = getAllProducts().map((p) => ({ url: `${base}/products/${p.slug}` }));
  return [...fixed, ...work, ...products];
}
```

- [ ] **Step 2: robots.ts**

```ts
// src/app/robots.ts
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://kochie.io/sitemap.xml",
  };
}
```

- [ ] **Step 3: manifest.ts**

```ts
// src/app/manifest.ts
import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kochie Engineering / Studio",
    short_name: "kochie.io",
    description: "A studio of one. Melbourne.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4EDD9",
    theme_color: "#1F2933",
    icons: [{ src: "/favicon.ico", sizes: "any" }],
  };
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts src/app/manifest.ts
git commit -m "sitemap, robots, manifest with new branding"
```

### Task 47: New OpenGraph image

**Files:**
- Create: `src/app/opengraph-image.tsx`
- Delete: `src/app/opengraph-image.png`

- [ ] **Step 1: Replace with a generated OG image**

```tsx
// src/app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const alt = "Kochie Engineering / Studio — A studio of one. Melbourne.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4EDD9",
          color: "#1F2933",
          padding: "72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: "monospace", fontSize: 22, color: "#3D6B5C", letterSpacing: 2 }}>
          KOCHIE ENGINEERING / STUDIO
        </div>
        <div>
          <div style={{ fontSize: 100, fontWeight: 600, lineHeight: 1, letterSpacing: -2 }}>A studio of one.</div>
          <div style={{ fontSize: 60, fontStyle: "italic", color: "#3D6B5C", marginTop: 12 }}>Melbourne.</div>
        </div>
        <div style={{ fontSize: 22, color: "#3D4754", maxWidth: 920 }}>
          Rob Koch builds small, sharp software and writes about how it gets made.
        </div>
      </div>
    ),
    size,
  );
}
```

- [ ] **Step 2: Delete the old PNG**

```bash
rm src/app/opengraph-image.png
```

- [ ] **Step 3: Commit**

```bash
git add src/app/opengraph-image.tsx src/app/opengraph-image.png
git commit -m "new OG image generated at the edge"
```

### Task 48: Lighthouse + visual regression sweep

**Files:** none

- [ ] **Step 1: Build and start production server**

```bash
pnpm build
pnpm start &
```

- [ ] **Step 2: Run Lighthouse against the home, work, products, about**

```bash
npx lighthouse http://localhost:3000/ --quiet --chrome-flags="--headless" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=./.lighthouse-home.json
```

Expected: performance ≥ 90, accessibility ≥ 95, best-practices ≥ 95, SEO ≥ 95. Repeat for `/work`, `/products`, `/about`.

- [ ] **Step 3: Visual regression sanity walk**

Open every page in light + dark mode at desktop and mobile widths. Confirm:
- Topbar and footer in both modes
- Polychrome banding visible at top
- Sky Chart renders, drag works, time scrubber works
- Live Studio panel updates after 60s
- Selected Work empty-state copy displays
- Products grid shows Touch Typer + MetaFixer
- How I work polychrome top borders are correct (signal, patina, text)
- Theme toggle persists across reloads

Fix any issues found, commit each fix individually.

- [ ] **Step 4: Stop the server**

```bash
kill %1
```

### Task 49: Pre-merge cleanup

**Files:** none

- [ ] **Step 1: Run all tests**

```bash
pnpm test
```

Expected: all pass.

- [ ] **Step 2: Run typecheck**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Run lint**

```bash
npx eslint .
```

Expected: no errors.

- [ ] **Step 4: Final review of git history**

```bash
git log --oneline master..HEAD
```

Expected: ~30+ commits along phase boundaries.

### Task 50: Open the PR

**Files:** none

- [ ] **Step 1: Push branch**

```bash
git push -u origin feat/rebuild-2026
```

- [ ] **Step 2: Open PR**

```bash
gh pr create --title "rebuild: studio-of-one Melbourne register, two spectacles" --body "$(cat <<'EOF'
## Summary

- Strips the space-themed agency-shaped scaffold and rebuilds kochie.io as a Melbourne-register consulting-studio site per `docs/superpowers/specs/2026-05-02-kochie-io-rebuild-design.md`.
- Adds two signature spectacles: a real-time Sky Chart of the southern sky over Melbourne (with the studio's body of work as a custom asterism) and a Live Studio dashboard (Melbourne local time, BOM weather, blog RSS, Squiggle AFL fixture).
- Light-leaning dual mode (cool dusk-bluestone in dark), four-colour structural system, Geist Sans only, MDX content for case studies and products.

## Test plan

- [ ] Lighthouse passes targets on /, /work, /products, /about
- [ ] Theme toggle persists across reloads in both modes
- [ ] Sky Chart drag-rotate works on desktop, two-finger pan on mobile
- [ ] Live Studio panel updates within 60 seconds
- [ ] Selected Work empty-state visible at launch
- [ ] Products grid shows Touch Typer + MetaFixer
- [ ] BOM weather degrades gracefully with stale flag if proxy is unreachable
- [ ] Squiggle ticker hides outside AFL season
- [ ] All Jest tests pass (pnpm test)
- [ ] No type errors (npx tsc --noEmit)
- [ ] No lint errors (npx eslint .)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

- [ ] **Step 3: Wait for Vercel preview, do a final live walk on the preview URL**

Expected: every page renders correctly, both spectacles function, Lighthouse scores match local.

---

## Self-review

Cross-checked against the spec sections. Coverage:

- §1–5 (summary, goals, audience, principles): captured in branch goal + task ordering.
- §6 (colour tokens, dark mode, accessibility): Task 4.
- §7 (typography): Task 5 (Geist), styles via CSS custom properties.
- §8 (layout): Task 4 (`--container-*`), Tasks 18+ (Hero composition).
- §9 (page architecture): Task 18 (home), Tasks 28-32 (routes).
- §10 (spectacles): Tasks 33-38 (Sky Chart), Tasks 39-45 (Live Studio).
- §11 (component inventory): Tasks 9-32.
- §12 (content model): Tasks 19-22.
- §13 (migration plan): six phases mirror the plan.
- §14 (out of scope): respected — no newsletter, no search, no Three.js v1, no `/now` route, no sub-property work.

No "TBD", "TODO", "implement later", "add appropriate error handling" without showing how. Code blocks shown for every code step.

Type consistency check: `WorkItem`, `Product`, `Constellation` defined in Task 19 and referenced consistently in Tasks 23-31, 36. `LiveStudioData` defined in Task 43 and referenced in Task 45. `BlogItem` exported from Task 26 and used in Task 43. `Fixture` from Task 41 used in Tasks 43, 44. `Weather` from Task 40 used in Tasks 43, 44. No drift.
