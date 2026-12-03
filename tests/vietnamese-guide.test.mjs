import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import sanitizeHtml from 'sanitize-html';
import worker from '../dist/server/index.js';

const guide=JSON.parse(fs.readFileSync(new URL('../content/vietnamese-guide.json',import.meta.url),'utf8'));
const responses=new Map();
async function render(path) {
 if(!responses.has(path))responses.set(path,(async()=>{
  const r=await worker.fetch(new Request('https://hnqd-vietnam.test'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});
  return {status:r.status,html:await r.text()};
 })());
 return responses.get(path);
}
const plain=html=>sanitizeHtml(html,{allowedTags:[],allowedAttributes:{}}).replace(/\s+/g,' ').trim();

test('all 27 Vietnamese articles render complete reader text, truthful metadata and navigable sources',async()=>{
 assert.equal(guide.articles.length,27);assert.equal(guide.topics.length,7);
 const titles=new Set(),descriptions=new Set();
 const sitemap=(await render('/sitemap.xml')).html;
 for(const a of guide.articles){
  const path=`${guide.basePath}/${a.slug}`,{status,html}=await render(path);
  assert.equal(status,200,path);assert.match(html,/<html lang="vi"/);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1,path);
  assert.ok(html.includes(`href="https://vietnamlawyers.ai${path}"`));
  assert.ok(html.includes(`property="og:url" content="https://vietnamlawyers.ai${path}"`));
  assert.match(html,/property="og:type" content="article"/);assert.match(html,/property="og:locale" content="vi_VN"/);
  assert.doesNotMatch(html,/<meta[^>]+name="robots"[^>]+noindex/);assert.doesNotMatch(html,/hrefLang=/i);
  const body=html.match(/<div class="guide-body">([\s\S]*?)<\/div>/)?.[1];assert.ok(body,path);
  assert.equal(plain(body),plain(a.html),`Complete imported text: ${a.id}`);
  assert.doesNotMatch(plain(body),/[\u3400-\u9fff]/u);
  assert.doesNotMatch(body,/draft_for_law_firm_review|ZH_REVIEW|\.md["#]/);
  for(const t of a.toc)assert.ok(body.includes(`id="${t.id}"`),`${path}#${t.id}`);
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).flat();
  const schema=schemas.find(s=>s['@type']==='Article');assert.ok(schema,path);
  assert.equal(schema.inLanguage,'vi');assert.equal(schema.mainEntityOfPage['@id'],'https://vietnamlawyers.ai'+path);
  assert.deepEqual(schema.citation,a.citations);assert.equal(schema.datePublished,'2026-11-16');
  assert.equal(schema.publisher.name,'Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam');
  assert.deepEqual(schema.author.map(a=>a.url),['https://vietnamlawyers.ai/vi/chuyen-gia/feng-liu','https://vietnamlawyers.ai/vi/chuyen-gia/chen-jinlin']);
  assert.equal(schema.dateModified,'2026-11-25');
  assert.ok(html.includes('Mốc đối chiếu tài liệu: 16/11/2026'));
  if (!a.services.length) assert.match(html, /không có nghĩa công ty luật nhận mọi hồ sơ/);
  else assert.match(html, /Trao đổi nhu cầu pháp lý của doanh nghiệp/);
  assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'));
  assert.ok(sitemap.includes(path));assert.ok(html.includes('tel:+84978764010'));assert.ok(html.includes('Franc.f.LIU@gmail.com'));
  for(const m of body.matchAll(/href="(\/vi\/[^"#]*)(#[^"]*)?"/g)){
   const target=await render(m[1]);assert.equal(target.status,200,`${path} -> ${m[1]}`);
   if(m[2])assert.ok(target.html.includes(`id="${m[2].slice(1)}"`));
  }
  titles.add(a.title);descriptions.add(a.description);
 }
 assert.equal(titles.size,27);assert.equal(descriptions.size,27);
 assert.equal((await render(guide.basePath+'/not-an-article')).status,404);
});

test('guide hub and existing customer journeys make articles discoverable and services reciprocal',async()=>{
 const {status,html}=await render(guide.basePath);assert.equal(status,200);
 for(const a of guide.articles)assert.ok(html.includes(`${guide.basePath}/${a.slug}`));
 for(const t of guide.topics)assert.ok(html.includes(`id="${t.id}"`));
 assert.match(html,/"@type":"CollectionPage"/);assert.match(html,/"numberOfItems":27/);
 for(const route of ['/vi','/vi/goc-nhin'])assert.ok((await render(route)).html.includes(guide.basePath));
 for(const a of guide.articles)for(const service of a.services){
  const s=await render('/vi/dich-vu/'+service);assert.equal(s.status,200);
  assert.ok(s.html.includes(`${guide.basePath}/${a.slug}`),`Backlink from ${service} to ${a.id}`);
 }
 const map=(await render('/sitemap.xml')).html;
 assert.equal((map.match(/<loc>/g)||[]).length,155);
 assert.doesNotMatch(map,/\.md<|bilingual|ZH_REVIEW/);
});
