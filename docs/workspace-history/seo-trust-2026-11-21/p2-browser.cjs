const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const phase=process.argv[2]||'preview';
const firmRoutes=['/','/vi','/insights/vietnam-tax','/insights/vietnam-tax/chapter-09','/insights/vietnam-securities/chapter-01','/vi/cam-nang-trung-quoc/chon-dung-dien-nhap-canh','/vi/cam-nang-trung-quoc/xac-minh-doi-tac-trung-quoc','/vi/dich-vu/tranh-chap-voi-cong-ty-trung-quoc','/vi/dich-vu/thu-hoi-cong-no-tai-trung-quoc','/vi/dich-vu/hop-dong-voi-doi-tac-trung-quoc','/vi/dich-vu/tham-tra-cong-ty-trung-quoc'];
const personalRoutes=['/','/vi','/contact','/vi/lien-he','/legal-fde','/vi/legal-fde','/vi/quan-tri-du-lieu-ai','/vietnam-expansion'];
const sites=[{id:'firm',base:phase==='live'?'https://vietnamlawyers.ai':'http://127.0.0.1:3008',routes:firmRoutes},{id:'personal',base:phase==='live'?'https://vietnamlawyer.ai':'http://127.0.0.1:3007',routes:personalRoutes}];
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});const records=[];
 try{for(const site of sites.filter(s=>!process.argv[3]||s.id===process.argv[3])){
  for(const route of site.routes){
   const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript({path:path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout/node_modules/axe-core/axe.min.js')});
   const response=await p.goto(site.base+route,{waitUntil:'networkidle',timeout:60000});assert.equal(response.status(),200,route);
   assert.equal(await p.locator('h1').count(),1,route);
   const widths=[];
   for(const width of [1440,768,390,320]){
    await p.setViewportSize({width,height:900});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),site.id+route+' overflow '+width);
    widths.push(width);
   }
   const toc=p.locator('details.series-toc, details.page-toc');let tocChecked=false;
   if(await toc.count()){
    await toc.locator('summary').focus();await p.keyboard.press('Enter');assert.ok(await toc.getAttribute('open')!==null);
    const a=toc.locator('a').first();assert.ok(await a.isVisible());const hash=await a.getAttribute('href');await a.click();
    assert.equal(new URL(p.url()).hash,hash);assert.ok(await p.locator(hash).isVisible());
    await p.waitForFunction(selector=>{const n=document.querySelector(selector);return n&&n.getBoundingClientRect().top>=65&&n.getBoundingClientRect().top<900},hash);
    const top=await p.locator(hash).evaluate(n=>n.getBoundingClientRect().top);assert.ok(top>=65&&top<900,route+' anchor obscured: '+top);
    tocChecked=true;
   }
   if(site.id==='personal'&&['/contact','/vi/lien-he'].includes(route)){
    const mail=p.locator('.page-hero a[href="mailto:Franc.f.LIU@Gmail.com"]');assert.equal(await mail.count(),1);assert.ok(await mail.isVisible());
   }
   if(site.id==='personal'&&route==='/vi'){
    await p.locator('.mobile-nav summary').click();assert.equal(await p.locator('.mobile-nav nav a').first().getAttribute('href'),'/vi/legal-fde');await p.keyboard.press('Escape');
   }
   const violations=await p.evaluate(async()=>(await axe.run()).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
   assert.deepEqual(violations,[],site.id+route);assert.deepEqual(errors,[],site.id+route);
   if((site.id==='firm'&&route.endsWith('chapter-09'))||(site.id==='personal'&&route==='/vi/lien-he')){await p.setViewportSize({width:1440,height:1000});await p.goto(site.base+route,{waitUntil:'networkidle'});if(await toc.count())await toc.locator('summary').click();await p.screenshot({path:path.join(__dirname,`p2-${phase}-${site.id}.png`),fullPage:false});}
   records.push({site:site.id,route,widths,tocChecked,errors,violations});await p.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const p=await context.newPage(),route=site.id==='firm'?'/insights/vietnam-tax/chapter-09':'/vi/lien-he';await p.goto(site.base+route);const toc=p.locator('details.series-toc,details.page-toc');await toc.locator('summary').click();await toc.locator('a').first().click();assert.ok(new URL(p.url()).hash);await context.close();
 }
 const report={phase,checkedAt:new Date().toISOString(),passed:true,pages:records.length,layouts:records.length*4,noScript:true,records};
 fs.writeFileSync(path.join(__dirname,`p2-browser-${phase}${process.argv[3]?'-'+process.argv[3]:''}.json`),JSON.stringify(report,null,2));console.log(JSON.stringify({phase,pages:report.pages,layouts:report.layouts,passed:true}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
