const fs=require('fs');const path=require('path');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1112-611-0_26.1112.611.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
(async()=>{
 const origin=process.argv[2]||'http://127.0.0.1:3006';
 const out=path.resolve(__dirname,'../guide-publication-verification-2026-11-16',origin.startsWith('https')?'live':'preview');fs.mkdirSync(out,{recursive:true});
 const base='/vi/cam-nang-trung-quoc';
 const routes=['/vi','/vi/goc-nhin',base,base+'/chon-dung-dien-nhap-canh',base+'/xac-minh-doi-tac-trung-quoc',base+'/chuan-bi-ho-so-khi-co-tranh-chap','/vi/dich-vu/tham-tra-cong-ty-trung-quoc','/vi/lien-he'];
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const checks=[];
 try{
  for(const route of routes){
   const page=await browser.newPage(),errors=[],bad=[];page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400)bad.push({url:r.url(),status:r.status()});});
   const response=await page.goto(origin+route,{waitUntil:'networkidle'});const sizes=[];
   for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:900});await page.evaluate(()=>new Promise(requestAnimationFrame));
    sizes.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,clipped:[...document.querySelectorAll('.guide-cards li,.guide-body,.guide-toc,.guide-article-help')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)})));
    if((route===base||route.endsWith('xac-minh-doi-tac-trung-quoc'))&&(width===1440||width===390))await page.screenshot({path:path.join(out,(route===base?'guide-hub':'guide-article')+'-'+width+'.png'),fullPage:false});
   }
   const meta=await page.evaluate(()=>({title:document.title,lang:document.documentElement.lang,canonical:document.querySelector('link[rel=canonical]')?.href,h1:document.querySelectorAll('h1').length,main:document.querySelectorAll('main').length}));
   checks.push({route,status:response.status(),sizes,errors,bad,meta});await page.close();
  }
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.goto(origin+base+'/xac-minh-doi-tac-trung-quoc',{waitUntil:'networkidle'});
  const firstToc=page.locator('.guide-toc ol a').first(),target=await firstToc.getAttribute('href');await firstToc.click();await page.waitForTimeout(700);
  const anchor=await page.locator(target).evaluate(e=>({top:e.getBoundingClientRect().top,text:e.innerText}));
  await page.locator('.guide-pagination a').last().click();await page.waitForURL('**/hop-dong-va-tham-quyen-ky');await page.waitForLoadState('networkidle');
  const nextPage=await page.locator('h1').innerText(),nextLang=await page.locator('html').getAttribute('lang');
  await page.locator('.guide-article-help a[href="/vi/lien-he"]').click();await page.waitForURL('**/vi/lien-he');await page.waitForLoadState('networkidle');
  const contact={email:await page.locator('a[href="mailto:Franc.f.LIU@gmail.com"]').count(),telephone:await page.locator('a[href="tel:+84396317185"]').count()};
  const noJs=await browser.newContext({javaScriptEnabled:false});const plain=await noJs.newPage();await plain.goto(origin+base+'/chuan-bi-ho-so-khi-co-tranh-chap');const noJsBody=await plain.locator('.guide-body').innerText();await noJs.close();
  const result={origin,checks,anchor,nextPage,nextLang,contact,worksWithoutJavaScript:noJsBody.length>2000};
  fs.writeFileSync(path.join(out,'browser-checks.json'),JSON.stringify(result,null,2));
  const failed=checks.filter(c=>c.status!==200||c.errors.length||c.bad.length||c.meta.lang!=='vi'||c.meta.h1!==1||c.sizes.some(s=>s.scrollWidth>s.width+1||s.clipped.length));
  console.log(JSON.stringify({origin,pages:checks.length,viewportChecks:checks.length*3,failed,anchor,nextLang,contact,worksWithoutJavaScript:result.worksWithoutJavaScript}));
  if(failed.length||nextLang!=='vi'||!contact.email||!contact.telephone||!result.worksWithoutJavaScript||anchor.top<0)process.exitCode=1;
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
