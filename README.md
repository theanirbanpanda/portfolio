# Anirban Panda — Product Manager Portfolio

A design-forward, statically-rendered portfolio for **Anirban Panda**, Product Manager.
The thesis: _I work in the problem. I ship the solution._

- **Live URL:** set via `NEXT_PUBLIC_SITE_URL` after deploying
- **Source:** https://github.com/theanirbanpanda/portfolio

## What's inside

| Route | What it is |
| --- | --- |
| `/` | Hero thesis, proof metrics, live products, selected work, operating principles, toolkit, latest thinking, FAQ, contact |
| `/work` | Filterable index of case studies by theme |
| `/work/[slug]` | Case study template — spec card, TL;DR, decisions & trade-offs, explicit non-goals, narrative, artifacts, next case |
| `/thinking` | Essays and field notes |
| `/thinking/[slug]` | Essay with generated table of contents |
| `/about` | Full story, experience, operating manual, toolkit, education & certifications |
| `/resume/Anirban-Panda-Resume.pdf` | Résumé download |
| `/artifacts/*.pdf` | PRD documents linked from case studies |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO and syndication |

**Case studies**

1. **NiveshLens** — AI-native financial intelligence (live product + public eval report)
2. **Margsutra** — safety-first expedition management (live demo)
3. **Access at enterprise scale** — anonymised Fortune 50 workflow automation programme

**Essays**

1. _No quote, no bullet_ — what building NiveshLens taught me about AI features in decisions people can't afford to get wrong
2. _Design for the signal drop_ — Margsutra and designing for the moment the network disappears
3. _300 tickets a month is a product problem_ — prioritisation, ambiguity and enterprise automation

## Stack

- **Next.js 16** (App Router, React 19, Turbopack) — static prerender for every route
- **TypeScript** (strict)
- **Tailwind CSS 4** with design tokens in `app/globals.css`
- **MDX** via `@mdx-js/mdx` + `remark-gfm` + `rehype-slug`; frontmatter parsed with `yaml`
- **next/font** — Bricolage Grotesque (display), Instrument Sans (body), JetBrains Mono (labels)
- No database, no CMS, no client-side data fetching. Content is version-controlled MDX.

## Visual direction: "Cobalt Grid / Swiss Signal"

Cool off-white paper (`#F2F3EF`), ink black (`#0A0A0B`), electric cobalt (`#1F2BFF`) as the
primary accent, acid lime (`#D6FF3D`) reserved for dark sections. Hairline 1px borders, oversized
Bricolage display type, numbered mono labels (`01 / SELECTED WORK`), a Swiss column grid behind
heroes, and zero border-radius. Sections alternate paper, ink, white and one full cobalt CTA band
so the page reads as a sequence of statements rather than a stack of cards.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all routes prerendered)
npm run start      # serve production build
npm run typecheck  # tsc --noEmit
```

Requires Node 20+.

## Editing content

### Profile facts, toolkit, FAQ, principles

Edit `lib/site.ts` — name, email, links, availability, proof metrics, spec sheet, principles,
toolkit groups, FAQ, education and certifications all live there.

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

Tokens are declared in `app/globals.css` under `@theme inline`:

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F2F3EF` | Default page background |
| `paper-soft` | `#FBFBF8` | Subtle panel |
| `ink` | `#0A0A0B` | Text, dark bands, buttons |
| `cobalt` | `#1F2BFF` | Primary accent, links, chosen decisions |
| `cobalt-deep` | `#1420D6` | Deeper accent |
| `lime` | `#D7FF3F` | Accent on dark sections only |
| `muted` | `#5C5F59` | Secondary text |
| `line` | `#D5D8D0` | Hairlines |

Custom utilities/components: `.mono-label`, `.hero-grid` (Swiss column guides), `.ink-grid`
(blueprint grid for the anonymised enterprise panel), `.reveal` (entrance animation, disabled
under `prefers-reduced-motion`). `ButtonLink`, `Chip`, `SectionHead`, `Container`, `LiveDot` and
`TextLink` live in `components/ui.tsx`; icons are inline SVGs in `components/icons.tsx`.

## Deploying

The site is fully static and works on any Node host.

### Vercel (recommended)

1. Import `theanirbanpanda/portfolio` at [vercel.com/new](https://vercel.com/new) — zero config needed.
2. In **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (e.g. `https://anirbanpanda.vercel.app`
   or a custom domain) and redeploy. This drives canonical URLs, Open Graph, sitemap and RSS.
3. If you deploy without setting it, the site falls back to Vercel's production URL automatically
   (`VERCEL_PROJECT_PRODUCTION_URL`), so links still resolve on the `.vercel.app` domain.

### Anywhere else

```bash
npm run build
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run start
```

Or host the static output from `.next` behind any Node server. Set `NEXT_PUBLIC_SITE_URL` at
**build time** so the metadata, sitemap, RSS and OG image use the right domain.

## Notes on the anonymised case study

`content/work/enterprise-automation.mdx` deliberately omits the client name, system names and
ticket identifiers; it describes the programme, decisions and outcomes at a level appropriate
for a public portfolio. Metrics come from internal programme reporting. Edit
`anonymised` / `disclosure` in the frontmatter to adjust the label shown in the spec card.

## Project structure

```
app/
  layout.tsx            fonts, metadata, Person JSON-LD, header/footer
  page.tsx              home
  globals.css           Tailwind 4 theme tokens + custom utilities
  icon.svg              favicon
  opengraph-image.tsx   generated 1200×630 OG image
  robots.ts, sitemap.ts, rss.xml/route.ts
  work/page.tsx         filterable index
  work/[slug]/page.tsx  case study template
  thinking/page.tsx     essay index
  thinking/[slug]/page.tsx
  about/page.tsx
  not-found.tsx
components/             header, footer, work cards, browser frame, enterprise panel, UI primitives
content/
  work/*.mdx            case studies
  thinking/*.mdx        essays
lib/
  site.ts               profile facts and page copy
  content.ts            filesystem loader + frontmatter parsing
  format.ts             small shared formatters
  mdx.tsx               MDX compile + styled element map
public/
  shots/                screenshots used in cards, covers and artifacts
  artifacts/            PRD PDFs
  resume/               résumé PDF
```
