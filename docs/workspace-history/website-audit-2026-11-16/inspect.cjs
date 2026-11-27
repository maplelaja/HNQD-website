const fs = require('fs');
const path = require('path');
const base='https://vietnamlawyers.ai';
const out=__dirname;
const attrs=s=>Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map(m=>[m[1].toLowerCase(),m[2]]));
const tags=(s,t)=>[...s.matchAll(new RegExp('<'+t+'\\b[^>]*>','gi'))].map(m=>attrs(m[0]));
async function get(url) {
  const t=Date.now(); const r=await fetch(url,{signal:AbortSignal.timeout(25000)}); const body=await r.text();
  return {url,finalUrl:r.url,status:r.status,ms:Date.now()-t,headers:Object.fromEntries(r.headers),bytes:Buffer.byteLength(body),body};
}
(async()=>{
 const paths=['/','/about','/services','/team','/insights','/contact','/vi','/robots.txt','/sitemap.xml','/audit-nonexistent-20261116'];
 const all=[];
 for(let i=0;i<paths.length;i+=3) all.push(...await Promise.all(paths.slice(i,i+3).map(p=>get(base+p).catch(e=>({url:base+p,error:String(e)})))));
 const sitemap=all.find(p=>p.url.endsWith('/sitemap.xml'));
 const urls=[...new Set([...((sitemap?.body||'').matchAll(/<loc>(.*?)<\/loc>/g))].map(m=>m[1]))];
 const more=urls.filter(u=>u.startsWith(base)&&!all.some(p=>p.url===u));
 for(let i=0;i<Math.min(more.length,60);i+=3) all.push(...await Promise.all(more.slice(i,i+3).map(u=>get(u).catch(e=>({url:u,error:String(e)})))));
 const pages=all.map(p=>{
  if(!p.body)return p;
  fs.writeFileSync(path.join(out,(new URL(p.url).pathname.replace(/[^a-z0-9]/gi,'_')||'home')+'.txt'),p.body);
  const {body,...rest}=p;
  return {...rest,lang:tags(body,'html')[0]?.lang,title:body.match(/<title>(.*?)<\/title>/s)?.[1],h1:[...body.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map(m=>m[1]),meta:tags(body,'meta'),links:tags(body,'link'),anchors:tags(body,'a'),images:tags(body,'img'),forms:tags(body,'form'),inputs:tags(body,'input'),scripts:tags(body,'script'),jsonld:[...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>{try{return JSON.parse(m[1])}catch{return m[1]}}),bodyText:body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()};
 });
 fs.writeFileSync(path.join(out,'pages.json'),JSON.stringify(pages,null,2));
 const home=pages.find(p=>p.url===base+'/');
 const assets=[...new Set([...home.links.map(l=>l.href),...home.scripts.map(s=>s.src),...home.images.map(s=>s.src)].filter(u=>u?.startsWith('/assets/')||u?.startsWith('/images/')))];
 const results=[];
 for(const a of assets){const r=await fetch(base+a);const b=Buffer.from(await r.arrayBuffer());fs.writeFileSync(path.join(out,path.basename(a)),b);results.push({url:base+a,status:r.status,bytes:b.length,headers:Object.fromEntries(r.headers)});}
 fs.writeFileSync(path.join(out,'assets.json'),JSON.stringify(results,null,2));
 console.log(JSON.stringify({pages:pages.map(p=>({url:p.url,status:p.status,bytes:p.bytes,lang:p.lang,title:p.title,canonical:p.links?.filter(l=>l.rel==='canonical'),alternates:p.links?.filter(l=>l.rel==='alternate'),images:p.images?.length,forms:p.forms?.length})),assets:results.map(a=>({url:a.url,bytes:a.bytes,cache:a.headers['cache-control']}))},null,2));
})().catch(e=>{console.error(e);process.exit(1)});
