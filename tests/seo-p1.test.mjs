import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';

async function render(path) {
  const response = await worker.fetch(new Request(`https://vietnamlawyers.ai${path}`, { headers: { accept: 'text/html' } }),
    { ASSETS: { fetch: async () => new Response('', { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  return { status: response.status, html: await response.text() };
}
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1]));
const services = ['vietnam-company-establishment', 'vietnam-employment', 'vietnam-commercial-disputes'];

test('specific Chinese services have independent, discoverable task and contact journeys', async () => {
  const hub = (await render('/services')).html;
  const sitemap = (await render('/sitemap.xml')).html;
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.equal(urls.length, 161);
  assert.equal(new Set(urls).size, urls.length);
  for (const slug of services) {
    const route = `/services/${slug}`, { status, html } = await render(route);
    assert.equal(status, 200);
    assert.ok(hub.includes(`href="${route}"`));
    assert.ok(urls.includes(`https://vietnamlawyers.ai${route}`));
    assert.match(html, /<html lang="zh-CN"/);
    assert.ok(html.includes(`rel="canonical" href="https://vietnamlawyers.ai${route}"`));
    assert.doesNotMatch(html, /hrefLang=/i);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(schemas(html).some(s => s['@type'] === 'Service' && s.areaServed.name === 'Vietnam'));
    for (const text of ['可以提供哪些支持与交付', '企业可以先准备哪些信息', '由谁沟通与协同', 'href="/contact"', 'href="/professionals/chen-jinlin"']) assert.ok(html.includes(text), `${route}: ${text}`);
  }
  assert.equal((await render('/services/unpublished-service')).status, 404);
  assert.match(hub, /id="compliance-operations"/);
});

test('Chinese method article is represented once and short articles offer sources and next steps', async () => {
  const hub = (await render('/insights')).html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
  assert.equal((hub.match(/href="\/insights\/vietnam-data-compliance"/g) || []).length, 1);
  assert.doesNotMatch(hub, /优先上线|企业合规系列导读/);
  for (const slug of ['vietnam-data-compliance', 'vietnam-market-entry-decision-sequence', 'vietnam-foreign-investment-establishment', 'vietnam-foreign-employee-permit-residency', 'vietnam-internal-labor-regulations']) {
    const { html } = await render(`/insights/${slug}`);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
    assert.match(main, /官方来源与查阅说明/);
    assert.match(main, /href="https:\/\/(?:vanban|congbao|vbpl)/);
    assert.match(main, /href="\/services(?:\/|#)/);
    assert.match(main, /href="\/contact"/);
    const article = schemas(html).find(s => s['@type'] === 'Article');
    assert.ok(article.author && article.image && article.mainEntityOfPage);
    assert.equal(article.dateModified, '2026-11-21');
    assert.match(main, /原文核验/);
  }
});

test('series attribution follows confirmed authors while preserving the complete imported text', async () => {
  const collections = JSON.parse(fs.readFileSync(new URL('../content/legal-series.json', import.meta.url), 'utf8'));
  for (const collection of collections) for (const original of collection.articles) {
    const { html, status } = await render(`/insights/${collection.id}/${original.slug}`);
    assert.equal(status, 200);
    const article = schemas(html).find(s => s['@type'] === 'Article');
    assert.deepEqual(article.author.map(a => a.name), collection.id === 'vietnam-tax' ? ['刘锋律师'] : ['刘锋律师', '陈金林律师']);
    assert.ok(article.author.every(a => a.url.startsWith('https://vietnamlawyers.ai/professionals/')));
    assert.match(html, /页面更新日期不等于法律核验日期/);
    assert.ok(article.image.startsWith('https://vietnamlawyers.ai/'));
    assert.equal(article.datePublished, '2026-11-10');
    assert.equal(article.dateModified, '2026-11-25');
    const undecorated = html.replace(/ id="reading-section-\d+"/g, '').replace(/ tabindex="-1"/g, '');
    assert.ok(undecorated.includes(original.html), original.slug);
    assert.match(article.headline, /越南/);
    const toc = html.match(/<details class="series-toc">([\s\S]*?)<\/details>/)?.[1];
    if ((original.html.match(/<h2\b/g) || []).length > 1) {
      assert.ok(toc, original.slug);
      const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
      assert.equal(new Set(ids).size, ids.length, original.slug + ': duplicate anchors');
      for (const match of toc.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), original.slug + ': broken section link');
    }
  }
});

test('Vietnamese titles specify China and a Chinese-only profile is labelled before navigation', async () => {
  const team = (await render('/vi/doi-ngu')).html;
  assert.match(team, /href="\/professionals\/zhang-jianli"[^>]*>Xem hồ sơ bằng tiếng Trung/);
  for (const slug of ['xac-minh-doi-tac-trung-quoc', 'hop-dong-va-tham-quyen-ky']) {
    const { html } = await render(`/vi/cam-nang-trung-quoc/${slug}`);
    assert.match(html.match(/<title>(.*?)<\/title>/)?.[1] || '', /Trung Quốc/);
    const article = schemas(html).find(s => s['@type'] === 'Article');
    assert.equal(article.author.length, 2);
    assert.ok(html.includes(`>${article.headline}</h1>`));
    assert.match(html, /Mốc đối chiếu tài liệu: 16\/11\/2026/);
  }
});

test('contact actions precede office details and remain native links without requiring scripts', async () => {
  for (const [route, phone, email] of [['/contact', '+84978764010', 'chenjinlin001@126.com'], ['/vi/lien-he', '+84978764010', 'Franc.f.LIU@gmail.com']]) {
    const { html } = await render(route);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
    const phoneIndex = main.indexOf(`href="tel:${phone}"`);
    assert.ok(phoneIndex > 0 && phoneIndex < main.indexOf('Room S15'));
    assert.ok(main.indexOf(`href="mailto:${email}"`) < main.indexOf('Room S15'));
    assert.doesNotMatch(main, /<form\b|<input\b/);
  }
  const vi = (await render('/vi/lien-he')).html;
  assert.match(vi, /href="#zalo-contact"/);
  assert.match(vi, /id="zalo-contact"/);
  assert.match(vi, /\/images\/franc-liu-zalo.png/);
  const people = schemas(vi).find(s => s['@type'] === 'ContactPage').mainEntity;
  assert.equal(people.find(p => p.name === 'Trần Kim Lâm').telephone, '+84978764010');
  const liu = people.find(p => p.name === 'Franc Liu');
  assert.equal(liu.email, 'Franc.f.LIU@gmail.com');
  assert.equal(liu.telephone, undefined);
  const profile = schemas((await render('/vi/chuyen-gia/feng-liu')).html).find(s => s['@type'] === 'ProfilePage');
  assert.equal(profile.mainEntity.telephone, undefined);
});
