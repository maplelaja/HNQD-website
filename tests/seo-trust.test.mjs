import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';
const guide=JSON.parse(fs.readFileSync(new URL('../content/china-work-permit-vi.json',import.meta.url),'utf8'));
async function render(path){const r=await worker.fetch(new Request('https://vietnamlawyers.ai'+path),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){}});return{status:r.status,html:await r.text()};}
const schema=html=>[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1]));
test('trust and practical pages are indexed, have one heading and match their language',async()=>{
 for(const path of ['/credentials','/vi/thong-tin-phap-ly','/privacy','/terms','/vi/chinh-sach-bao-mat','/vi/dieu-khoan-su-dung','/resources','/resources/vietnam-employment-document-checklist','/resources/vietnam-contract-dispute-evidence']){
  const {status,html}=await render(path);assert.equal(status,200,path);assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);assert.equal((html.match(/rel="canonical"/g)||[]).length,1,path);assert.ok(html.includes(`href="https://vietnamlawyers.ai${path}"`),path);assert.match(html,new RegExp(`<html lang="${path.startsWith('/vi')?'vi':'zh-CN'}"`));
 }
 for(const path of ['/credentials','/vi/thong-tin-phap-ly']){const {html}=await render(path);for(const number of ['180/BTP/GP','44/TP/ĐKHĐ','780/BTP/GP','801/BTP/GP','13302200710906884','13101202210482220'])assert.ok(html.includes(number));assert.doesNotMatch(html,/private-credential-review|\.pdf["<]|passportNumber|birthDate/);}
 const {html}=await render('/privacy');assert.match(html,/Cloudflare/);assert.match(html,/site_language/);assert.match(html,/ca-pub-6597747524430001/);assert.match(html.split('</head>')[0], /<script[^>]+src="[^\"]*adsbygoogle/);assert.doesNotMatch(html,/<script[^>]+src="[^\"]*(?:gtag|googletagmanager)/);
 assert.equal(fs.readFileSync(new URL('../public/ads.txt',import.meta.url),'utf8').trim(),'google.com, pub-6597747524430001, DIRECT, f08c47fec0942fa0');
});
test('eight-part Vietnamese series preserves every imported block and table in SSR',async()=>{
 let tables=0;const map=(await render('/sitemap.xml')).html;const hub=(await render(guide.basePath)).html;
 assert.equal(guide.chapters.length,8);assert.match(hub,/19\/11\/2026/);assert.match(hub,/22\/11\/2026/);
 const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>');
 for(const chapter of guide.chapters){const path=guide.basePath+'/'+chapter.slug,{status,html}=await render(path);assert.equal(status,200);assert.ok(hub.includes(path));assert.ok(map.includes(path));assert.match(html,/<html lang="vi"/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1);assert.doesNotMatch(html,/hrefLang=/i);const plain=decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ');
 for(const block of chapter.blocks){if(block.type==='table'){tables++;assert.ok(html.includes('<caption>'));for(const row of block.rows)for(const cell of row)assert.ok(plain.includes(cell.replace(/\s+/g,' ')),path+': missing cell');}else assert.ok(plain.includes(block.text.replace(/\s+/g,' ')),path+': missing block');}
 const article=schema(html).find(x=>x['@type']==='Article');assert.equal(article.datePublished,'2026-11-22');assert.equal(article.author['@type'],'Organization');assert.ok(article.image);assert.ok(article.mainEntityOfPage.endsWith(path));}
 assert.equal(tables,8);assert.equal((await render(guide.basePath+'/unknown')).status,404);
 for(const route of ['/vi','/vi/goc-nhin'])assert.ok((await render(route)).html.includes(guide.basePath));
});
test('knowledge filters retain full server-rendered article directories',async()=>{
 const original=JSON.parse(fs.readFileSync(new URL('../content/legal-series.json',import.meta.url),'utf8'));
 for(const collection of original){const {html}=await render('/insights/'+collection.id);for(const a of collection.articles)assert.ok(html.includes('/insights/'+collection.id+'/'+a.slug));assert.match(html,/<noscript>/);assert.match(html,/id="series-query"/);assert.match(html,/id="series-topic"/);}
});
