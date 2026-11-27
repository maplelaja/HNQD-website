const { chromium } = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1112-611-0_26.1112.611.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.argv[2] || 'http://127.0.0.1:3006';
const output = process.argv[3] || '.work/language-feature-preview.json';
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = [];
  try {
    for (const locale of ['vi-VN', 'zh-CN', 'zh-TW', 'en-US']) {
      for (const mobile of [false, true]) {
        const context = await browser.newContext({ locale, viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 }, isMobile: mobile, hasTouch: mobile });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(base + '/', { waitUntil: 'networkidle' });
        assert.equal(new URL(page.url()).pathname, locale === 'vi-VN' ? '/vi' : '/');
        assert.equal(await page.locator('html').getAttribute('lang'), locale === 'vi-VN' ? 'vi' : 'zh-CN');
        assert.equal((await context.cookies()).filter(c => c.name === 'site_language').length, 0);
        for (const chosen of ['zh', 'vi']) {
          if (mobile) await page.locator('.mobile-menu summary').click();
          const selector = mobile ? '.mobile-language-nav' : '.language-nav';
          await Promise.all([
            page.waitForURL(url => url.searchParams.get('lang') === chosen),
            page.locator(`${selector} a[href$="lang=${chosen}"]`).click(),
          ]);
          await page.waitForLoadState('networkidle');
          assert.equal(await page.locator('html').getAttribute('lang'), chosen === 'zh' ? 'zh-CN' : 'vi');
          const cookie = (await context.cookies()).find(c => c.name === 'site_language');
          assert.equal(cookie.value, chosen);
          assert.equal(cookie.httpOnly, true);
          assert.equal(cookie.sameSite, 'Lax');
          if (base.startsWith('https')) assert.equal(cookie.secure, true);
          await page.goto(base + '/', { waitUntil: 'networkidle' });
          assert.equal(new URL(page.url()).pathname, chosen === 'vi' ? '/vi' : '/');
        }
        await page.goto(base + '/services', { waitUntil: 'networkidle' });
        assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
        if (mobile) await page.locator('.mobile-menu summary').click();
        await Promise.all([
          page.waitForURL(url => url.pathname === '/vi/dich-vu'),
          page.locator(`${mobile ? '.mobile-language-nav' : '.language-nav'} a[href$="lang=vi"]`).click(),
        ]);
        await page.waitForLoadState('networkidle');
        assert.equal(await page.locator('html').getAttribute('lang'), 'vi');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
        assert.deepEqual(errors, []);
        results.push({ locale, mobile, initialSelection: 'pass', manualBothWays: 'pass', savedChoice: 'pass', mappedServiceLink: 'pass', overflow: false, pageErrors: errors });
        await context.close();
      }
    }
    for (const mobile of [false, true]) {
      const context = await browser.newContext({ locale: 'vi-VN', javaScriptEnabled: false, viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 } });
      const page = await context.newPage();
      await page.goto(base + '/');
      assert.equal(new URL(page.url()).pathname, '/vi');
      if (mobile) await page.locator('.mobile-menu summary').click();
      await Promise.all([page.waitForURL(url => url.searchParams.get('lang') === 'zh'), page.locator(`${mobile ? '.mobile-language-nav' : '.language-nav'} a[href$="lang=zh"]`).click()]);
      assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
      await context.clearCookies();
      // Explicit links remain readable with no saved preference and no script.
      await page.goto(base + '/?lang=zh');
      assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
      results.push({ mobile, javaScriptEnabled: false, automaticAndManual: 'pass', explicitWithoutSavedCookie: 'pass' });
      await context.close();
    }
    fs.writeFileSync(output, JSON.stringify({ base, checkedAt: new Date().toISOString(), results }, null, 2));
    console.log(JSON.stringify({ base, passed: results.length, output }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
