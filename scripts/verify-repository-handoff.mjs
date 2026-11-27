import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const digest=data=>crypto.createHash('sha256').update(data).digest('hex');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'docs/workspace-history/manifest.json'),'utf8'));
const errors=[];
for(const entry of manifest.files){
  const target=path.resolve(root,entry.path);
  if(!target.startsWith(root+path.sep)) {errors.push('Archive path escapes repository');continue;}
  if(!fs.existsSync(target)||digest(fs.readFileSync(target))!==entry.archivedSha256)errors.push('Archive differs: '+entry.path);
}
const documents=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const target=path.join(dir,entry.name);if(entry.isDirectory())walk(target);else if(entry.name.endsWith('.md'))documents.push(target);}}
walk(path.join(root,'docs'));
for(const name of fs.readdirSync(root))if(name.endsWith('.md'))documents.push(path.join(root,name));
let localLinks=0;
for(const doc of documents){
  const text=fs.readFileSync(doc,'utf8');
  if(text.includes('\uFFFD'))errors.push('Invalid text encoding: '+path.relative(root,doc));
  for(const match of text.matchAll(/\]\(([^)]+)\)/g)){
    if(/^(https?:|mailto:|#)/.test(match[1]))continue;
    const target=path.resolve(path.dirname(doc),match[1].split('#')[0]);localLinks++;
    if(!target.startsWith(root+path.sep)||!fs.existsSync(target))errors.push('Missing or external local link: '+path.relative(root,doc)+' -> '+match[1]);
  }
}
const result={archiveFiles:manifest.files.length,markdownFiles:documents.length,localLinks,errors,passed:errors.length===0};
console.log(JSON.stringify(result,null,2));
if(!result.passed)process.exitCode=1;
