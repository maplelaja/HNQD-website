import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
import {withGoogleTag} from '../worker/google-tag.ts';
const env={ASSETS:{fetch:async()=>new Response('',{status:404})}};
async function render(path){const r=await worker.fetch(new Request('https://vietnamlawyers.ai'+path),env,{waitUntil(){}});return {status:r.status,html:await r.text()}}
test('Google tag is early, once, and language keywords remain correct across existing public routes',async()=>{
 const sitemap=(await render('/sitemap.xml')).html;
 for(const m of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)){
 const p=new URL(m[1]).pathname,{status,html}=await render(p);assert.equal(status,200,p);const head=html.split('</head>')[0];assert.match(head,/<head><script id="hnqd-google-tag"/);assert.equal((head.match(/gtm\.js\?id=GTM-K68X9HM3/g)||[]).length,1,p);assert.match(head,/gtag\('js', new Date\(\)\)/);assert.match(head,new RegExp('name="keywords" content="[^"<>]*'+(p==='/vi'||p.startsWith('/vi/')?'luật sư Trung Quốc':'越南律师')));
 if(p==='/vi'||p.startsWith('/vi/'))assert.match(head,/bảo vệ quyền lợi tại Trung Quốc/);
 assert.ok(head.includes('<script defer src="https://www.pvuv.ai/f.js" data-site="GB4QpEHs" data-api="https://in.pvuv.ai"></script>'), p);
 assert.equal(html.split('https://www.pvuv.ai/f.js').length, 2, p);
 if(['/privacy','/vi/chinh-sach-bao-mat'].includes(p)) assert.ok(html.includes('PVUV.ai'), p);
 assert.equal(html.split('https://a7s.ai/js/a7s-privacy.js').length, 2, p);
 assert.equal(html.split('window.a7s=window.a7s||').length, 2, p);
 assert.ok(head.includes('<script>window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};</script><script defer data-site="s_4xqxo0b2" data-scroll-depth data-outbound-links data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-privacy.js"></script>'), p);
 if(['/privacy','/vi/chinh-sach-bao-mat'].includes(p)) assert.match(html,/A7s.{1,220}localStorage/);
 }
});
test('private editor, preview payloads, errors and non-HTML responses do not acquire tracking',async()=>{
 for(const [path,type,status]of [['/editor','text/html',200],['/editor/preview','text/html',200],['/editor/api/preview','application/json',200],['/missing','text/html',404],['/sitemap.xml','application/xml',200]]){const r=await withGoogleTag(new Response('<html><head></head><body>private</body></html>',{status,headers:{'content-type':type}}),new Request('https://vietnamlawyers.ai'+path));assert.doesNotMatch(await r.text(),/googletagmanager/);}
 const news=await withGoogleTag(new Response('<html><head></head><body>news</body></html>',{headers:{'content-type':'text/html'}}),new Request('https://vietnamlawyers.ai/news/article'));assert.match(await news.text(),/gtm\.js\?id=GTM-K68X9HM3/);
});
test('contact headline names both lawyers and the AI section has exactly the requested email action',async()=>{
 const {html}=await render('/contact');assert.match(html,/<h1>与陈金林、刘锋律师讨论您的越南事务<\/h1>/);
 const section=html.match(/<section[^>]*aria-labelledby="ai-legal-contact"[\s\S]*?<\/section>/)?.[0];assert.ok(section);assert.match(section,/与刘锋律师讨论您的AI法律解决方案/);assert.equal((section.match(/<a\b/g)||[]).length,1);assert.match(section,/href="mailto:Franc\.f\.LIU@Gmail\.com"/);assert.match(section,/>发送邮件<\/a>/);assert.doesNotMatch(section,/tel:|Zalo|WhatsApp/);
});
