import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../dist/server/index.js';

async function visit(path = '/', headers = {}, method = 'GET') {
  return worker.fetch(new Request(`https://vietnamlawyers.ai${path}`, {
    method, headers: { Accept: 'text/html', ...headers },
  }), { ASSETS: { fetch: async () => new Response('', { status: 404 }) } }, {
    waitUntil() {}, passThroughOnException() {},
  });
}

test('entry homepage negotiates supported languages, regional variants and weighted order', async () => {
  for (const [language, expected] of [
    ['vi-VN,vi;q=0.9,en;q=0.8', 'vi'], ['zh-CN,zh;q=0.9', 'zh'],
    ['zh-TW', 'zh'], ['zh-Hant-HK', 'zh'], ['VI-vn', 'vi'],
    ['zh;q=0.4,vi;q=0.9', 'vi'], ['vi;q=0.4,zh;q=0.9', 'zh'],
    ['vi;q=0.8,zh;q=0.8', 'vi'], ['en-US,en;q=0.9,vi;q=0.8', 'vi'],
    ['en-US,en;q=0.9', 'zh'], ['', 'zh'], ['vi;q=0,zh;q=0.8', 'zh'],
    ['vi;q=bad,zh;q=0.8', 'zh'], ['vi;q=1.1,zh;q=0.8', 'zh'], ['*', 'zh'],
  ]) {
    const response = await visit('/', { 'Accept-Language': language });
    assert.equal(response.status, expected === 'vi' ? 302 : 200, language);
    assert.equal(response.headers.get('set-cookie'), null, 'automatic selection must not persist a manual choice');
    if (expected === 'vi') assert.equal(response.headers.get('location'), 'https://vietnamlawyers.ai/vi');
    else assert.match(await response.text(), /<html lang="zh-CN"/);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
    assert.match(response.headers.get('vary'), /Accept-Language/);
    assert.match(response.headers.get('vary'), /Cookie/);
  }
});

test('saved manual language takes precedence over browser settings', async () => {
  for (const [cookie, language, status] of [
    ['site_language=zh', 'vi-VN', 200], ['site_language=vi', 'zh-CN', 302],
    ['other=1; site_language=zh; another=2', 'vi', 200],
    ['site_language=invalid', 'vi', 302], ['not_site_language=zh', 'vi', 302],
  ]) {
    const response = await visit('/', { Cookie: cookie, 'Accept-Language': language });
    assert.equal(response.status, status);
    await response.text();
  }
});

test('manual selection works immediately without cookies and stores only a bounded language preference', async () => {
  for (const [path, language, htmlLanguage] of [
    ['/?lang=zh', 'zh', 'zh-CN'], ['/vi?lang=vi', 'vi', 'vi'],
    ['/services?lang=zh', 'zh', 'zh-CN'], ['/vi/dich-vu?lang=vi', 'vi', 'vi'],
  ]) {
    const response = await visit(path, { 'Accept-Language': language === 'zh' ? 'vi' : 'zh', Cookie: `site_language=${language === 'zh' ? 'vi' : 'zh'}` });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('location'), null);
    assert.equal(response.headers.get('set-cookie'), `site_language=${language}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure`);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
    const html = await response.text();
    assert.ok(html.includes(`<html lang="${htmlLanguage}"`));
    assert.ok(html.includes(`rel="canonical" href="https://vietnamlawyers.ai${path.split('?')[0]}"`));
  }
});

test('deep links retain their requested language despite a conflicting preference', async () => {
  for (const path of ['/vi', '/vi/dich-vu', '/vi/chuyen-gia/feng-liu', '/services', '/professionals/chen-jinlin']) {
    const vi = path.startsWith('/vi');
    const response = await visit(path, { 'Accept-Language': vi ? 'zh-CN' : 'vi', Cookie: `site_language=${vi ? 'zh' : 'vi'}` });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('location'), null);
    assert.ok((await response.text()).includes(`<html lang="${vi ? 'vi' : 'zh-CN'}"`));
  }
});

test('temporary homepage redirect preserves campaigns and has a stable destination', async () => {
  const response = await visit('/?utm_source=test%20campaign&ref=123', { 'Accept-Language': 'vi' });
  assert.equal(response.status, 302);
  const destination = new URL(response.headers.get('location'));
  assert.equal(destination.pathname, '/vi');
  assert.equal(destination.searchParams.get('utm_source'), 'test campaign');
  assert.equal(destination.searchParams.get('ref'), '123');
  const final = await visit(destination.pathname + destination.search, { 'Accept-Language': 'vi' });
  assert.equal(final.status, 200);
  await final.text();
});

test('prefetch and RSC requests never change preferences or negotiate a page redirect', async () => {
  for (const headers of [{ RSC: '1', Accept: 'text/x-component' }, { 'Next-Router-Prefetch': '1' }, { Purpose: 'prefetch' }, { 'Sec-Purpose': 'prefetch' }]) {
    for (const path of ['/', '/?lang=vi']) {
      const response = await visit(path, { 'Accept-Language': 'vi', ...headers });
      assert.notEqual(response.status, 302);
      assert.equal(response.headers.get('set-cookie'), null);
      await response.text();
    }
  }
});

test('static assets and invalid choices do not store preferences; HEAD also negotiates', async () => {
  for (const path of ['/robots.txt?lang=vi', '/sitemap.xml?lang=vi', '/?lang=bogus', '/not-a-page?lang=zh']) {
    const response = await visit(path);
    assert.equal(response.headers.get('set-cookie'), null, path);
    await response.text();
  }
  assert.equal((await visit('/', { 'Accept-Language': 'vi' }, 'HEAD')).status, 302);
});

test('both navigation menus expose explicit language links without requiring JavaScript', async () => {
  const html = await (await visit('/services')).text();
  assert.equal([...html.matchAll(/href="\/services\?lang=zh"/g)].length, 2);
  assert.equal([...html.matchAll(/href="\/vi\/dich-vu\?lang=vi"/g)].length, 2);
});
