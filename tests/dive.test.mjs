// The /dive review copy (api/dive.mjs). Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { GET, INFLIGHT, route } from '../api/dive.mjs';

const page = async path => {
  const r = await GET(new Request(`https://example.test/api/dive?path=${encodeURIComponent(path)}`));
  return { status: r.status, robots: r.headers.get('x-robots-tag'), html: await r.text() };
};
const count = (s, needle) => s.split(needle).length - 1;
const head = html => html.slice(0, html.indexOf('</head>'));

test('the Inflight tag is exactly as given', () => {
  assert.equal(INFLIGHT, '<script src="https://inflight.co/widget.js" data-org="aius9qpt" data-path="/dive" async></script>');
});

test('routes', () => {
  assert.deepEqual(route('/dive'), { file: 'index.html' });
  assert.deepEqual(route('/dive/'), { file: 'index.html' });
  assert.deepEqual(route('/dive/work'), { file: 'work.html' });
  assert.deepEqual(route('/dive/work/'), { file: 'work.html' });
  assert.deepEqual(route('/dive/bio'), { file: 'bio.html' });
  assert.deepEqual(route('/dive/work/groom-lake'), { file: 'work.html', project: 'groom-lake' });
  assert.equal(route('/dive/work/nope'), null);
  assert.equal(route('/dive/nope'), null);
});

for (const path of ['/dive', '/dive/work', '/dive/work/blackbird', '/dive/bio']) {
  test(`${path}: one widget, noindex and a root base in the served head, and no way out to the public pages`, async () => {
    const { status, robots, html } = await page(path);
    assert.equal(status, 200);
    assert.equal(robots, 'noindex, nofollow');
    assert.equal(count(html, 'inflight.co'), 1);
    assert.ok(head(html).includes(INFLIGHT));
    assert.ok(head(html).includes('<meta name="robots" content="noindex, nofollow">'));
    assert.equal(count(html, '<base '), 1);
    assert.ok(html.includes('<base href="/">'));
    assert.ok(!html.includes('rel="canonical"'));
    for (const out of ['href="work.html', 'href="bio.html', 'href="./"', 'href="index.html', 'href="/"'])
      assert.ok(!html.replace('<base href="/">', '').includes(out), `${path} still links out with ${out}`);
  });
}

test('the work page keeps its project addresses under /dive', async () => {
  const { html } = await page('/dive/work/groom-lake');
  assert.ok(html.includes("'/dive/work/' + id"));
  assert.ok(html.includes('/^\\/dive\\/work\\/([^/]+)\\/?$/'));
  assert.ok(!html.includes("'/work/' + id"));
  assert.ok(!html.includes("'/work.html'"));
  assert.ok(html.includes('<title>Groom Lake · Brian Studwell</title>'));
  assert.ok(html.includes('href="/dive/work#blackbird"'));
});

test('an unknown address is a 404, still noindex', async () => {
  const { status, html } = await page('/dive/work/nope');
  assert.equal(status, 404);
  assert.ok(html.includes('noindex'));
});

test('the public pages are untouched: no widget, no noindex', async () => {
  for (const f of ['index.html', 'work.html', 'bio.html']) {
    const html = await readFile(new URL('../' + f, import.meta.url), 'utf8');
    assert.ok(!html.includes('inflight'), f);
    assert.ok(!html.includes('noindex'), f);
  }
});
