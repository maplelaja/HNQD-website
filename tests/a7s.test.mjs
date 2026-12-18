import test from 'node:test';
import assert from 'node:assert/strict';
import {withGoogleTag} from '../worker/google-tag.ts';

const origin = 'https://vietnamlawyers.ai';
const assets = {
  async fetch(request) {
    return new URL(request.url).pathname === '/llms.txt' ? new Response('example') : new Response('', {status: 404});
  },
};

test('A7s and PVUV share the public news head and stay out of private and non-document responses', async () => {
  const html = '<html><head></head><body></body></html>';
  for (const path of ['/news/post', '/vi/tin-tuc/post', '/editor', '/vi/editor', '/editor/api/preview',
    '/vi/editor/preview', '/missing', '/contact.rsc', '/sitemap.xml', 'https://preview.example/']) {
    const type = path.endsWith('.rsc') ? 'text/x-component' : path.endsWith('.xml') ? 'application/xml' : 'text/html';
    const response = new Response(html, {status: path === '/missing' ? 404 : 200, headers: {'Content-Type': type}});
    const result = await withGoogleTag(response, new Request(new URL(path, origin)));
    const body = await result.text();
    if (path.endsWith('/post')) {
      assert.match(body, /<head><script id="hnqd-google-tag".*window\.a7s=.*a7s-privacy\.js"><\/script><\/head>/);
      assert.ok(body.includes('<script defer src="https://www.pvuv.ai/f.js" data-site="GB4QpEHs" data-api="https://in.pvuv.ai"></script>'), path);
      assert.equal(body.split('https://www.pvuv.ai/f.js').length, 2, path);
    } else assert.doesNotMatch(body, /a7s|pvuv|GB4QpEHs/i, path);
  }
});

test('Cloudflare reporting runs in the background with masked URLs and fails safely', async t => {
  const pending = [], sent = [];
  const ctx = {waitUntil: promise => pending.push(promise)};
  const key = crypto.randomUUID();
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    sent.push({url, authorized: init.headers.Authorization === 'Bearer ' + key, event: JSON.parse(init.body).events[0]});
    throw new Error('simulated outage');
  });
  // vinext wraps the global fetch it captures at import time.
  const {default: worker} = await import('../dist/server/index.js');
  const crawler = async (path, {edge = true, ip = true, agent = 'GPTBot/1.2', enabled = true, headers = {}} = {}) => {
    const req = new Request(origin + path, {headers: {
      'User-Agent': agent, 'X-Forwarded-For': '192.0.2.3', Referer: 'https://example.org/private?code=discard',
      ...(ip && {'CF-Connecting-IP': '192.0.2.1'}), ...headers,
    }});
    if (edge) Object.defineProperty(req, 'cf', {value: {}});
    return worker.fetch(req, {ASSETS: assets, ...(enabled && {A7S_SECRET_KEY: key})}, ctx);
  };
  for (const opts of [{enabled: false}, {edge: false}, {ip: false}, {agent: 'Mozilla/5.0'}, {headers: {Purpose: 'prefetch'}}]) {
    await crawler('/contact', opts);
  }
  for (const path of ['/editor', '/vi/editor', '/editor/api/preview', '/not-a-page', '/favicon.png']) await crawler(path);
  assert.equal(sent.length, 0);
  const res = await crawler('/insights/vietnam-tax?token=discard#private');
  assert.equal(res.status, 200);
  assert.match(await res.text(), /a7s-privacy\.js/);
  assert.equal(res.headers.get('Content-Security-Policy'), "base-uri 'self'; object-src 'none'; frame-ancestors 'self'");
  assert.equal(res.headers.get('Content-Security-Policy-Report-Only').match(/https:\/\/a7s\.ai/g)?.length, 2);
  const reportOnly = res.headers.get('Content-Security-Policy-Report-Only');
  assert.ok(reportOnly.split(';').some(rule => rule.trim().startsWith('script-src ') && rule.includes('https://www.pvuv.ai')));
  assert.ok(reportOnly.split(';').some(rule => rule.trim().startsWith('connect-src ') && rule.includes('https://in.pvuv.ai')));
  for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt']) await crawler(path);
  await Promise.all(pending);
  assert.deepEqual(sent.map(x => x.event.u), ['/insights/:slug', '/robots.txt', '/sitemap.xml', '/llms.txt'].map(path => origin + path));
  for (const {url, authorized, event} of sent) {
    assert.equal(url, 'https://a7s.ai/api/collect');
    assert.ok(authorized);
    assert.equal(event.r, '');
    assert.equal(event.ip, '192.0.2.1');
    assert.equal(event.st, 200);
    assert.doesNotMatch(JSON.stringify(event), /discard|private/);
  }
});

test('approved consultation journeys have one declarative event per action with categorical properties only', async () => {
  const {default: worker} = await import('../dist/server/index.js');
  const routes = [
    ['/', 'zh', 'home_contact_click', ['hero', 'closing']],
    ['/vi', 'vi', 'home_contact_click', ['hero', 'closing']],
    ['/services', 'zh', 'service_contact_click', ['content', 'closing']],
    ['/vi/dich-vu', 'vi', 'service_contact_click', ['content']],
    ['/contact', 'zh', 'contact_click', ['phone', 'email', 'email', 'email', 'phone', 'phone']],
    ['/vi/lien-he', 'vi', 'contact_click', ['phone', 'email', 'zalo', 'phone', 'email', 'zalo']],
    ['/vi/chuyen-gia/feng-liu', 'vi', '', []],
  ];
  for (const [path, language, event, actions] of routes) {
    const res = await worker.fetch(new Request(origin + path), {ASSETS: assets}, {waitUntil() {}});
    assert.equal(res.status, 200, path);
    const html = await res.text();
    const links = html.match(/<a\b[^>]*\bdata-a7s-event="[^"]+"[^>]*>/g) ?? [];
    assert.equal(links.length, actions.length, path);
    assert.equal(html.match(/data-a7s-event="/g)?.length ?? 0, actions.length, path);
    for (const [i, link] of links.entries()) {
      const attributes = [...link.matchAll(/data-a7s-([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]);
      const expected = {event, 'prop-language': language};
      if (event === 'contact_click') {
        expected['prop-channel'] = actions[i];
        expected['prop-purpose'] = language === 'zh' && i === 2 ? 'ai_legal' : 'legal';
        assert.match(link, {phone: /href="tel:/, email: /href="mailto:/, zalo: /href="(#zalo-contact|\/images\/franc-liu-zalo.png)"/}[actions[i]]);
      } else {
        expected['prop-placement'] = actions[i];
        assert.ok(link.includes(language === 'zh' ? 'href="/contact"' : 'href="/vi/lien-he"'));
      }
      assert.deepEqual(Object.fromEntries(attributes), expected, path);
      assert.equal(attributes.length, Object.keys(expected).length);
    }
  }
});
