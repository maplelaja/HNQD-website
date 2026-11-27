import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const root=path.resolve('vietnamlawyers-site/.sites-checkout');
const require=createRequire(path.join(root,'package.json'));
const sanitizeHtml=require('sanitize-html');
const guide=JSON.parse(fs.readFileSync(path.join(root,'content/vietnamese-guide.json'),'utf8'));
const origin='https://vietnamlawyers.ai',checks=[];
const plain=s=>sanitizeHtml(s,{allowedTags:[],allowedAttributes:{}}).replace(/\s+/g,' ').trim();
async function check(route,expected=200,agent){
 const res=await fetch(origin+route,{headers:agent?{'user-agent':agent}:{},signal:AbortSignal.timeout(25000)}),html=await res.text();
 const item={route,status:res.status,expected,agent:agent||'default',failures:[]};
 if(res.status!==expected)item.failures.push('HTTP status');
 if(expected===200&&route.startsWith('/vi')){
  if(!html.includes('<html lang="vi"'))item.failures.push('Initial HTML language');
  if(!html.includes(`href="${origin}${route}"`))item.failures.push('Self canonical');
  if(/noindex/i.test(res.headers.get('x-robots-tag')||''))item.failures.push('noindex header');
  if(!html.includes('Franc.f.LIU@gmail.com'))item.failures.push('Vietnamese contact');
 }
 const a=guide.articles.find(a=>route===guide.basePath+'/'+a.slug);
 if(a){
  const body=html.match(/<div class="guide-body">([\s\S]*?)<\/div>/)?.[1]||'';
  if(plain(body)!==plain(a.html))item.failures.push('Complete source text');
  if(/[\u3400-\u9fff]/u.test(plain(body)))item.failures.push('Chinese reader text');
  if(!html.includes('"@type":"Article"'))item.failures.push('Article schema');
  if(!html.includes('"@type":"BreadcrumbList"'))item.failures.push('Breadcrumb schema');
  if((html.match(/<h1[ >]/g)||[]).length!==1)item.failures.push('Single H1');
 }
 if(route==='/sitemap.xml'){
  item.urlCount=(html.match(/<loc>/g)||[]).length;
  if(item.urlCount!==134)item.failures.push('Sitemap count');
  for(const a of guide.articles)if(!html.includes(guide.basePath+'/'+a.slug))item.failures.push('Missing '+a.id);
 }
 if(route==='/llms.txt'&&!html.includes(guide.basePath))item.failures.push('Guide index');
 if(route==='/robots.txt'&&!html.includes('OAI-SearchBot'))item.failures.push('Search bot rule');
 checks.push(item);return html;
}
const routes=[guide.basePath,...guide.articles.map(a=>guide.basePath+'/'+a.slug),'/vi','/vi/goc-nhin',...new Set(guide.articles.flatMap(a=>a.services).map(s=>'/vi/dich-vu/'+s)),'/sitemap.xml','/robots.txt','/llms.txt','/services/international-guarantees','/insights/vietnam-securities/chapter-01'];
let next=0;await Promise.all(Array.from({length:4},async()=>{while(next<routes.length){const route=routes[next++];await check(route);}}));
for(const route of [guide.basePath+'/not-an-article','/professionals/liao-xiaoying','/professionals/zhang-huange','/vi/chuyen-gia/liao-xiaoying','/vi/chuyen-gia/zhang-huange'])await check(route,404);
for(const agent of ['Googlebot','bingbot','OAI-SearchBot'])await check(guide.basePath+'/xac-minh-doi-tac-trung-quoc',200,agent);
const redirect=await fetch('https://www.vietnamlawyers.ai'+guide.basePath,{redirect:'manual',signal:AbortSignal.timeout(20000)});
const redirectOk=[301,308].includes(redirect.status)&&redirect.headers.get('location')===origin+guide.basePath;
const output=path.resolve('guide-publication-verification-2026-11-16/live');fs.mkdirSync(output,{recursive:true});
const failed=checks.filter(c=>c.failures.length);fs.writeFileSync(path.join(output,'http-checks.json'),JSON.stringify({checkedAt:new Date().toISOString(),checks,redirect:{status:redirect.status,location:redirect.headers.get('location'),ok:redirectOk}},null,2));
console.log(JSON.stringify({checks:checks.length,failed,redirectOk,sitemapCount:checks.find(c=>c.route==='/sitemap.xml').urlCount}));
if(failed.length||!redirectOk)process.exitCode=1;
