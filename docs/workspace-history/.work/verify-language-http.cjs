const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = 'https://vietnamlawyers.ai';
(async () => {
  const results = [];
  const scenarios = [
    ['/', 'vi-VN,vi;q=0.9', '', 302, '/vi'],
    ['/', 'zh-CN,zh;q=0.9', '', 200, null],
    ['/', 'zh-TW', '', 200, null],
    ['/', 'en-US', '', 200, null],
    ['/', '', '', 200, null],
    ['/', 'vi', 'site_language=zh', 200, null],
    ['/', 'zh', 'site_language=vi', 302, '/vi'],
    ['/', 'zh;q=0.5,vi;q=0.9', '', 302, '/vi'],
    ['/', 'vi;q=0,zh;q=0.9', '', 200, null],
    ['/?lang=zh', 'vi', '', 200, null],
    ['/vi?lang=vi', 'zh', '', 200, null],
    ['/vi', 'zh', 'site_language=zh', 200, null],
    ['/services', 'vi', 'site_language=vi', 200, null],
    ['/vi/dich-vu', 'zh', '', 200, null],
    ['/?utm_source=language%20test', 'vi', '', 302, '/vi?utm_source=language%20test'],
  ];
  for (const [path, language, cookie, status, location] of scenarios) {
    const response = await fetch(origin + path, { redirect: 'manual', headers: { Accept: 'text/html', 'Accept-Language': language, Cookie: cookie } });
    assert.equal(response.status, status, path + ' ' + language + ' ' + cookie);
    assert.equal(response.headers.get('location'), location === null ? null : origin + location);
    if (path === '/' || path.includes('?lang=') || path.startsWith('/?')) {
      assert.equal(response.headers.get('cache-control'), 'private, no-store');
      assert.match(response.headers.get('vary'), /Accept-Language/i);
      assert.match(response.headers.get('vary'), /Cookie/i);
    }
    if (path.includes('?lang=')) assert.match(response.headers.get('set-cookie'), /HttpOnly; SameSite=Lax; Secure/);
    const html = await response.text();
    if (status === 200) assert.ok(html.includes(`<html lang="${path.startsWith('/vi') ? 'vi' : 'zh-CN'}"`));
    results.push({ path, language, cookie, status, location, cache: response.headers.get('cache-control'), vary: response.headers.get('vary'), cfCache: response.headers.get('cf-cache-status') });
  }
  const response = await fetch('https://www.vietnamlawyers.ai/?utm_source=test', { redirect: 'manual', headers: { 'Accept-Language': 'vi' } });
  assert.equal(response.status, 308);
  assert.equal(response.headers.get('location'), origin + '/?utm_source=test');
  results.push({ canonicalWww: 'pass', status: 308 });
  fs.writeFileSync('.work/language-feature-live-http.json', JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2));
  console.log(JSON.stringify({ passed: results.length }));
})().catch(error => { console.error(error); process.exitCode = 1; });
