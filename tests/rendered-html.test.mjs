import assert from "node:assert/strict";
import test from "node:test";
import fs from 'node:fs';
const imageManifest = JSON.parse(fs.readFileSync(new URL('../lib/image-manifest.json', import.meta.url), 'utf8'));

const routes = [
  "/",
  "/about",
  "/services",
  "/team",
  "/professionals/chen-jinlin",
  "/professionals/zhang-jianli",
  "/professionals/feng-liu",
  "/vi",
  "/vi/gioi-thieu",
  "/vi/dich-vu",
  "/vi/doi-ngu",
  "/vi/goc-nhin",
  "/vi/lien-he",
  "/vi/chuyen-gia/chen-jinlin",
  "/vi/chuyen-gia/feng-liu",
  "/insights",
  "/insights/vietnam-market-entry-decision-sequence",
  "/insights/vietnam-data-compliance",
  "/insights/vietnam-foreign-investment-establishment",
  "/insights/vietnam-foreign-employee-permit-residency",
  "/insights/vietnam-internal-labor-regulations",
  "/contact",
];

let workerPromise;

test('audience-specific service pages are discoverable, indexable and accurately described', async () => {
  const slugs = ['tranh-chap-voi-cong-ty-trung-quoc','thu-hoi-cong-no-tai-trung-quoc','hop-dong-voi-doi-tac-trung-quoc','tham-tra-cong-ty-trung-quoc'];
  const sitemap = await (await render('/sitemap.xml')).text();
  const home = await (await render('/vi')).text();
  const hub = await (await render('/vi/dich-vu')).text();
  for (const slug of slugs) {
    const route = `/vi/dich-vu/${slug}`;
    const response = await render(route); assert.equal(response.status,200);
    const html=await response.text();
    assert.match(html, /<html lang="vi"/);
    assert.match(html, /Chuyển đến nội dung chính/);
    assert.ok(html.includes(`href="https://vietnamlawyers.ai${route}"`));
    assert.ok(html.includes(`property="og:url" content="https://vietnamlawyers.ai${route}"`));
    assert.match(html, /property="og:locale" content="vi_VN"/);
    assert.match(html, /"@type":"Service"/);
    assert.match(html, /Doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc/);
    assert.match(html, /Câu hỏi thường gặp/);
    assert.match(html, /Trung Quốc đại lục/);
    assert.ok(sitemap.includes(route));assert.ok(home.includes(route));assert.ok(hub.includes(route));
    assert.doesNotMatch(html, /rel="alternate"[^>]*hrefLang=/i);
  }
  assert.equal((await render('/vi/dich-vu/not-a-service')).status,404);
});

test('different service intents do not claim to be translations; entity profiles keep reciprocal alternates', async () => {
  for(const route of ['/','/vi','/services','/vi/dich-vu','/insights','/vi/goc-nhin','/contact','/vi/lien-he']) {
    const html=await (await render(route)).text();
    assert.doesNotMatch(html, /rel="alternate"[^>]*hrefLang=/i,route);
    assert.ok(html.includes(`property="og:url" content="https://vietnamlawyers.ai${route}"`),route);
  }
  for(const route of ['/professionals/chen-jinlin','/vi/chuyen-gia/chen-jinlin']) {
    const html=await (await render(route)).text();
    assert.match(html,/hrefLang="zh-CN" href="https:\/\/vietnamlawyers.ai\/professionals\/chen-jinlin"/);
    assert.match(html,/hrefLang="vi" href="https:\/\/vietnamlawyers.ai\/vi\/chuyen-gia\/chen-jinlin"/);
  }
  const article=await (await render('/insights/vietnam-securities/chapter-01')).text();
  assert.match(article,/property="og:url" content="https:\/\/vietnamlawyers.ai\/insights\/vietnam-securities\/chapter-01"/);
  assert.match(article,/property="og:image"/);
});

test('Vietnamese contact, Zalo and China network are localized',async()=>{
 for(const path of routes.filter(p=>p.startsWith('/vi'))){const html=await(await render(path)).text();assert.ok(html.includes('Franc.f.LIU@gmail.com'),path);assert.ok(html.includes('tel:+84396317185'),path);assert.ok(html.includes('Luật sư Phong'),path);assert.ok(!html.includes('chenjinlin001@126.com'),path);}
 for(const path of ['/vi/lien-he','/vi/chuyen-gia/feng-liu'])assert.ok((await(await render(path)).text()).includes('/images/franc-liu-zalo.png'));
 for(const path of ['/vi','/vi/gioi-thieu'])assert.ok((await(await render(path)).text()).includes('gần 500 hãng luật hợp tác'));
 const chinese=await(await render('/contact')).text();assert.ok(chinese.includes('chenjinlin001@126.com'));assert.ok(chinese.includes('mailto:Franc.f.LIU@Gmail.com'));
 assert.ok(fs.existsSync(new URL('../public/images/franc-liu-zalo.png',import.meta.url)));
});

test('Liu photograph is restored in both languages and alliance wording remains correct',async()=>{
 for(const path of ['/vi','/vi/doi-ngu','/vi/chuyen-gia/feng-liu']){const html=await(await render(path)).text();assert.ok(html.includes(imageManifest['/images/franc-liu-speaking.webp'].src));assert.ok(!html.includes('/images/liu-mark.svg'));}
 const profile=await(await render('/vi/chuyen-gia/feng-liu')).text();for(const text of ['15 năm','Đại học Bắc Kinh','University of Southern California','Amazon','Luật sư thành viên cao cấp'])assert.ok(profile.includes(text),text);
 for(const path of ['/vi','/vi/gioi-thieu']){const html=await(await render(path)).text();assert.ok(html.includes('WinGlobal Law Firm Alliance'));assert.ok(html.includes('memberOf'));}
 for(const route of ["/professionals/feng-liu","/team"]){const chinese=await(await render(route)).text();assert.ok(chinese.includes(imageManifest["/images/franc-liu-speaking.webp"].src));assert.ok(!chinese.includes("/images/liu-mark.svg"));}
});

test('bank service, restored profile and canonical identity are consistent', async()=>{
 const response=await render('/services/international-guarantees'); assert.equal(response.status,200);
 const html=await response.text();
 for(const word of ['谭海东','投标保函','履约保函','预付款保函','质量保修保函','FAQPage','BreadcrumbList','tan-haidong.jpg']) assert.ok(html.includes(word),word);
 assert.doesNotMatch(html,/1359|67亿元|500家|南京|性价比|保.*能如您愿/);
 for(const route of routes){const text=await(await render(route)).text();assert.doesNotMatch(text,/上海瀛东|Shanghai Winglobal Law Firm/);assert.match(text,/<link[^>]+rel="canonical"/);}
 const map=await(await render('/sitemap.xml')).text();assert.ok(map.includes('/services/international-guarantees'));
 for(const p of ['tan-haidong.jpg','tan-haidong-meeting.jpg','liu-mark.svg'])assert.ok(fs.existsSync(new URL('../public/images/'+p,import.meta.url)));
});

test('legal series render complete articles, navigation and sitemap entries',async()=>{
 const series=JSON.parse(fs.readFileSync(new URL('../content/legal-series.json',import.meta.url),'utf8'));
 const sitemap=await (await render('/sitemap.xml')).text();
 assert.equal(series.reduce((n,s)=>n+s.articles.length,0),77);
 for(const s of series){
  const listing=await render(`/insights/${s.id}`);assert.equal(listing.status,200);
  const listHtml=await listing.text();
  for(const a of s.articles){
   const route=`/insights/${s.id}/${a.slug}`;
   assert.ok(listHtml.includes(route));assert.ok(sitemap.includes(route));
   const response=await render(route);assert.equal(response.status,200,route);
   const html=await response.text();assert.ok(html.includes(a.title.replaceAll('&','&amp;')),route);
   assert.ok(html.includes('返回专栏目录'));assert.ok(html.includes('application/ld+json'));
   assert.doesNotMatch(a.html,/定稿前|C:\\Users|javascript:|<script/i);
   for(const m of a.html.matchAll(/src="(\/series-assets\/[^\"]+)"/g))assert.ok(fs.existsSync(new URL('../public'+m[1],import.meta.url)),m[1]);
  }
 }
 assert.equal((await render('/insights/vietnam-tax/not-a-chapter')).status,404);
});

async function getWorker() {
  if (!workerPromise) {
    const workerUrl = new URL("../dist/server/index.js", import.meta.url);
    workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
    workerPromise = import(workerUrl.href).then((module) => module.default);
  }
  return workerPromise;
}

async function render(path = "/") {
  const worker = await getWorker();
  return worker.fetch(
    new Request(`https://hnqd-vietnam.test${path}`, {
      headers: {
        accept: "text/html",
        host: "hnqd-vietnam.test",
        "x-forwarded-host": "hnqd-vietnam.test",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders every public HTML route", async () => {
  for (const route of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    assert.match(
      response.headers.get("content-type") ?? "",
      /^text\/html\b/i,
      route,
    );

    const html = await response.text();
    assert.match(html, new RegExp(`<html[^>]*lang="${route === '/vi' || route.startsWith('/vi/') ? 'vi' : 'zh-CN'}"`, 'i'), route);
    assert.match(html, /<title>.+?<\/title>/i, route);
    assert.match(html, /<h1[\s>]/i, route);
    assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i, route);
  }
});

test("homepage contains the finished brand, navigation, and social metadata", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.match(html, /越南和义观达律师事务所/);
  assert.match(html, /在越南的中国企业[\s\S]*身边的法律顾问/);
  assert.match(html, /专业服务/);
  assert.match(html, /陈金林律师/);
  assert.match(html, /预约事项研判/);
  assert.doesNotMatch(html, /HNQD \/ DECISION MAP/);
  assert.doesNotMatch(html, /获批设立并正式运营/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /https:\/\/vietnamlawyers\.ai\/images\/optimized\/share-[a-f0-9]+\.jpg/);
  assert.match(html, /application\/ld\+json/);
});

test("services follow the seven-module framework", async () => {
  const services = await (await render("/services")).text();
  for (const title of [
    "市场进入",
    "合规经营",
    "财税与经营优化",
    "企业信贷与融资IPO",
    "企业境外经营保险",
    "企业退出（含注销）",
    "跨境争议解决与维权",
  ]) {
    assert.match(services, new RegExp(title));
  }
});

test("content pages expose GEO and accessibility basics", async () => {
  for (const route of [
    "/",
    "/about",
    "/professionals/chen-jinlin",
    "/professionals/zhang-jianli",
    "/professionals/feng-liu",
    "/vi",
    "/insights/vietnam-market-entry-decision-sequence",
    "/insights/vietnam-data-compliance",
    "/insights/vietnam-foreign-investment-establishment",
    "/insights/vietnam-foreign-employee-permit-residency",
    "/insights/vietnam-internal-labor-regulations",
  ]) {
    const response = await render(route);
    const html = await response.text();
    const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);

    for (const image of images) {
      assert.match(image, /\balt="[^"]+"/i, `${route}: ${image}`);
    }

    assert.match(html, /<meta name="description" content="[^"]+"/i, route);
  }

  const person = await (await render("/professionals/feng-liu")).text();
  assert.match(person, /"name":"刘锋"/); assert.match(person, /"alternateName":\["Franc Liu"\]/);
  assert.ok(person.includes('"@id":"https://vietnamlawyers.ai/#organization"'));
  assert.match(person, /高级合伙人/);
  assert.match(person, /查看Amazon图书页面/);
  assert.match(person, /15年/);
  assert.doesNotMatch(person, /瀛东|Winglobal/);
  assert.doesNotMatch(person, /中文网站不把刘锋律师作为越南在地服务的主要负责人/);

  const chen = await (await render("/professionals/chen-jinlin")).text();
  assert.match(chen, /"alternateName":\["陈金林","Chen Jinlin"\]/);
  assert.match(chen, /中文和越南语/);

  const team = await (await render("/team")).text();
  assert.match(team, /理解中国企业，也理解在越南如何真正运行/);
  assert.doesNotMatch(team, /理解中国企业，也理解越南如何真正运行/);
  assert.match(team, /<h2>谭海东<\/h2>/);
  assert.match(team, /资深保函专家 · 融资高级顾问/);
  assert.match(team, /国际保函业务面向赴越及出海工程企业/);
  assert.ok(team.includes(imageManifest['/images/tan-haidong.jpg'].src));
  assert.match(team, /查看专家及国际保函业务介绍/);
  assert.doesNotMatch(team, /张黄娥律师、法学博士|廖晓颖博士|学术支持/);
  assert.doesNotMatch(team, /新增专业力量|张道德律师/);
  assert.ok(team.includes(imageManifest['/images/zhang-jianli-portrait.webp'].src));
  assert.ok(team.includes(imageManifest["/images/franc-liu-speaking.webp"].src));

  const vietnamese = await (await render("/vi")).text();
  assert.match(vietnamese, /Trần Kim Lâm/);
  assert.match(vietnamese, /Franc Liu/);
  assert.match(vietnamese, /Luật sư Trung Quốc cho doanh nghiệp và doanh nhân Việt Nam/);

  for (const route of routes) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /今创集团|Jinchuang|企业家的全球顾问/i, route);
  }

  const article = await (
    await render("/insights/vietnam-data-compliance")
  ).text();
  assert.match(article, /"@type":"Article"/);
  assert.match(article, /原文核验/);
  assert.match(article, /2026-07-24/);
  assert.match(article, /"dateModified":"2026-11-21"/);

  const foreignEmployee = await (
    await render("/insights/vietnam-foreign-employee-permit-residency")
  ).text();
  assert.match(foreignEmployee, /219\/2025\/NĐ-CP/);
  assert.match(foreignEmployee, /陈金林律师/);
  assert.doesNotMatch(foreignEmployee, /人民币|VND|越南盾|服务费|收费/);

  const laborRules = await (
    await render("/insights/vietnam-internal-labor-regulations")
  ).text();
  assert.match(laborRules, /45\/2019\/QH14/);
  assert.match(laborRules, /职场性骚扰防治/);
});

test("robots and sitemap routes are available", async () => {
  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  const robotsText = await robots.text();
  assert.match(robotsText, /OAI-SearchBot/);
  assert.match(
    robotsText,
    /https:\/\/vietnamlawyers\.ai\/sitemap\.xml/,
  );

  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assert.match(xml, /https:\/\/vietnamlawyers\.ai/);
  assert.doesNotMatch(xml, /localhost/);
  assert.match(xml, /\/professionals\/chen-jinlin/);
  assert.match(xml, /\/professionals\/zhang-jianli/);
  assert.match(xml, /\/professionals\/feng-liu/);
  assert.doesNotMatch(xml, /\/professionals\/(zhang-huange|liao-xiaoying)/);
  assert.doesNotMatch(xml, /zhang-daode/);
  assert.match(xml, /\/vi\/chuyen-gia\/chen-jinlin/);
  assert.doesNotMatch(xml, /\/vi\/chuyen-gia\/(zhang-huange|liao-xiaoying)/);
  assert.match(xml, /\/insights\/vietnam-data-compliance/);
  assert.match(xml, /\/insights\/vietnam-foreign-investment-establishment/);
  assert.match(xml, /\/insights\/vietnam-foreign-employee-permit-residency/);
  assert.match(xml, /\/insights\/vietnam-internal-labor-regulations/);
  assert.doesNotMatch(xml, /\/en(?:\/|<)/);
});

test("English firm routes remain deferred", async () => {
  assert.equal((await render("/en")).status, 404);
  assert.equal((await render("/en/professionals/feng-liu")).status, 404);
});

test("temporarily hidden academic profiles are not publicly accessible", async () => {
  for (const route of [
    "/professionals/liao-xiaoying",
    "/professionals/zhang-huange",
    "/vi/chuyen-gia/liao-xiaoying",
    "/vi/chuyen-gia/zhang-huange",
  ]) {
    assert.equal((await render(route)).status, 404, route);
  }
});

test("production entry points redirect once and preserve path and query", async () => {
  const worker = await getWorker();
  for (const origin of ['http://vietnamlawyers.ai', 'http://www.vietnamlawyers.ai', 'https://www.vietnamlawyers.ai']) {
    for (const path of ['/vi?source=a%20b', '/images/chen-jinlin-portrait.webp?version=1']) {
      const response = await worker.fetch(new Request(origin + path), {}, {});
      assert.equal(response.status, 308);
      assert.equal(response.headers.get('location'), 'https://vietnamlawyers.ai' + path);
    }
  }
});

test("security policy covers pages, errors and static assets without merging HTML and RSC caches", async () => {
  for (const path of ['/', '/vi', '/not-a-real-page']) {
    const response = await render(path);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    if (response.headers.get('content-type')?.includes('text/html')) {
      assert.match(response.headers.get('content-security-policy'), /object-src 'none'/);
      assert.match(response.headers.get('content-security-policy-report-only'), /script-src/);
    }
  }
  const worker = await getWorker();
  const response = await worker.fetch(new Request('https://vietnamlawyers.ai/images/optimized/test.webp'), {
    ASSETS: { fetch: async () => new Response('asset', { headers: { 'content-type': 'image/webp' } }) }
  }, {});
  assert.equal(await response.text(), 'asset');
  assert.equal(response.headers.get('strict-transport-security'), 'max-age=86400');
  assert.match(response.headers.get('cache-control'), /immutable/);
  assert.equal(response.headers.get('content-security-policy'), null);
});

test("homepage defers offscreen photos while profile hero photos remain eager", async () => {
  const html = await (await render('/')).text();
  assert.doesNotMatch(html, /<link[^>]+rel="preload"[^>]+as="image"/);
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  assert.equal(images.length, 3);
  for (const img of images) {
    assert.match(img, /loading="lazy"/);
    assert.match(img, /srcSet=/i);
    assert.match(img, /width="\d+"/);
    assert.match(img, /height="\d+"/);
  }
  const profile = await (await render('/professionals/chen-jinlin')).text();
  assert.match(profile, /<img[^>]+loading="eager"[^>]+fetchPriority="high"/i);
});
