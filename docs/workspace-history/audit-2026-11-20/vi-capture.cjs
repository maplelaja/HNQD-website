const fs = require('fs');
const path = require('path');
const {chromium} = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1118-904-0_26.1118.904.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
  const context = await browser.newContext({locale:'vi-VN', viewport:{width:1440,height:1000}});
  const routes = ['/vi','/vi/dich-vu','/vi/gioi-thieu','/vi/doi-ngu','/vi/goc-nhin','/vi/lien-he','/vi/chuyen-gia/feng-liu','/vi/chuyen-gia/chen-jinlin','/vi/dich-vu/tranh-chap-voi-cong-ty-trung-quoc','/vi/dich-vu/thu-hoi-cong-no-tai-trung-quoc','/vi/dich-vu/hop-dong-voi-doi-tac-trung-quoc','/vi/dich-vu/tham-tra-cong-ty-trung-quoc','/vi/cam-nang-trung-quoc','/vi/cam-nang-trung-quoc/xac-minh-doi-tac-trung-quoc','/vi/cam-nang-trung-quoc/chon-dung-dien-nhap-canh','/vi/cam-nang-trung-quoc/hop-dong-va-tham-quyen-ky'];
  const results=[];
  for (const route of routes) {
    const page=await context.newPage();
    const response=await page.goto('https://vietnamlawyers.ai'+route,{waitUntil:'networkidle'});
    const data=await page.evaluate(()=>({url:location.href,title:document.title,lang:document.documentElement.lang,meta:document.querySelector('meta[name=description]')?.content,h1:[...document.querySelectorAll('h1')].map(x=>x.innerText),text:document.body.innerText,links:[...document.querySelectorAll('a')].map(x=>({text:x.innerText,href:x.href})),headings:[...document.querySelectorAll('h1,h2,h3')].map(x=>({tag:x.tagName,text:x.innerText})),schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(x=>x.textContent)}));
    data.status=response.status();data.timestamp=new Date().toISOString();results.push(data);
    fs.writeFileSync(path.join(__dirname,route.replaceAll('/','_')+'.txt'),data.text);
    if(route==='/vi'||route==='/vi/lien-he') {await page.screenshot({path:path.join(__dirname,route.replaceAll('/','_')+'-1440.png'),fullPage:true}); await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(__dirname,route.replaceAll('/','_')+'-390.png'),fullPage:true});}
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname,'vi-pages.json'),JSON.stringify(results,null,2));
  console.log(JSON.stringify(results.map(x=>({url:x.url,status:x.status,title:x.title,h1:x.h1,chars:x.text.length})),null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
