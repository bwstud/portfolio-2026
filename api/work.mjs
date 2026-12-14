/* A case study's own address (/work/groom-lake) serves work.html, and the project opens in the page's script. Link
   previews (LinkedIn, Slack, iMessage) don't run scripts, so this function hands them the same page with that
   project's card in its head: title, description, image and address. vercel.json rewrites /work/:project here and
   bundles work.html with it; tools/lab-server.mjs runs it locally. No npm packages: the site has no build step.
   An unknown project gets the page with a 404 status and noindex, so it isn't a second copy of /work.html. Tests: tests/work-preview.test.mjs */
import { readFile } from 'node:fs/promises';

const SITE = 'https://www.brianwstudwell.com';
const OG_VERSION = 2;   // raise it when the cards are re-rendered: unfurlers (LinkedIn above all) cache a card by its address

export const PROJECTS = {
  'groom-lake': {
    name: 'Groom Lake',
    title: 'Groom Lake: Refurbishing a Flagship · Brian Studwell',
    description: "A ground-up redesign of Ideagen's flagship EHSQ web app, with an agent-first design system.",
    alt: 'Groom Lake: Refurbishing a Flagship, a case study by Brian Studwell',
  },
  blackbird: {
    name: 'Blackbird',
    title: 'Blackbird: Putting AI in the Field · Brian Studwell',
    description: 'A plan and native prototype to unify three mobile safety apps, with an agent that shows its work.',
    alt: 'Blackbird: Putting AI in the Field, a case study by Brian Studwell',
  },
  'mazlan-builder': {
    name: 'Mazlan Builder',
    title: 'Mazlan Builder: Safely Speeding up Configuration · Brian Studwell',
    description: 'Agentic configuration for enterprise safety software, with a person approving every change.',
    alt: 'Mazlan Builder: Safely Speeding up Configuration, a case study by Brian Studwell',
  },
};
for (const [id, p] of Object.entries(PROJECTS)) { p.image = `${SITE}/images/og/${id}.png?v=${OG_VERSION}`; p.url = `${SITE}/work/${id}`; }

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;');

// Sets the content of <meta {attr}="{key}" content="…"> wherever it is in the head; a tag that isn't there is left out.
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key.replace(/[.:]/g, '\\$&')}"\\s+content=")[^"]*(")`);
  return html.replace(re, (_, a, b) => a + esc(value) + b);
}

export function withPreview(html, id) {
  const p = Object.hasOwn(PROJECTS, id) ? PROJECTS[id] : null;
  if (!p) return html.replace('</head>', '  <meta name="robots" content="noindex">\n</head>');
  // the tab names the project, as the page's script does once a sheet is open (and puts back when it closes)
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.name)} · Brian Studwell</title>`);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + p.url + b);
  out = setMeta(out, 'name', 'description', p.description);
  for (const [key, value] of [['og:title', p.title], ['og:description', p.description], ['og:url', p.url], ['og:image', p.image], ['og:image:alt', p.alt]])
    out = setMeta(out, 'property', key, value);
  for (const [key, value] of [['twitter:title', p.title], ['twitter:description', p.description], ['twitter:image', p.image]])
    out = setMeta(out, 'name', key, value);
  return out;
}

export async function GET(request) {
  const id = (new URL(request.url).searchParams.get('project') || '').replace(/^\/+|\/+$/g, '');
  const html = await readFile(new URL('../work.html', import.meta.url), 'utf8');
  return new Response(withPreview(html, id), {
    status: Object.hasOwn(PROJECTS, id) ? 200 : 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
export const HEAD = GET;   // link checkers and some unfurlers probe with HEAD; the static rewrite answered it
