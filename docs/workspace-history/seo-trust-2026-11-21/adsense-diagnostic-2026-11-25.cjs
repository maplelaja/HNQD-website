const fs = require('node:fs');
const expected = 'google.com, pub-6597747524430001, DIRECT, f08c47fec0942fa0';
const origin = 'https://vietnamlawyers.ai';
async function inspect(url, userAgent = 'Mozilla/5.0', method = 'GET') {
  const chain = [];
  for (let i = 0; i < 6; i++) {
    const r = await fetch(url, {method, redirect:'manual', headers:{'User-Agent':userAgent}, signal:AbortSignal.timeout(25000)});
    chain.push({url, status:r.status, location:r.headers.get('location')});
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {url = new URL(r.headers.get('location'), url).href; continue;}
    const body = await r.text();
    return {userAgent,method,chain,status:r.status,type:r.headers.get('content-type'),body};
  }
  throw Error('Too many redirects');
}
(async () => {
  const ads = await Promise.all(['http://vietnamlawyers.ai/ads.txt',origin+'/ads.txt','http://www.vietnamlawyers.ai/ads.txt','https://www.vietnamlawyers.ai/ads.txt'].map(u=>inspect(u)));
  ads.push(...await Promise.all(['Mediapartners-Google','Googlebot','AdsBot-Google'].map(ua=>inspect(origin+'/ads.txt',ua))));
  ads.push(await inspect(origin+'/ads.txt','Mediapartners-Google','HEAD'));
  const robots = await inspect(origin+'/robots.txt','Mediapartners-Google');
  const pages = await Promise.all(['/','/vi','/contact','/news','/vi/tin-tuc','/editor'].map(async path=>{
    const r=await inspect(origin+path); const head=r.body.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||'';
    const scripts=[...head.matchAll(/<script\b[^>]*src=["']([^"']*adsbygoogle\.js[^"']*)["'][^>]*>/gi)].map(m=>m[1]);
    return {path,status:r.status,scripts,accountMeta:head.match(/<meta[^>]*name="google-adsense-account"[^>]*>/i)?.[0]||null,passed:r.status===200&&(path==='/editor'?scripts.length===0:scripts.length===1&&scripts[0].includes('client=ca-pub-6597747524430001'))};
  }));
  for(const a of ads) a.passed=a.status===200&&a.type?.includes('text/plain')&&(a.method==='HEAD'||a.body.trim()===expected);
  const report={checkedAt:new Date().toISOString(),clientDate:'2026-11-25',site:origin,publisher:'pub-6597747524430001',reportedRejection:'Check account information: The account details you entered are inaccurate or incomplete.',accountStatus:'Not approved per user screenshot; exact incorrect field not available.',scope:'Live public checks only. User-agent requests are simulated, not proof of Google crawl or account authorization.',ads,robots,pages,publicChecksPassed:ads.every(a=>a.passed)&&pages.every(p=>p.passed),websiteChangesRequired:false};
  fs.writeFileSync('vietnamlawyers-site/.sites-checkout/docs/adsense-diagnostic-2026-11-25.json',JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
  if(!report.publicChecksPassed) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
