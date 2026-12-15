import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';
import { bases, slugs } from '../lib/reflection-paths.ts';

const essays = JSON.parse(fs.readFileSync('content/reflections.json','utf8'));
const origin = 'https://vietnamlawyers.ai';
const live = process.env.HNQD_REFLECTIONS_LIVE === '1';

async function page(path, status = 200) {
  const request = new Request(origin + path, {headers:{accept:'text/html'}});
  const response = live ? await fetch(request) : await worker.fetch(request,
    {ASSETS:{fetch:async()=>new Response('', {status:404})}}, {waitUntil(){}});
  assert.equal(response.status,status,path);
  return response.text();
}

function plain(fragment) {
  return fragment.replace(/<[^>]+>/g,'').replaceAll('&quot;','"')
    .replaceAll('&#x27;',"'").replaceAll('&amp;','&');
}

test('published reflections: both indexes and full texts, reciprocal links, covers and author',async()=>{
  assert.deepEqual(essays.map(e=>e.slug),slugs);
  const map = await page('/sitemap.xml');
  for(const [lang,base] of Object.entries(bases)){
    const other = lang==='vi'?'zh':'vi';
    const index = await page(base);
    assert.ok(map.includes(origin+base+'</loc>'));
    assert.ok((await page(lang==='vi'?'/vi':'/')).includes('href="'+base+'"'));
    assert.ok(index.includes('href="'+bases[other]+'?lang='+other+'"'));
    for(const essay of essays){
      const route = base+'/'+essay.slug;
      const translation = bases[other]+'/'+essay.slug;
      const html = await page(route);
      assert.ok(map.includes(origin+route+'</loc>'));
      assert.ok(index.includes('href="'+route+'"'));
      assert.ok(html.includes('href="'+translation+'?lang='+other+'"'),route);
      assert.ok(html.includes('href="'+origin+translation+'"'));
      assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'));
      assert.ok(html.includes('<html lang="'+(lang==='vi'?'vi':'zh-CN')+'"'));
      const article = html.match(/<article\b[^>]*>([\s\S]*?)<nav/)[1];
      assert.ok(article.includes('栏杆拍遍'));
      const copy=essay[lang];
      assert.equal(plain(article.match(/<h1>(.*?)<\/h1>/)[1]),copy.title);
      if(copy.subtitle) assert.ok(article.includes(copy.subtitle));
      const body=article.split('class="essay-body">')[1];
      const actual=Array.from(body.matchAll(/<(p|h2|h3)>(.*?)<\/\1>/gs),m=>plain(m[2]));
      assert.deepEqual(actual,copy.blocks.map(b=>b.replace(/^#{2,3} /,'').replaceAll('**','')));
      assert.equal(actual.length,essay[other].blocks.length);
      assert.doesNotMatch(article,/C:\\Users|服务费|报价单|khách hàng nội bộ|<script/i);
      for(const width of [640,1440]){
        const src='/images/essay-'+essay.slug+'-'+width+'.webp';
        assert.ok(article.includes(src));
        const file=fs.readFileSync('public'+src);
        if(live && lang==='zh'){
          const response=await fetch(origin+src);
          assert.equal(response.status,200);
          assert.ok(file.equals(Buffer.from(await response.arrayBuffer())));
        }
      }
    }
    await page(base+'/missing-essay',404);
  }
});
