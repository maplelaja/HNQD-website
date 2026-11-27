const fs=require('fs'),path=require('path');
const workspace=path.resolve(__dirname,'..'),repo=path.join(workspace,'vietnamlawyers-site/.sites-checkout');
const source=path.join(repo,'SEO.md'),target=path.join(workspace,'SEO.md');
let text=fs.readFileSync(source,'utf8');
text=text.replace(/\]\(([^)]+)\)/g,(whole,link)=>{if(/^(?:https?:|mailto:|#)/i.test(link))return whole;const parts=link.split('#');const abs=path.resolve(repo,parts[0]);if(!fs.existsSync(abs))throw Error('Missing document reference: '+link);return ']('+path.relative(workspace,abs).replaceAll('\\','/')+(parts[1]?'#'+parts[1]:'')+')';});
text=text.replace('下列资料位于本仓库上两级的任务工作区，未因本文自动复制进网站发布目录：','下列资料位于本文件所在的任务工作区，未因本文自动复制进网站发布目录：');
text=text.replace('## 1. 使用方式与状态口径','本文件为工作区阅读副本；[仓库内维护版本](vietnamlawyers-site/.sites-checkout/SEO.md)与本副本内容同步，本地资料链接已按当前位置调整。\n\n## 1. 使用方式与状态口径');
fs.writeFileSync(target,text);
const audit=path.join(workspace,'vietnamlawyers.ai_中越文SEO审查与改进清单_2026-11-20.md');
for(const filename of [source,target,audit]){const data=fs.readFileSync(filename,'utf8');if(data.includes('\uFFFD'))throw Error('Invalid encoding '+filename);for(const m of data.matchAll(/\]\(([^)]+)\)/g)){if(/^(?:https?:|mailto:|#)/i.test(m[1]))continue;const p=path.resolve(path.dirname(filename),m[1].split('#')[0]);if(!fs.existsSync(p))throw Error('Missing link '+filename+' '+m[1]);}}
console.log(JSON.stringify({workspaceCopy:target,canonical:source,documentsChecked:3,localLinksValid:true}));
