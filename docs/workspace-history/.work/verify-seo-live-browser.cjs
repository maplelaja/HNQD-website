const fs=require('fs');const path=require('path');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1112-611-0_26.1112.611.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
(async()=>{
 const out=path.resolve(__dirname,'../seo-geo-live-verification-2026-11-16');fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});const results=[];
 try{
  for(const route of ['/','/services','/vi','/vi/dich-vu','/vi/lien-he','/vi/dich-vu/tranh-chap-voi-cong-ty-trung-quoc','/vi/dich-vu/thu-hoi-cong-no-tai-trung-quoc','/services/international-guarantees']){
   const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));const bad=[];p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
   await p.goto('https://vietnamlawyers.ai'+route,{waitUntil:'networkidle'});const sizes=[];
   for(const width of [1440,390,320]){await p.setViewportSize({width,height:900});await p.evaluate(()=>new Promise(requestAnimationFrame));sizes.push(await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth})));if((route==='/'||route==='/vi'||route.includes('tranh-chap-voi'))&&(width===1440||width===390))await p.screenshot({path:path.join(out,(route==='/'?'zh-home':route==='/vi'?'vi-home':'vi-disputes')+'-'+width+'.png')});}
   const meta=await p.evaluate(()=>({title:document.title,lang:document.documentElement.lang,canonical:document.querySelector('link[rel=canonical]')?.href,description:document.querySelector('meta[name=description]')?.content,ogTitle:document.querySelector('meta[property="og:title"]')?.content,ogUrl:document.querySelector('meta[property="og:url"]')?.content,ogLocale:document.querySelector('meta[property="og:locale"]')?.content,h1:[...document.querySelectorAll('h1')].map(e=>e.innerText)}));
   const r={route,errors,bad,sizes,meta};results.push(r);await p.close();
  }
  const p=await b.newPage({viewport:{width:390,height:844}});await p.goto('https://vietnamlawyers.ai/vi',{waitUntil:'networkidle'});await p.locator('.mobile-menu summary').click();await p.locator('.mobile-menu a[href="/vi/dich-vu"]').click();await p.waitForURL('**/vi/dich-vu');await p.waitForLoadState('networkidle');const menuClosed=!(await p.locator('.mobile-menu').evaluate(e=>e.open));await p.locator('.mobile-menu summary').click();await p.keyboard.press('Escape');const escapeClosed=!(await p.locator('.mobile-menu').evaluate(e=>e.open));await p.locator('.mobile-menu summary').click();await p.locator('.mobile-language-nav a').first().click();await p.waitForURL('**/services');await p.waitForLoadState('networkidle');const switchedLanguage=await p.locator('html').getAttribute('lang');
  const summary={results,menuClosed,escapeClosed,switchedLanguage};fs.writeFileSync(path.join(out,'browser-checks.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
  if(results.some(r=>r.errors.length||r.bad.length||r.sizes.some(s=>s.scrollWidth>s.width+1))||!menuClosed||!escapeClosed||switchedLanguage!=='zh-CN')process.exitCode=1;
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

