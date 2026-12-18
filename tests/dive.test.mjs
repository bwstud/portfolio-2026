// The /dive review copy of the whole site (api/dive.mjs). Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { GET, INFLIGHT, route } from '../api/dive.mjs';

const get = (path, headers = {}) => GET(new Request(`https://example.test/api/dive?path=${encodeURIComponent(path)}`, { headers }));
const page = async (path, headers) => {
  const r = await get(path, headers);
  return { status: r.status, robots: r.headers.get('x-robots-tag'), location: r.headers.get('location'), html: await r.text() };
};
const count = (s, needle) => s.split(needle).length - 1;
const head = html => html.slice(0, html.indexOf('</head>'));

// every page the site ships: the root's, the cover's and the experiments' (less what .vercelignore keeps back)
async function pages() {
  const out = ['index.html', 'work.html', 'bio.html', 'cover/cymascope.html'];
  for (const e of await readdir(new URL('../experiments/', import.meta.url), { recursive: true }))
    if (e.endsWith('index.html') && !/(^|\/)(alternatives|source|saves|node_modules)\//.test(e)) out.push('experiments/' + e);
  return out;
}

test('the Inflight tag is exactly as given', () => {
  assert.equal(INFLIGHT, '<script src="https://inflight.co/widget.js" data-org="aius9qpt" data-path="/dive" async></script>');
});

test('routes', () => {
  assert.deepEqual(route('/dive'), { redirect: '/dive/' });
  assert.deepEqual(route('/dive/'), { file: 'index.html' });
  assert.deepEqual(route('/dive/work.html'), { file: 'work.html' });
  assert.deepEqual(route('/dive/work'), { file: 'work.html' });
  assert.deepEqual(route('/dive/bio'), { file: 'bio.html' });
  assert.deepEqual(route('/dive/work/groom-lake'), { file: 'work.html', project: 'groom-lake' });
  assert.deepEqual(route('/dive/experiments/'), { file: 'experiments/index.html' });
  assert.deepEqual(route('/dive/experiments/chladni/'), { file: 'experiments/chladni/index.html' });
  assert.deepEqual(route('/dive/experiments/chladni'), { redirect: '/dive/experiments/chladni/', folder: 'experiments/chladni/index.html' });
  assert.deepEqual(route('/dive/tinkering/chladni/'), { redirect: '/dive/experiments/chladni/' });
  assert.deepEqual(route('/dive/styles.css'), { asset: '/styles.css' });
  assert.equal(route('/dive/work/nope'), null);
  for (const bad of ['/dive/../.env.local', '/dive/%2e%2e/x.html', '/dive//etc/x.html', '/dive/experiments/alternatives/a/index.html', '/dive/experiments/taxidermy/source/x.html', '/diver'])
    assert.equal(route(bad), null, bad);
});

test('every page, under /dive: one widget, noindex, no canonical; framed, no widget', async () => {
  const all = await pages();
  assert.ok(all.length > 40, `found ${all.length} pages`);
  for (const f of all) {
    const path = '/dive/' + f;
    const { status, robots, html } = await page(path);
    assert.equal(status, 200, path);
    assert.equal(robots, 'noindex, nofollow', path);
    assert.equal(count(html, 'inflight.co'), 1, path);
    assert.ok(head(html).includes(INFLIGHT), path);
    assert.equal(count(html, 'name="robots"'), 1, path);
    assert.ok(head(html).includes('<meta name="robots" content="noindex, nofollow">'), path);
    assert.ok(!html.includes('rel="canonical"'), path);
    const framed = await page(path, { 'sec-fetch-dest': 'iframe' });
    assert.equal(count(framed.html, 'inflight.co'), 0, path + ' framed');
    assert.ok(framed.html.includes('noindex'), path + ' framed');
  }
});

test('no page leads out of /dive by a root address, other than the favicon and the APIs', async () => {
  for (const f of await pages()) {
    const { html } = await page('/dive/' + f);
    for (const m of html.matchAll(/(?:href|src|action)="(\/[^"]*)"/g))
      assert.ok(/^\/(dive\/|favicon\/|api\/)/.test(m[1]), `${f}: ${m[1]}`);
  }
});

test('the work page keeps its base and project addresses under /dive', async () => {
  const { html } = await page('/dive/work/groom-lake');
  assert.ok(html.includes('<base href="/dive/">'));
  assert.ok(html.includes("'/dive/work/' + id"));
  assert.ok(html.includes('/^\\/dive\\/work\\/([^/]+)\\/?$/'));
  assert.ok(html.includes("'/dive/work.html' + location.search"));
  assert.ok(!html.includes("'/work/' + id"));
  assert.ok(!html.includes("'/work.html'"));
  assert.ok(html.includes('<title>Groom Lake · Brian Studwell</title>'));
});

test('redirects keep the query; a folder with no page and an unknown address are 404s, still noindex', async () => {
  assert.equal((await page('/dive')).location, '/dive/');
  assert.equal((await page('/dive/experiments/chladni')).location, '/dive/experiments/chladni/');
  const r = await GET(new Request('https://example.test/api/dive?path=%2Fdive%2Fexperiments%2Fchladni&embed=1'));
  assert.equal(r.headers.get('location'), '/dive/experiments/chladni/?embed=1');
  for (const p of ['/dive/work/nope', '/dive/nope', '/dive/experiments/nope']) {
    const { status, html } = await page(p);
    assert.equal(status, 404, p);
    assert.ok(html.includes('noindex'), p);
  }
});

test('the public pages are untouched: no widget', async () => {
  for (const f of await pages()) {
    const html = await readFile(new URL('../' + f, import.meta.url), 'utf8');
    assert.ok(!html.includes('inflight'), f);
  }
});
