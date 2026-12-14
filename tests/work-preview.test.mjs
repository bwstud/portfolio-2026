// Link previews: the function that gives each case study its own card (api/work.mjs). Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { withPreview, PROJECTS, GET } from '../api/work.mjs';

const head = `<head>
  <title>Work · Brian Studwell</title>
  <link rel="canonical" href="https://www.brianwstudwell.com/work.html">
  <meta name="description" content="Agents do the work.">
  <meta property="og:title" content="Work · Brian Studwell">
  <meta property="og:description" content="Agents do the work.">
  <meta property="og:url" content="https://www.brianwstudwell.com/work.html">
  <meta property="og:image" content="https://www.brianwstudwell.com/images/og/site.png">
  <meta property="og:image:alt" content="Site card">
  <meta name="twitter:title" content="Work · Brian Studwell">
  <meta name="twitter:description" content="Agents do the work.">
  <meta name="twitter:image" content="https://www.brianwstudwell.com/images/og/site.png">
</head><body>page</body>`;

const count = (s, needle) => s.split(needle).length - 1;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;');

test('a project gets its own title, description, image and address, each once', () => {
  const out = withPreview(head, 'blackbird');
  const p = PROJECTS.blackbird;
  assert.equal(p.title, 'Blackbird: Putting AI in the Field · Brian Studwell');
  assert.ok(out.includes('<title>Blackbird · Brian Studwell</title>'));   // the tab names the project, as the script does once the sheet is open
  assert.ok(out.includes('<link rel="canonical" href="https://www.brianwstudwell.com/work/blackbird">'));
  assert.equal(count(out, `content="${esc(p.title)}"`), 2);   // og:title, twitter:title
  assert.equal(count(out, `content="${esc(p.description)}"`), 3);   // description, og, twitter
  assert.equal(count(out, 'content="https://www.brianwstudwell.com/images/og/blackbird.png?v=2"'), 2);
  assert.ok(out.includes('property="og:url" content="https://www.brianwstudwell.com/work/blackbird"'));
  assert.equal(count(out, '<title>'), 1);
  assert.equal(count(out, 'property="og:title"'), 1);
  assert.ok(out.endsWith('<body>page</body>'));
});

test('an unknown project keeps the page but is marked noindex', () => {
  const out = withPreview(head, 'nope');
  assert.ok(out.includes('<meta name="robots" content="noindex">\n</head>'));
  assert.equal(out.replace('  <meta name="robots" content="noindex">\n', ''), head);
});

test('GET answers an unknown project with 404', async () => {
  const res = await GET(new Request('http://localhost/api/work?project=nonexistent'));
  assert.equal(res.status, 404);
});

test("apostrophes and ampersands are escaped", () => {
  const out = withPreview(head, 'groom-lake');
  assert.ok(PROJECTS['groom-lake'].description.includes("'"));
  assert.ok(out.includes('Ideagen&#39;s'));
  assert.ok(!out.includes("Ideagen's"));
});

test('GET serves the page with the project card, a trailing slash allowed', async () => {
  const res = await GET(new Request('http://localhost/api/work?project=blackbird/'));
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  const html = await res.text();
  assert.ok(html.includes('content="Blackbird: Putting AI in the Field · Brian Studwell"'));
});

test('HEAD is answered as GET is (link checkers and some unfurlers probe with it)', async () => {
  const { HEAD } = await import('../api/work.mjs');
  assert.equal(typeof HEAD, 'function');
  const res = await HEAD(new Request('http://localhost/api/work?project=groom-lake', { method: 'HEAD' }));
  assert.equal(res.status, 200);
});

test('vercel.json routes a project address with or without a trailing slash', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const sources = config.rewrites.filter(r => r.destination === '/api/work?project=:project').map(r => r.source);
  assert.deepEqual(sources.sort(), ['/work/:project', '/work/:project/']);
});

test("work.html's real head carries every tag the swap needs", async () => {
  const real = await readFile(new URL('../work.html', import.meta.url), 'utf8');
  const out = withPreview(real, 'groom-lake');
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt'])
    assert.equal(count(out, `property="${tag}"`), 1, tag);
  for (const tag of ['description', 'twitter:title', 'twitter:description', 'twitter:image'])
    assert.equal(count(out, `name="${tag}"`), 1, tag);
  assert.ok(out.includes('content="https://www.brianwstudwell.com/work/groom-lake"'));
  assert.equal(count(out, 'content="https://www.brianwstudwell.com/images/og/groom-lake.png?v=2"'), 2);
});
