/* /dive: a review-only copy of the portfolio for Dive Club's live review, with the Inflight widget in its head.
   It is the same pages, not a copy of them: this function reads index.html, work.html and bio.html as they are and
   hands them out with
     - the Inflight script (scoped to /dive by its data-path) and noindex, in the HTML source itself;
     - <base href="/">, so the pages' relative paths (styles.css, cover/…) still read from the site's root;
     - their links between pages, and the work page's project addresses (/work/<id>), moved under /dive, so a reviewer
       stays inside the review: /dive, /dive/work, /dive/work/<id>, /dive/bio.
   The public pages are untouched and never load the widget. Nothing links here, and there is no sitemap.
   vercel.json rewrites /dive… here and bundles the three pages; tools/lab-server.mjs runs it locally.
   Tests: tests/dive.test.mjs */
import { readFile } from 'node:fs/promises';
import { withPreview, PROJECTS } from './work.mjs';

export const INFLIGHT = '<script src="https://inflight.co/widget.js" data-org="aius9qpt" data-path="/dive" async></script>';

const PAGES = { '': 'index.html', work: 'work.html', bio: 'bio.html' };

// Each is [what the page says, what /dive says instead]. Every one must be found, so a change to a page that
// would quietly let a link out of /dive fails the tests instead.
const LINKS = [
  ['href="work.html', 'href="/dive/work'],   // work.html, work.html#groom-lake, work.html#main
  ['href="bio.html', 'href="/dive/bio'],
  ['href="./"', 'href="/dive"'],             // the Controls menu's Chladni sand cover
];
const WORK_SCRIPT = [
  ['a[href^="work.html#"]', 'a[href^="/dive/work#"]'],          // a link in a sheet to a record on the page
  ['const PROJECT = /^\\/work\\/([^/]+)\\/?$/;', 'const PROJECT = /^\\/dive\\/work\\/([^/]+)\\/?$/;'],
  ["'/work/' + id", "'/dive/work/' + id"],
  ["'/work.html' + location.search", "'/dive/work' + location.search"],
];

function swap(html, pairs, page) {
  for (const [from, to] of pairs) {
    if (!html.includes(from)) throw new Error(`dive: ${page} no longer has ${from}`);
    html = html.split(from).join(to);
  }
  return html;
}

export function forReview(html, page) {
  let out = html.replace(/\s*<link rel="canonical"[^>]*>/, '');   // a noindex page names no canonical
  const head = [
    /<base\s/.test(out) ? null : '<base href="/">',
    '<meta name="robots" content="noindex, nofollow">',
    INFLIGHT,
  ].filter(Boolean).map(s => '\n  ' + s).join('');
  out = out.replace(/<meta charset="utf-8">/i, m => m + head);
  out = swap(out, LINKS.filter(([from]) => page !== 'index.html' || from === 'href="work.html'), page);
  if (page === 'work.html') out = swap(out, WORK_SCRIPT, page);
  return out;
}

// /dive → '', /dive/work → 'work', /dive/work/blackbird → 'work' + 'blackbird', /dive/bio → 'bio'
export function route(pathname) {
  const parts = pathname.replace(/^\/dive\/?|\/+$/g, '').split('/').filter(Boolean);
  if (parts.length === 0) return { file: PAGES[''] };
  if (parts.length === 1 && Object.hasOwn(PAGES, parts[0])) return { file: PAGES[parts[0]] };
  if (parts.length === 2 && parts[0] === 'work' && Object.hasOwn(PROJECTS, parts[1])) return { file: PAGES.work, project: parts[1] };
  return null;
}

export async function GET(request) {
  const url = new URL(request.url);
  const r = route(url.searchParams.get('path') ?? url.pathname);
  const file = r ? r.file : PAGES.work;   // an address that isn't here: the work page, as a 404
  let html = await readFile(new URL('../' + file, import.meta.url), 'utf8');
  if (r && r.project) html = withPreview(html, r.project);   // the project's tab title and card, as on its public address
  return new Response(forReview(html, file), {
    status: r ? 200 : 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600',
    },
  });
}
export const HEAD = GET;
