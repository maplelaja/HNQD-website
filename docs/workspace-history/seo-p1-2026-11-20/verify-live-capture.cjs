const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve(__dirname,'../vietnamlawyers-site/.sites-checkout'),out=path.join(__dirname,'live');
const pages=JSON.parse(fs.readFileSync(path.join(out,'live-pages.json'),'utf8'));
const byPath=new Map(pages.filter(p=>p.status===200&&p.lang).map(p=>[new URL(p.url).pathname,p]));
const meta=JSON.parse(fs.readFileSync(path.join(out,'link-metadata-analysis.json'),'utf8'));
const browser=JSON.parse(fs.readFileSync(path.join(out,'browser-checks.json'),'utf8'));
const getArticle=p=>p.jsonld.flatMap(d=>d['@graph']||d).find(d=>d['@type']==='Article');
let seriesChecked=0,guideChecked=0;
for(const series of JSON.parse(fs.readFileSync(path.join(root,'content/legal-series.json'),'utf8'))){for(const a of series.articles){const p=byPath.get(`/insights/${series.id}/${a.slug}`),d=getArticle(p);const wanted=series.id==='vietnam-tax'?['刘锋律师']:['刘锋律师','陈金林律师'];assert.deepEqual(d.author.map(a=>a.name),wanted);for(const name of wanted)assert.ok(p.mainText.includes(name));assert.equal(d.dateModified,'2026-11-21');const html=fs.readFileSync(path.join(out,p.rawFile),'utf8');assert.ok(html.includes(a.html),'Original article body '+p.url);seriesChecked++;}}
for(const [route,p] of byPath){if(route.startsWith('/vi/cam-nang-trung-quoc/')){const d=getArticle(p);assert.deepEqual(d.author.map(a=>a.name),['Luật sư Phong (Franc Liu)','Luật sư Trần Kim Lâm']);for(const a of d.author)assert.ok(p.mainText.includes(a.name));assert.equal(d.datePublished,'2026-11-16');assert.equal(d.dateModified,'2026-11-21');assert.ok(p.mainText.includes('16/11/2026'));guideChecked++;}}
assert.equal(seriesChecked,77);assert.equal(guideChecked,27);assert.equal(meta.pageCount,137);assert.deepEqual(meta.articleSummary,{total:109,missingAuthor:0,missingImage:0,missingCitation:82});
for(const key of ['duplicateTitles','duplicateDescriptions','badHash','hreflangProblems','orphanCandidates','robots'])assert.equal(meta[key].length,0,key);
for(const p of byPath.values()){assert.ok(p.title&&p.description);assert.equal(p.canonical.length,1);assert.equal(new URL(p.canonical[0].href).pathname,new URL(p.url).pathname);assert.equal(p.headings.filter(h=>h.level==='h1').length,1);}
assert.ok(meta.additional.every(p=>p.status===200));assert.ok(browser.passed);
const result={checkedAt:new Date().toISOString(),passed:true,uniquePages:meta.pageCount,zh:meta.zh,vi:meta.vi,seriesAuthorsAndOriginalBodies:seriesChecked,guideAuthorsAndDates:guideChecked,articles:meta.articleSummary,browserPages:browser.pages.length,layoutChecks:browser.pages.reduce((n,p)=>n+p.layouts.length,0),contacts:browser.pages.filter(p=>p.contact).map(p=>({route:p.route,...p.contact})),note:'Root URL with/without trailing slash counted once. Author and image presence is not proof of legal re-review or search indexing. Citation field remains absent on 82 Articles; visible source coverage is distinct.'};
fs.writeFileSync(path.join(out,'verified-summary.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
