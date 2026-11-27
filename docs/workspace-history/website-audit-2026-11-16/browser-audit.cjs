const fs=require('fs');
const path=require('path');
const {chromium}=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1112-611-0_26.1112.611.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
(async()=>{
 const ar=await fetch('https://cdn.jsdelivr.net/npm/axe-core@4.11.0/axe.min.js'); if(!ar.ok)throw Error('axe download failed'); const axe=await ar.text();
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const results=[];
 try {
 for(const route of ['/','/vi','/contact','/vi/lien-he','/insights/vietnam-market-entry-decision-sequence','/insights/vietnam-securities/chapter-01']){
  const context=await browser.newContext({viewport:{width:1440,height:900}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));const bad=[];page.on('response',r=>{if(r.status()>=400)bad.push({url:r.url(),status:r.status()})});
  await page.addInitScript(()=>{window.__audit={lcp:[],shifts:[]};new PerformanceObserver(l=>window.__audit.lcp.push(...l.getEntries().map(e=>({time:e.startTime,size:e.size,tag:e.element?.tagName,text:e.element?.textContent?.slice(0,100),url:e.url})))).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>window.__audit.shifts.push(...l.getEntries().filter(e=>!e.hadRecentInput).map(e=>({time:e.startTime,value:e.value})))).observe({type:'layout-shift',buffered:true})});
  const resp=await page.goto('https://vietnamlawyers.ai'+route,{waitUntil:'networkidle',timeout:30000});
  await page.addScriptTag({content:axe});
  const accessibility=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});return {version:r.testEngine.version,violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,url:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))}});
  const metrics=await page.evaluate(()=>({lang:document.documentElement.lang,nav:performance.getEntriesByType('navigation').map(n=>({ttfb:n.responseStart,dom:n.domContentLoadedEventEnd,load:n.loadEventEnd,transfer:n.transferSize,decoded:n.decodedBodySize})),...window.__audit,resources:performance.getEntriesByType('resource').filter(r=>!r.name.includes('axe')).map(r=>({url:r.name,bytes:r.transferSize,decoded:r.decodedBodySize,duration:r.duration})),images:[...document.images].map(i=>({src:i.currentSrc,natural:[i.naturalWidth,i.naturalHeight],rendered:[i.width,i.height],top:i.getBoundingClientRect().top,loading:i.loading,priority:i.fetchPriority,ratio:getComputedStyle(i).aspectRatio})),languageLinks:[...document.querySelectorAll('.language-nav a,.mobile-language-nav a')].map(a=>({text:a.textContent,href:a.getAttribute('href')})),og:[...document.querySelectorAll('meta[property^="og:"]')].map(m=>({property:m.getAttribute('property'),content:m.content}))}));
  const layouts=[];
  for(const width of [1440,768,390,320]){
   await page.setViewportSize({width,height:900});
   layouts.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'}).slice(0,10).map(e=>({tag:e.tagName,class:e.className,right:e.getBoundingClientRect().right,text:e.textContent?.slice(0,60)}))})));
   if((route==='/'||route==='/vi')&&(width===1440||width===390))await page.screenshot({path:path.join(__dirname,(route==='/'?'home':'vi')+'-'+width+'.png'),fullPage:false});
  }
  let menu=null;
  if(route==='/'){
   const summary=page.locator('.mobile-menu summary');await summary.focus();await page.keyboard.press('Enter');
   const opened=await page.locator('.mobile-menu').getAttribute('open');await page.keyboard.press('Escape');const afterEscape=await page.locator('.mobile-menu').getAttribute('open');
   await page.locator('.mobile-menu a[href="/about"]').click();await page.waitForURL('**/about');await page.waitForLoadState('networkidle');
   menu={opened:opened!==null,afterEscape:afterEscape!==null,afterNavigate:await page.locator('.mobile-menu').getAttribute('open')!==null,url:page.url(),title:await page.title()};
  }
  results.push({route,status:resp.status(),errors,bad,accessibility,metrics,layouts,menu});
  fs.writeFileSync(path.join(__dirname,'browser-results.json'),JSON.stringify(results,null,2));
  console.log(JSON.stringify({route,status:resp.status(),errors,bad,violations:accessibility.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length})),layouts:layouts.map(l=>({width:l.width,scrollWidth:l.scrollWidth})),menu}));
  await context.close();
 }
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const p=await nojs.newPage();await p.goto('https://vietnamlawyers.ai/');await p.locator('.mobile-menu summary').click();console.log(JSON.stringify({nojs:{h1:await p.locator('h1').innerText(),menuLinkVisible:await p.locator('.mobile-menu a[href="/contact"]').first().isVisible()}}));await nojs.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
