# Anirban Panda — Product Manager Portfolio

A dark-first, design-forward, statically-rendered portfolio for **Anirban Panda**, Product Manager.
The thesis: _I work in the problem. I ship the solution._

- **Live URL:** https://anirbanpanda.netlify.app
- **Source:** https://github.com/theanirbanpanda/portfolio
- **Auto-deploy:** every push to `main` builds and publishes via GitHub Actions (`.github/workflows/deploy.yml`). The live URL never changes as the portfolio evolves.

## What's inside

| Route | What it is |
| --- | --- |
| `/` | Hero thesis + interactive live proof deck, proof metrics, live product showcase, selected work, teardowns, principles, toolkit, latest thinking, FAQ, contact |
| `/work` | Filterable index of case studies by theme |
| `/work/[slug]` | Case study template — spec card, TL;DR, decisions & trade-offs, explicit non-goals, narrative, artifacts, next case |
| `/teardowns` | Product teardowns index with interactive teardown explorer, method and cards |
| `/teardowns/[slug]` | Teardown template — verdict, concept UI diagram, snapshot, 3 opportunities, the wedge to ship, north-star metric + guardrails, full analysis |
| `/thinking` | Essays and field notes |
| `/thinking/[slug]` | Essay with generated table of contents |
| `/about` | Full story, experience, operating manual, toolkit, education & certifications |
| `/resume/Anirban-Panda-Resume.pdf` | Résumé download |
| `/artifacts/*.pdf` | PRD documents linked from case studies |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image.png` | SEO and syndication |

**Case studies (5)**

1. **NiveshLens** — AI-native financial intelligence (live product + public eval report)
2. **Margsutra** — safety-first expedition management (live demo)
3. **SubSplit** — trust-first subscription-sharing marketplace (live product)
4. **JobLoop** — local-first daily job-search agent (shipped, runs locally)
5. **Access at enterprise scale** — anonymised Fortune 50 workflow automation programme

**Product teardowns (3)**

1. **Groww** — ownership without understanding
2. **CRED** — rewards you can earn, bills you can't always see
3. **Swiggy** — loyalty that runs out before the hunger does

**Essays (3)**

1. _No quote, no bullet_ — what building NiveshLens taught me about AI features in decisions people can't afford to get wrong
2. _Design for the signal drop_ — Margsutra and designing for the moment the network disappears
3. _300 tickets a month is a product problem_ — prioritisation, ambiguity and enterprise automation

## Stack

- **Next.js 16** (App Router, React 19, Turbopack) — static export (`output: "export"`) to `out/`, so every route is plain prerendered HTML/CSS/JS
- **TypeScript** (strict)
- **Tailwind CSS 4** with design tokens in `app/globals.css`
- **MDX** via `@mdx-js/mdx` + `remark-gfm` + `rehype-slug`; frontmatter parsed with `yaml`
- **next/font** — Bricolage Grotesque (display), Instrument Sans (body), JetBrains Mono (labels)
- No database, no CMS, no client-side data fetching. Content is version-controlled MDX.

## Visual direction: dark-first "Cobalt Grid / Swiss Signal"

Near-black canvas (`#06080b` / `#0e1218` surfaces), cobalt (`#7382ff`) as primary accent and
acid lime (`#d7ff3f`) for emphasis and proof numbers. Hairline 1px borders, oversized Bricolage
display type, numbered mono labels (`01 / SELECTED WORK`), a masked Swiss column grid behind heroes,
glow orbs, marquee ticker, scroll progress bar, scroll-reveal animations, count-up metrics, tabbed
product showcase, interactive teardown explorer and illustrative concept-phone teardown diagrams.
The page reads as a sequence of statements rather than a stack of cards.

Dark mode is the default (`<html data-theme="dark">`). A light palette is retained under
`html[data-theme="light"]` and can be toggled from the header (persisted in `localStorage.theme`,
applied pre-paint). All motion respects `prefers-reduced-motion`, and print styles fall back to a
clean black-on-white export.

## Local development

```bash
npm install
npm run dev        # http://localhost:3310 (ports 3000 and 3100 are used by other projects)
npm run build      # static export into out/
npm run start      # serve the static export from out/ at http://localhost:3310
npm run typecheck  # tsc --noEmit
```

Requires Node 20+.

## Editing content

### Profile facts, toolkit, FAQ, principles

Edit `lib/site.ts` — name, email, links, availability, proof metrics, spec sheet, principles,
toolkit groups, FAQ, education and certifications all live there. The live product showcase data
(tabs, screenshots, metrics, links) is in `lib/products.ts`.

### Adding a case study

Create `content/work/<slug>.mdx`. The filename becomes the URL: `/work/<slug>`.

```mdx
---
title: Project name
kicker: Short category line
oneLiner: One-sentence pitch shown on cards and the page header.
summary: SEO / social description.
role: Your role on the project
timeline: e.g. "2026 · 0 → 1"
team: Who built it
domain: e.g. "Fintech · India"
status: Live
themes: [AI Product, 0→1]          # used by the /work filter
tags: [AI Product, Fintech]         # shown as chips
featured: true                      # include on the home page
order: 1                            # sort order (lower first)
cover: /shots/your-shot.webp        # omit + coverKind: enterprise for the stylised dark panel
coverAlt: Description of the cover
coverUrl: your-app.vercel.app       # shown in the browser bar
# coverKind: enterprise             # render the anonymised outcomes panel instead of a screenshot
metrics:                            # 4 works best; first two appear on cards
  - value: "49/50"
    label: Eval cases passed
    note: Optional small note
links:
  - label: Live app
    href: https://example.com
    kind: primary                   # primary | live | download | code | link
  - label: PRD PDF
    href: /artifacts/your-prd.pdf
    kind: download
tldr:                               # 2–4 short paragraphs, numbered on the page
  - First paragraph.
  - Second paragraph.
decisions:                          # optional "Decisions & trade-offs" block
  - n: "01"
    title: The decision
    options:
      - label: Option not taken
        note: Why not
      - label: Option chosen
        note: Why it works
    chosen: Option chosen           # must match one option label exactly
    why: The reasoning, in a paragraph.
nonGoals:                           # optional dark "Explicit non-goals" panel
  - A thing you deliberately did not do
artifacts:                          # optional screenshots / documents gallery
  - src: /shots/your-shot.webp
    alt: Accessible description
    caption: Caption under the image
    url: your-app.vercel.app/page
anonymised: false                   # true shows "Client unnamed"
disclosure: Optional note in the spec card
---

## First section

Write the narrative here using standard Markdown / MDX. `##` headings become entries in
the sticky table of contents automatically (github-slugger ids).

> Blockquotes are styled as pull-quotes.

## Another section

- Lists, tables, inline `code`, links and **bold** all have styles in `lib/mdx.tsx`.
```

The case study page automatically renders: breadcrumb, spec card, cover, TL;DR, metrics,
sticky TOC, decisions, non-goals, MDX narrative, artifacts, and a "Next case study" link.

### Adding a teardown

Create `content/teardowns/<slug>.mdx`:

```mdx
---
product: Groww
category: Consumer fintech · India
title: Ownership without understanding
dek: One-sentence summary shown on cards and metadata.
verdict: The two-line verdict shown in the card and header.
date: "2026-12-22"                  # ISO date, used for sorting
readingTime: "6 min read"
diagram: groww                      # groww | cred | swiggy (illustrative concept UI)
featured: false
order: 1
tags: [Fintech, Retention, Trust]
snapshot:                           # 4 rows: core loop, what works, where it leaks, wedge to test
  - label: Core loop
    value: "..."
  - label: What works
    value: "..."
  - label: Where it leaks
    value: "..."
  - label: Wedge to test
    value: "..."
opportunities:                      # 3 ranked opportunities
  - n: "01"
    title: Opportunity title
    body: Why it matters.
    signal: The signal to watch before building more.
proposal:                           # the wedge you would ship
  title: Mini-PRD title
  promise: One-paragraph promise.
  steps:
    - title: Step one
      body: What you would do.
metrics:
  northStar:
    value: "45%"                   # a number CountUp can animate
    label: What the metric measures
    note: Optional note
  guardrails:                       # 2–4 guardrails
    - What must never get worse
---

## Why it works

Full analysis in Markdown / MDX. `##` headings become the side TOC.
```

The teardown page renders: breadcrumb, product/category/title/dek, verdict card, concept UI
diagram, snapshot grid, three opportunities, proposal steps, north-star metric + guardrails,
MDX analysis with TOC, next teardown link and Article JSON-LD. Concept interfaces are explicitly
labelled as illustrative design proposals, not screenshots of the live apps.

### Adding an essay

Create `content/thinking/<slug>.mdx`:

```mdx
---
title: Essay title
dek: One-sentence summary shown in lists and metadata.
type: Essay            # Essay | Teardown | Framework
date: "2026-12-18"     # ISO date, used for sorting and RSS
readingTime: "6 min read"
tags: [AI, Evals]
featured: false
---

Intro paragraphs, then `##` sections. Tables, blockquotes, ordered lists and links are styled.
```

The newest essay is featured on `/thinking`; all essays appear in `/rss.xml` and `/sitemap.xml`.
Update the `readingTime` by hand when you edit an essay.

### Adding images

Put screenshots in `public/shots/` (WebP recommended, ~1600–2000px wide) and reference them as
`/shots/filename.webp`. PDFs live in `public/artifacts/`. The résumé is `public/resume/Anirban-Panda-Resume.pdf`
— replace the file to update every "Download résumé" link on the site.

## Design system reference

Semantic tokens are declared in `app/globals.css` under `@theme inline` and switch with
`data-theme`:

| Token | Dark (default) | Light override | Use |
| --- | --- | --- | --- |
| `bg` (`paper`) | `#06080b` | `#f1f2ee` | Default page background |
| `bg-soft` (`paper-soft`) | `#0a0d12` | `#f8f8f5` | Subtle panel |
| `surface` | `#0e1218` | `#ffffff` | Cards and raised panels |
| `surface-2` | `#131922` | `#eceee8` | Nested surfaces |
| `fg` (`ink`) | `#f2f4ef` | `#0a0a0b` | Primary text, inverted chips |
| `muted` | `#8e97a6` | `#5c5f59` | Secondary text |
| `line` | `rgba(242,244,239,0.13)` | `#d5d8d0` | Hairlines |
| `deep` | `#04060a` | `#0a0a0b` | Dark bands |
| `on-deep` | `#f2f4ef` | `#f2f4ef` | Text on `deep` |
| `cobalt` | `#7382ff` | `#3542ff` | Primary accent, links, chosen decisions |
| `cobalt-deep` | `#3b4bf0` | `#2633e8` | Deeper accent / buttons |
| `lime` | `#d7ff3f` | `#d7ff3f` | Highlight, proof numbers, CTA band |

Custom utilities: `.mono-label`, `.hero-grid` (masked Swiss column guides drawn on `::before` so
content is never masked), `.blueprint-grid`, `.dot-grid`, `.glow-orb`, `.shimmer-text`, `.marquee`,
`.reveal` (entrance animation), `.card-lift`, `.underline-sweep`, `.reveal-on-scroll`,
`.scan-line`, plus reduced-motion and print rules. `ButtonLink`, `Chip`, `SectionHead`, `Container`,
`LiveDot` and `TextLink` live in `components/ui.tsx`; icons are inline SVGs in `components/icons.tsx`.

Interactive client components: `site-header.tsx` (mobile drawer + scroll progress), `theme-toggle.tsx`,
`hero-proof-deck.tsx` (auto-rotating product deck), `product-showcase.tsx`, `teardown-explorer.tsx`,
`work-browser.tsx`, `reveal.tsx`, `count-up.tsx`, `copy-email.tsx`.

## Deploying

Hosted on **Netlify** at the permanent URL **https://anirbanpanda.netlify.app** — this is the link
to put on the résumé. Because the whole site is a static export (`out/`), the same URL simply
updates in place on every deploy; it never changes as the portfolio evolves.

### How updates go live (automatic)

Every push to `main` triggers `.github/workflows/deploy.yml`, which:

1. installs dependencies (`npm ci`) and runs `npm run typecheck`,
2. runs `npm run build` with `NEXT_PUBLIC_SITE_URL=https://anirbanpanda.netlify.app`,
3. uploads `out/` to the Netlify site via `scripts/deploy-netlify.mjs` (Netlify zip-deploy API).

So the normal workflow is simply:

```bash
git add -A
git commit -m "Update case study copy"
git push origin main
```

…and the new version is live at the same URL a minute or two later. You can also trigger a
deploy manually from the GitHub **Actions** tab (`workflow_dispatch`). The workflow needs two
repository secrets (already configured):

| Secret | Value |
| --- | --- |
| `NETLIFY_AUTH_TOKEN` | Netlify personal access token |
| `NETLIFY_SITE_ID` | `24d2b555-8c9d-4d4c-ad35-18de118a1e7b` (site `anirbanpanda`) |

### Manual deploy (hotfix without waiting for CI)

```bash
npm run build
NETLIFY_AUTH_TOKEN=... NETLIFY_SITE_ID=24d2b555-8c9d-4d4c-ad35-18de118a1e7b node scripts/deploy-netlify.mjs
```

### Canonical URL and custom domains

`lib/site.ts` resolves the public URL in this order:

1. `NEXT_PUBLIC_SITE_URL` (pinned in the GitHub Actions workflow — build-time only)
2. Netlify `CONTEXT` / `DEPLOY_PRIME_URL` (per-deploy preview URLs)
3. Netlify `URL` (production)
4. Vercel production URL
5. `http://localhost:3310`

If you later attach a custom domain (e.g. `anirbanpanda.com`) in Netlify → Domain management,
update `NEXT_PUBLIC_SITE_URL` in `.github/workflows/deploy.yml` (and optionally keep the
`.netlify.app` URL as a redirect). Nothing else needs to change. Regenerate
`app/opengraph-image.png` (1200×630) if the branding changes.

### Netlify-injected `<head>` comment and React hydration

Netlify post-processes HTML on `*.netlify.app` and inserts a hosting-facts HTML comment directly
after `<meta charset>` in `<head>`. React 19 hydrates `<head>` node-for-node, so that extra comment
triggers a hydration mismatch (React error #418) and forces a full client re-render. `app/layout.tsx`
handles this without disabling hydration:

- the theme bootstrap is a blocking inline `<script>` at the top of `<body>` so a saved light theme
  applies before first paint (the default HTML is already dark);
- a `next/script` with `strategy="beforeInteractive"` runs via Next's bootstrap queue just before
  hydration, removes the Netlify comment node from `<head>`, and re-applies the saved theme;
- the root layout intentionally renders no manual `<head>` element, so Next's metadata hoisting is
  matched by attributes rather than fragile child positions.

If the site moves to a custom domain, Netlify stops injecting the comment and the cleanup is a no-op.

### Other hosts

The `out/` directory is self-contained static HTML/CSS/JS and can be served by any static host
(Cloudflare Pages, GitHub Pages, S3, Nginx). Build with `NEXT_PUBLIC_SITE_URL` set to the public
domain. Netlify response headers/caching live in `public/_headers`, which is copied into `out/`
as `_headers`; equivalent Netlify build settings are in `netlify.toml`.

## Notes on the anonymised case study

`content/work/enterprise-automation.mdx` deliberately omits the client name, system names and
ticket identifiers; it describes the programme, decisions and outcomes at a level appropriate
for a public portfolio. Metrics come from internal programme reporting. Edit
`anonymised` / `disclosure` in the frontmatter to adjust the label shown in the spec card.

## Project structure

```
app/
  layout.tsx            fonts, metadata, dark default + theme bootstrap + Netlify <head> cleanup, Person JSON-LD
  page.tsx              home (dark-first, interactive sections)
  globals.css           Tailwind 4 theme tokens + custom utilities
  icon.svg              favicon
  opengraph-image.png   static 1200×630 dark Open Graph image
  robots.ts, sitemap.ts, rss.xml/route.ts
  work/page.tsx         filterable index
  work/[slug]/page.tsx  case study template
  teardowns/page.tsx    teardown explorer + method + cards
  teardowns/[slug]/page.tsx
  thinking/page.tsx     essay index
  thinking/[slug]/page.tsx
  about/page.tsx
  not-found.tsx
.github/workflows/
  deploy.yml            build + deploy to Netlify on every push to main
scripts/
  deploy-netlify.mjs    dependency-free Netlify zip deploy script
components/             header/footer, cards, browser frame, enterprise panel, proof deck, showcase,
                        teardown diagram/explorer/card, reveal, count-up, marquee, theme toggle, UI
content/
  work/*.mdx            case studies (5)
  teardowns/*.mdx       product teardowns (3)
  thinking/*.mdx        essays (3)
lib/
  site.ts               profile facts, canonical URL resolution and page copy
  products.ts           live product showcase data
  content.ts            filesystem loader + frontmatter parsing (work, thinking, teardowns)
  format.ts             small shared formatters
  mdx.tsx               MDX compile + styled element map
netlify.toml            Netlify build settings (fallback if repo is linked in Netlify UI)
public/
  _headers              Netlify caching + security headers (copied to out/_headers)
  shots/                screenshots used in cards, covers and artifacts
  artifacts/            PRD PDFs
  resume/               résumé PDF
```
