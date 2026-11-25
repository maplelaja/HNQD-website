import fs from 'node:fs';
const series=JSON.parse(fs.readFileSync('content/legal-series.json','utf8'));
const origin='https://vietnamlawyers.ai';
const checks=series.flatMap(s=>[{path:`/insights/${s.id}`,status:200,text:s.title},...s.articles.map(a=>({path:`/insights/${s.id}/${a.slug}`,status:200,text:'返回专栏目录'}))]);
checks.push({path:'/services/international-guarantees',status:200,text:'谭海东'}, {path:'/professionals/feng-liu',status:200,text:'15年'}, {path:'/vi/chuyen-gia/feng-liu',status:200,text:'Franc Liu'}, {path:'/team',status:200,text:'高级合伙人'}, {path:'/llms.txt',status:200,text:'国际工程保函'}, ...['tan-haidong.jpg','tan-haidong-meeting.jpg','liu-mark.svg'].map(name=>({path:'/images/'+name,status:200,method:'HEAD'})));
checks.push(...['/professionals/liao-xiaoying','/professionals/zhang-huange','/vi/chuyen-gia/liao-xiaoying','/vi/chuyen-gia/zhang-huange'].map(path=>({path,status:404})));
checks.push({path:'/sitemap.xml',status:200,text:'/insights/vietnam-tax/chapter-28'});
const assets=[...new Set(series.flatMap(s=>s.articles.flatMap(a=>[...a.html.matchAll(/src="(\/series-assets\/[^\"]+)"/g)].map(m=>m[1]))))];
checks.push(...assets.map(path=>({path,status:200,method:'HEAD'})));
const failures=[];let passed=0;
async function run(){while(checks.length){const c=checks.shift();try{const r=await fetch(origin+c.path,{method:c.method||'GET',signal:AbortSignal.timeout(30000)});if(r.status!==c.status)throw new Error('HTTP '+r.status);if(c.text){const html=await r.text();if(!html.includes(c.text))throw new Error('Expected content missing');if(c.path.includes('feng-liu')&&/上海瀛东|Shanghai Winglobal Law Firm/.test(html))throw new Error('Superseded biography detected');if(c.path==='/professionals/feng-liu'&&!html.includes('franc-liu-speaking'))throw new Error('Chinese profile must display the restored authorized photo');}passed++;}catch(e){failures.push({path:c.path,error:e.message});}}}
await Promise.all(Array.from({length:5},run));console.log(JSON.stringify({origin,passed,failed:failures.length,failures,articles:77,images:assets.length},null,2));if(failures.length)process.exitCode=1;
