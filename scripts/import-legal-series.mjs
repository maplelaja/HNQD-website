import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const configs = [
 {id:'vietnam-securities',title:'越南证券与资本市场',description:'从银行信贷、跨境融资到证券发行、IPO、并购与资本战略的法律实务连载。',dir:'C:/Users/Francis/work/Securities Code/底稿_新风格修订_20261022'},
 {id:'vietnam-tax',title:'越南税法',description:'围绕企业所得税、增值税、个人所得税、跨境交易、税务管理与争议解决的实务连载。',dir:'C:/Users/Francis/work/TAX code/Wechat_Publish'},
];
const report = {imported:[],excluded:[],held:[],unresolvedLinks:[]};
const series=[];
for (const config of configs) {
 const files=fs.readdirSync(config.dir).filter(n=>n.endsWith('.md')).sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
 const articles=[];
 for(const filename of files){
  if(/修改说明|新大纲|写作格式|发布目录/.test(filename)){report.excluded.push(filename);continue;}
  const raw=fs.readFileSync(path.join(config.dir,filename),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
  if(/定稿前需|正式定稿前/.test(raw)){report.held.push(filename);continue;}
  const number=filename.match(/^(\d{2})[_-]/)?.[1];
  const appendix=filename.match(/附录(?:特辑)?([一二三四]|\d{2})/);
  const order=number?Number(number):appendix?70+({'一':1,'二':2,'三':3,'四':4}[appendix[1]]??Number(appendix[1])):filename.startsWith('后记')?99:60;
  const slug=number?'chapter-'+number:appendix?'appendix-'+String(order-70).padStart(2,'0'):filename.startsWith('后记')?'epilogue':'topic-'+crypto.createHash('sha256').update(filename).digest('hex').slice(0,8);
  const title=raw.match(/^#\s+(.+)$/m)?.[1].trim();
  if(!title || raw.length<800)throw new Error('Incomplete article: '+filename);
  articles.push({slug,title,order,filename,raw});
 }
 articles.sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title,'zh-CN'));
 const filenameLinks=new Map(articles.map(a=>[a.filename,`/insights/${config.id}/${a.slug}`]));
 for(const a of articles){
  let body=a.raw.replace(/^#\s+[^\n]+\n/,'');
  body=body.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(m,alt,src)=>{
   if(/^https?:\/\//.test(src))return m;
   const image=path.resolve(config.dir,src);
   if(!image.startsWith(path.resolve(config.dir)+path.sep)||!fs.existsSync(image))throw new Error('Missing/unsafe image: '+src);
   const target=`/series-assets/${config.id}/${src.replaceAll('\\','/')}`;
   fs.mkdirSync(path.dirname('public'+target),{recursive:true});fs.copyFileSync(image,'public'+target);
   return `![${alt}](${target})`;
  });
  body=body.replace(/(?<!!)\[([^\]]+)\]\(([^)]+\.md(?:#[^)]*)?)\)/g,(m,label,href)=>{
   const target=filenameLinks.get(path.basename(decodeURIComponent(href.split('#')[0])));
   if(target)return `[${label}](${target})`;
   report.unresolvedLinks.push({file:a.filename,href});return label;
  });
  const html=sanitizeHtml(marked.parse(body,{gfm:true}),{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','loading'],a:['href','title'],h2:['id'],h3:['id']},allowedSchemes:['http','https','mailto'],transformTags:{img:(tag,attrs)=>({tagName:tag,attribs:{...attrs,loading:'lazy'}})}});
  const text=sanitizeHtml(html,{allowedTags:[],allowedAttributes:{}}).replace(/\s+/g,' ').trim();
  a.description=text.slice(0,150);a.html=html;
  fs.mkdirSync(`content/legal-series/${config.id}`,{recursive:true});
  fs.writeFileSync(`content/legal-series/${config.id}/${a.slug}.md`,a.raw);
  report.imported.push({series:config.id,filename:a.filename,slug:a.slug,sha256:crypto.createHash('sha256').update(a.raw).digest('hex'),characters:a.raw.length});
  delete a.raw;delete a.filename;
 }
 series.push({id:config.id,title:config.title,description:config.description,articles});
}
fs.mkdirSync('content',{recursive:true});
fs.writeFileSync('content/legal-series.json',JSON.stringify(series));
fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('docs/legal-series-import-report.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({counts:series.map(s=>({id:s.id,count:s.articles.length})),excluded:report.excluded,held:report.held,unresolvedLinks:report.unresolvedLinks}));
