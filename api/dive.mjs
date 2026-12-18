/* /dive: a review copy of the whole site for Dive Club's live review, with the Inflight widget in every page's head.
   It is the same site at a second address, not a copy: /dive/<path> is /<path>.
     - Assets (scripts, styles, pictures, video) are rewritten straight to the site's own files by vercel.json.
     - Pages come here. This reads the page as it is and hands it out with the Inflight script (scoped to /dive by its
       data-path) and noindex in the HTML source itself. A page asked for inside a frame (a lab framing the work page,
       Bio's bison) gets no script, so a framed page never shows a second widget.
   The pages' paths are relative, so a reviewer stays under /dive without any link being rewritten. The few that start
   from the site's root are moved: the work page's <base href="/"> and its project addresses (/work/<id>). The favicon
   and the experiments' /api/ calls keep their public addresses, which is harmless.
   A folder's page asked for without its slash is redirected to it, so its relative paths read from the folder.
   The public pages are untouched and never load the widget. Nothing links here, and there is no sitemap.
   tools/lab-server.mjs runs this locally. Tests: tests/dive.test.mjs */
import { readFile } from 'node:fs/promises';
import { withPreview, PROJECTS } from './work.mjs';

export const INFLIGHT = '<script src="https://inflight.co/widget.js" data-org="aius9qpt" data-path="/dive" async></script>';
const ROBOTS = '<meta name="robots" content="noindex, nofollow">';
const ROOT = new URL('../', import.meta.url);

// What .vercelignore keeps off the site: never served here either (locally they exist)
const PRIVATE = [/^experiments\/alternatives\//, /\/source\//, /^experiments\/domino-run\/saves\//, /^fonts\/Klim-Order-/];

// The work page's own script, which writes root addresses: [what it says, what /dive says instead]. Each must be
// found, so a change to the page that would quietly let a reviewer out of /dive fails the tests instead.
const WORK_SCRIPT = [
  ['<base href="/">', '<base href="/dive/">'],
  ['const PROJECT = /^\\/work\\/([^/]+)\\/?$/;', 'const PROJECT = /^\\/dive\\/work\\/([^/]+)\\/?$/;'],
  ["'/work/' + id", "'/dive/work/' + id"],
  ["'/work.html' + location.search", "'/dive/work.html' + location.search"],
];

function swap(html, pairs, page) {
  for (const [from, to] of pairs) {
    if (!html.includes(from)) throw new Error(`dive: ${page} no longer has ${from}`);
    html = html.split(from).join(to);
  }
  return html;
}

export function forReview(html, file, { framed = false } = {}) {
  let out = html.replace(/[ \t]*<link rel="canonical"[^>]*>\n?/g, '')   // a noindex page names no canonical
                .replace(/[ \t]*<meta name="robots"[^>]*>\n?/g, '');    // the labs' own; one is put back below
  const head = '\n  ' + ROBOTS + (framed ? '' : '\n  ' + INFLIGHT);
  if (/<meta charset=[^>]*>/i.test(out)) out = out.replace(/<meta charset=[^>]*>/i, m => m + head);
  else out = out.replace(/<head[^>]*>/i, m => m + head);
  if (file === 'work.html') out = swap(out, WORK_SCRIPT, file);
  return out;
}

/* Which page an address under /dive means:
     { file }                    serve this page
     { file, project }           the work page, opened at a case study
     { redirect }                a folder without its slash
     { asset }                   not a page: the site's own file (vercel.json does this before it gets here)
     null                        nothing here */
export function route(pathname) {
  if (!/^\/dive(\/|$)/.test(pathname)) return null;
  let rest;
  try { rest = decodeURIComponent(pathname.slice(5)); } catch { return null; }   // '' or '/…'
  if (rest === '') return { redirect: '/dive/' };
  if (rest.split('/').some(s => s === '..' || s === '.') || rest.includes('\\') || rest.includes('\0')) return null;
  const rel = rest.slice(1);                                                       // 'experiments/chladni/' etc.
  if (rel.startsWith('/')) return null;                                            // //…: would read from the disk's root
  if (PRIVATE.some(re => re.test(rel))) return null;
  const project = rel.match(/^work\/([^/]+)\/?$/);
  if (project) return Object.hasOwn(PROJECTS, project[1]) ? { file: 'work.html', project: project[1] } : null;
  if (rel === '' ) return { file: 'index.html' };
  if (rel === 'work' || rel === 'work/') return { file: 'work.html' };   // as the public site's /work and /bio
  if (rel === 'bio' || rel === 'bio/') return { file: 'bio.html' };
  if (rel === 'tinkering' || rel.startsWith('tinkering/')) return { redirect: '/dive/experiments/' + rel.slice(10) };
  if (rel.endsWith('.html')) return { file: rel };
  if (rel.endsWith('/')) return { file: rel + 'index.html' };
  if (/\.[A-Za-z0-9]+$/.test(rel.split('/').pop())) return { asset: '/' + rel };
  return { redirect: '/dive/' + rel + '/', folder: rel + '/index.html' };          // only if that folder has a page
}

const exists = async rel => { try { await readFile(new URL(rel, ROOT)); return true; } catch { return false; } };

export async function GET(request) {
  const url = new URL(request.url);
  const pathname = url.searchParams.get('path') ?? url.pathname;
  const search = new URLSearchParams(url.search); search.delete('path');
  const query = search.toString() ? '?' + search : '';
  const framed = request.headers.get('sec-fetch-dest') === 'iframe';
  const r = route(pathname);
  const headers = {
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'private, no-store',   // a framed page and an open one differ, so the CDN keeps neither
    'Vary': 'Sec-Fetch-Dest',
  };
  if (r && r.asset) return new Response(null, { status: 308, headers: { ...headers, Location: r.asset + query } });
  if (r && r.redirect && (!r.folder || await exists(r.folder)))
    return new Response(null, { status: 308, headers: { ...headers, Location: r.redirect + query } });

  let html = null, status = 200, file = r && r.file;
  if (file) { try { html = await readFile(new URL(file, ROOT), 'utf8'); } catch { html = null; } }
  if (html === null) { file = 'work.html'; html = await readFile(new URL(file, ROOT), 'utf8'); status = 404; }   // as the public site's unknown project
  if (r && r.project) html = withPreview(html, r.project);   // the project's tab title and card, as on its public address
  return new Response(forReview(html, file, { framed }), {
    status,
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}
export const HEAD = GET;
