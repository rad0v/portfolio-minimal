# Portfolio build plan

Build a personal portfolio in `site/` (Astro) that reproduces the design in `design-inspo/` **exactly**.
`design-inspo/` is the read-only reference (a Figma Make React export). Do not modify it.

Decisions (2026-12-09):
- Stack: **Astro 5 + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript**, static output.
- Hosting: **Vercel** (static, no adapter needed).
- Writing: fetched at build time from Medium RSS `https://medium.com/feed/@rad0v` (profile `https://medium.com/@rad0v`).
- Content: keep placeholders from `design-inspo/src/lib/data.ts` for now. After the build the user will share a resume; fill name, links, projects, experience, about from it.
- Package manager: pnpm.

---

## 1. Design philosophy (must be preserved)

Source of truth: `design-inspo/src/App.tsx` and `design-inspo/src/index.css`. Port class strings verbatim (`className` → `class`).

**Palette (Tailwind `@theme`)**: `ink #0a0a0a`, `paper #f3f3f0`, `steel #858585`, `graphite #292929`, `signal #d71920`.
- `signal` is used sparingly: punctuation (the red full stop after headlines), pulsing dot, active nav dot, section numbers, selection, focus ring. Never large fills.
- Sections alternate ink and paper for rhythm: Hero ink → Work paper → About ink → Experience paper → Writing paper → Contact ink. Nav and footer are ink.

**Type**: Poppins (400/500/600) for everything (`--font-display`, `--font-sans`, `--font-mono` all map to Poppins). Doto (700/900) **only** for `.dot-label` (section numbers like `01/05`, small eyebrows).
- `.label`: 11.5px, `letter-spacing: .1em`, uppercase.
- `.dot-label`: Doto 900, 16px, `.08em`, uppercase.
- Headlines: huge, `tracking-[-0.03em]`, `leading-[1.02]`, up to 104px (hero) and 120px (page titles).

**Structure**: `.wrap` (max 1200 / 1328px at lg, 24 / 64px padding), `.grid12` (4 cols, 16px gap → 12 cols, 24px gap at md). Hairline `border-t` dividers on every row (`border-ink` on paper, `border-graphite` on ink). Square corners; only dots are round. Every section starts with `SectionHead`: `01/05 · Title`.

**Motion (restrained)**: ease `cubic-bezier(0.22,1,0.36,1)`; `.reveal` (16px rise + fade, 600ms, IO threshold .12); `.page-in` (500ms); preview hover scale 1.04; arrow nudges `translate-x-1`; `pulse-dot` 2s; 2px signal scroll-progress bar under the nav; `SectionCounter` pill bottom-right on home; scroll-snap `y proximity` only at ≥1024px, fine pointer, no reduced motion. `prefers-reduced-motion` disables all of it.

**Honest content**: abstract "Interface preview" art (no fake screenshots or metrics); missing fields read "To be added" / "Link not yet available"; dashed `ReservedEntry` "Next article — coming soon" row at the end of writing lists.

## 2. Improvements (do not change the look)

1. Hash routing → real routes: `/`, `/work`, `/work/[slug]`, `/about`, `/experience`, `/writing`, `/contact`, plus `404`.
2. Self-host fonts (`@fontsource/poppins`, `@fontsource/doto`, or woff2 in `public/fonts`) and preload. No Google Fonts `@import`.
3. Split into components; typed content.
4. Remove the `ContactPage` arbitrary-selector hack: give `ContactSection` props (`showHead`, `padTop`).
5. Per-page `<title>`, meta description, OG/Twitter image, canonical, `sitemap` (`@astrojs/sitemap`), `robots.txt`, favicon, `public/resume.pdf` slot.
6. Nav links on inner pages: on `/`, clicking scrolls to the section; on other pages, go to `/#id` (replaces the sessionStorage `goto` trick).

## 3. Project structure

```
site/
  astro.config.mjs        # tailwind vite plugin, sitemap, site URL
  src/
    styles/global.css     # exact port of design-inspo/src/index.css (minus Google @import)
    data/me.ts            # ME, LINKS (nav)
    content.config.ts     # collections: projects, experience (+ writing loader)
    content/projects/*.md(x)   # frontmatter = Project type; body = optional case study
    content/experience/*.md    # or a single ts/json file, matching Role type
    lib/medium.ts         # RSS fetch + parse
    components/
      Signal.astro Arrow.astro Btn.astro SectionHead.astro Reveal.astro
      Preview.astro PageTitle.astro ProjectRow.astro WorkList.astro
      RoleEntry.astro RoleList.astro ArticleEntry.astro ReservedEntry.astro ArticleList.astro
      Nav.astro Footer.astro ScrollProgress.astro SectionCounter.astro
      sections/Hero.astro Work.astro About.astro Experience.astro Writing.astro Contact.astro
    layouts/Base.astro    # head/meta, skip link, Nav, ScrollProgress, <main class="page-in">, Footer
    pages/index.astro work/index.astro work/[slug].astro about.astro
          experience.astro writing.astro contact.astro 404.astro
    scripts/              # tiny vanilla TS: reveal IO, section IO + counter, progress, mobile menu
```

Interactivity is vanilla `<script>` in components (Astro bundles it). No React and no animation libraries. Optional: Astro `<ClientRouter />` view transitions to mimic `page-in` between pages, but only if it doesn't fight the scroll-snap and IO scripts. Re-init scripts on `astro:page-load` if it is used.

## 4. Medium RSS (`src/lib/medium.ts`)

- Fetch `https://medium.com/feed/@rad0v` at build time. Parse with `fast-xml-parser`.
- Each `<item>` gives `title`, `link` (strip the `?source=...` query), `pubDate` → `YYYY-MM`, `category[]` (tag slugs), `content:encoded` (HTML).
- **There is no description field**: derive `description` from the first `<p>` text of `content:encoded`, strip tags and decode entities, then truncate to about 140 chars on a word boundary.
- `category`: map the first meaningful tag to a display label (e.g. `ai-security` → "AI Security", `cybersecurity` → "Security", `tryhackme*` → "CTF / Writeup"); fallback to title-casing the slug.
- Resilience: if the fetch fails, fall back to a committed `src/data/articles.fallback.json` (refresh it whenever the build succeeds, or by hand) so builds never break.
- Home shows the 3 latest; `/writing` shows all (RSS returns about 10 latest). Always end with `ReservedEntry` and the "Read all articles on Medium" link → `https://medium.com/@rad0v`.
- Freshness on Vercel: optional GitHub Action on a daily or weekly cron that POSTs a Vercel Deploy Hook.

## 5. Build steps

1. **Scaffold** `site/` with Astro 5 (pnpm), add Tailwind v4 via `@tailwindcss/vite`, TypeScript strict, sitemap. Port `global.css` exactly. Self-host fonts.
2. **Primitives**: Signal, Arrow, Btn (solid / line / lineDark), SectionHead, Reveal, Preview (match / tool / future), PageTitle.
3. **Chrome**: Nav (active-section dot on home, active route elsewhere, full-screen mobile menu with Doto numbers), Footer, skip link, ScrollProgress, SectionCounter.
4. **Home**: Hero and the five numbered sections with `data-sec` / `data-label`, scroll-snap, current-section IO (`rootMargin: -45% 0px -50% 0px`).
5. **Inner pages**: work list, project detail (meta row, preview, Overview / Technologies / My contribution / Link rows, "Next project"), about, experience, writing, contact, 404 ("Missing.").
6. **Content**: projects and experience collections seeded from `design-inspo/src/lib/data.ts` placeholders; Medium RSS loader.
7. **Polish**: OG image in ink, paper and signal (static PNG or `astro-og-canvas` / satori), favicon, meta, a11y pass (focus-visible signal ring, aria-current, contrast check of steel on ink and paper).
8. **Verify** side by side with `design-inspo` (run it with `pnpm dev` there) at 375 / 768 / 1024 / 1440 widths; Lighthouse; then deploy to Vercel (framework preset: Astro, root dir `site`).
9. **Later**: user shares a resume → fill `me.ts`, projects, experience, about blocks, skills, and add `public/resume.pdf`.

## 6. Definition of done

- Visually indistinguishable from `design-inspo` at every breakpoint (spacing, type sizes, colors, borders, motion).
- Every route is a real static HTML page; near-zero JS (only the small scripts).
- Writing section populated from the live Medium feed.
- Lighthouse ≥ 95 in all categories; reduced motion respected; keyboard navigable.
