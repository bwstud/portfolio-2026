# Link previews

## Why

Brian sends links to the site and to single case studies to recruiters and hiring managers, on LinkedIn, in Slack,
iMessage and email. Today every link unfurls as bare text. Each link should unfurl as a card that says, in a glance,
who he is or what the project achieved.

## Goals

- Every page people share has a preview card: title, one-line description and a 1200 × 630 image.
- Each case study (`/work/groom-lake`, `/work/blackbird`, `/work/mazlan-builder`) has its own card.
- Works on LinkedIn, Slack, iMessage, X and email clients that unfurl (Open Graph plus Twitter card tags).

## Non-goals

- Cards for each experiment. Experiments share the Experiments page's card.
- Images drawn on request.

## Anti-goals

- A second copy of `work.html` to keep in step.
- Anything that slows or changes the page for visitors.
- Generic "portfolio" art or full app screenshots used as decoration.

## Approaches

1. **A Vercel function (chosen by Brian).** `/work/:project` is rewritten to a function in `api/` that fetches
   `work.html`, puts that project's tags in its `<head>` and returns it. One source for the page.
2. A static page per project: three near-copies of a 2,700-line file that would drift apart.
3. Images generated on request with `@vercel/og`: needs packages and a build step the site doesn't have.

## Design

- **Static tags** in the `<head>` of `index.html`, `work.html`, `bio.html`, `experiments/index.html` and the
  design system page: `og:title`, `og:description`, `og:image` (absolute URL on brianwstudwell.com), `og:url`,
  `og:type`, `twitter:card` = `summary_large_image`, and `og:image:alt`.
- **The function** (`api/work.mjs`, no npm packages, like `api/xmas.mjs`): reads the project id, fetches
  `work.html` from the site itself, replaces the description, image, image alt and URL tags (meta and Open Graph/Twitter
  title) with that project's, and returns it with a short CDN cache. The page's `<title>` stays the Work page's: it is
  the visitor's tab, and the page's script doesn't reset it when a project closes (final review, 2026-12-10). An unknown id gets the page unchanged. `vercel.json`'s rewrite
  for `/work/:project` points at the function instead of `work.html`.
- **What each card says** (approved 2026-12-10: a short description, not an outcome):
  - Site: "Brian Studwell" / the tagline "Agents do the work. People own the outcome. I design the space in between."
  - Case study: "<Project>: <title> · Brian Studwell" / a short description of the project (Claude's wording, for
    Brian to correct):
    - Groom Lake: "A ground-up redesign of Ideagen's flagship EHSQ web app, with an agent-first design system."
    - Blackbird: "Three mobile safety apps unified into one, with an agent that shows its work."
    - Mazlan Builder: "Agentic configuration for enterprise safety software, with a person approving every change."
- **Images:** static PNGs in `images/og/` (one for the site, one per case study; Work, Bio and Experiments may share
  the site's). Drawn in the site's own look: Matte's dark ground, the project's name in Söhne Breit, a mono legend,
  and a frame from the project's own film in a recessed window. Mockups go to Brian before the final images are made.

## Left to the builder

- How the function reaches `work.html` (fetching from its own origin vs bundling the file), and the cache time.
- Testing: run the function locally and check the tags; after deploy, check with LinkedIn's Post Inspector and a
  Slack paste.
