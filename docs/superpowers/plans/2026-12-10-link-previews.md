# Link Previews Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every shared page, and each case study's own address, unfurls as a card with a title, a short description and a 1200 × 630 image.

**Architecture:** Static Open Graph and Twitter tags in each page's `<head>`. `/work/:project` is rewritten to a Vercel function, `api/work.mjs`, that reads `work.html` from its own bundle, swaps the preview tags for that project's and returns the page. Images are static PNGs in `images/og/`.

**Tech Stack:** Plain HTML; a Vercel Function in ES modules with web-standard `Request`/`Response` and no npm packages (as `api/xmas.mjs`); `node --test` for tests.

**Spec:** `docs/superpowers/specs/2026-12-10-link-previews-design.md`

## Global Constraints

- No npm packages and no build step.
- Site origin for absolute URLs: `https://brianwstudwell.com`.
- Images are 1200 × 630 PNG, in `images/og/`: `site.png`, `groom-lake.png`, `blackbird.png`, `mazlan-builder.png`.
- Case-study titles: `Groom Lake: Refurbishing a Flagship · Brian Studwell`, `Blackbird: Putting AI in the Field · Brian Studwell`, `Mazlan Builder: Safely Speeding up Configuration · Brian Studwell`.
- Case-study descriptions (spec, Claude's wording for Brian to correct):
  - groom-lake: `A ground-up redesign of Ideagen's flagship EHSQ web app, with an agent-first design system.`
  - blackbird: `Three mobile safety apps unified into one, with an agent that shows its work.`
  - mazlan-builder: `Agentic configuration for enterprise safety software, with a person approving every change.`
- Nothing changes for a visitor: the function returns the same page apart from the `<head>` tags.

## Review Focus

- An unknown project id (`/work/nope`) returns the page unchanged with status 200, as the static rewrite did.
- A trailing slash (`/work/blackbird/`) gets Blackbird's card.
- Descriptions with an apostrophe or ampersand are HTML-escaped in attributes.
- Local dev (`tools/lab-server.mjs`) serves `/work/:project` through the same function, so it can be checked before deploy.
- `work.html`'s own `<title>`, `<meta name="description">` and `og:*` tags each appear once after the swap (no duplicates).

---

### Task 1: The project preview function

**Files:**
- Create: `api/work.mjs`
- Create: `tests/work-preview.test.mjs`
- Modify: `vercel.json` (rewrite `/work/:project` to `/api/work?project=:project`; `functions` entry `api/work.mjs` with `includeFiles: "work.html"`)
- Modify: `tools/lab-server.mjs:414` (route `/work/:project` through the function)

**Interfaces:**
- Produces: `export const PROJECTS: Record<string, { title: string, description: string, image: string, alt: string }>`; `export function withPreview(html: string, id: string): string`; `export async function GET(request: Request): Promise<Response>`.
- Consumes: the tag set Task 2 writes into `work.html` (`<title>`, `meta[name=description]`, `og:title`, `og:description`, `og:image`, `og:image:alt`, `og:url`, `twitter:title`, `twitter:description`, `twitter:image`).

- [ ] **Step 1: Write the failing tests** in `tests/work-preview.test.mjs` with `node:test`: `withPreview` on a fixture head (the Task 2 tag set) for `blackbird` puts Blackbird's title in `<title>`, `og:title` and `twitter:title`, its description in all three description tags, `https://brianwstudwell.com/images/og/blackbird.png` in both image tags and `https://brianwstudwell.com/work/blackbird` in `og:url`, and each tag occurs once; an unknown id returns the input unchanged; a description containing `'` and `&` is escaped (`&#39;`, `&amp;`); `GET` on `/api/work?project=blackbird/` returns 200, `text/html`, with Blackbird's `og:title`.
- [ ] **Step 2: Run** `node --test tests/` — expected FAIL (module not found).
- [ ] **Step 3: Implement `api/work.mjs`.** `GET` reads `work.html` with `readFile(new URL('../work.html', import.meta.url))`, trims slashes from `project`, and returns `withPreview` with `Content-Type: text/html; charset=utf-8` and `Cache-Control: public, max-age=0, s-maxage=3600, stale-while-revalidate=86400`. `withPreview` replaces each tag's `content` (and `<title>`'s text) by regex on its `property`/`name`.
- [ ] **Step 4: Run** `node --test tests/` — expected PASS.
- [ ] **Step 5: Wire up** `vercel.json` and `tools/lab-server.mjs`, then run the lab server and `curl -s localhost:<port>/work/mazlan-builder | grep og:title` — expected Mazlan's title.
- [ ] **Step 6: Commit** `Link previews: a function gives each case study its own card`.

### Task 2: Static tags on every page

**Files:** Modify the `<head>` of `index.html`, `work.html`, `bio.html`, `experiments/index.html`, `experiments/design-system/index.html`.

- [ ] **Step 1:** After each page's `<meta name="description">`, add `og:type` (`website`), `og:site_name` (`Brian Studwell`), `og:title` and `twitter:title` (the page's `<title>`), `og:description` and `twitter:description` (the page's description; Experiments gets `Interactive experiments in motion, sound and material by Brian Studwell.` as a new `<meta name="description">` too), `og:url` (the page's address), `og:image` and `twitter:image` (`https://brianwstudwell.com/images/og/site.png`), `og:image:width` 1200, `og:image:height` 630, `og:image:alt`, and `twitter:card` `summary_large_image`. Work's `<title>` and `og:title` become `Work · Brian Studwell`.
- [ ] **Step 2: Run** `node --test tests/` (the fixture matches `work.html`'s real head: add a test that reads `work.html` and checks `withPreview(real, 'groom-lake')` changes all ten tags) — expected PASS.
- [ ] **Step 3: Commit** `Link previews: Open Graph tags on every page`.

### Task 3: The images

**Files:** Create `images/og/site.png`, `groom-lake.png`, `blackbird.png`, `mazlan-builder.png`; a source page `tools/og/cards.html` (local only) that draws them at 1200 × 630 and is screenshotted.

- [ ] **Step 1:** Build `tools/og/cards.html` in the site's look (design-taste skill): Matte's dark ground and speckle, the project name in Söhne Breit, a mono legend, a frame from the project's own film poster in a recessed window. Screenshot mockups to the scratchpad and show Brian. **Checkpoint: wait for his approval of the look.**
- [ ] **Step 2:** Render the four PNGs at 1200 × 630 into `images/og/`; check each is under 600 KB.
- [ ] **Step 3: Commit** `Link previews: the card images`.

### Task 4: Verify after deploy

- [ ] After merge, check `https://brianwstudwell.com/work/blackbird` with `curl -s … | grep og:` and with LinkedIn's Post Inspector; paste a link in Slack. Record results in the work log.
