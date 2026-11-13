import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const origin='https://vietnamlawyers.ai';
for(const path of ['/vi','/vi/doi-ngu','/vi/chuyen-gia/feng-liu','/vi/gioi-thieu','/professionals/feng-liu']){
 const response=await fetch(origin+path,{signal:AbortSignal.timeout(30000)});assert.equal(response.status,200);const html=await response.text();
 if(['/vi','/vi/doi-ngu','/vi/chuyen-gia/feng-liu'].includes(path))assert.ok(html.includes('/images/franc-liu-speaking.webp'),path);
 if(['/vi','/vi/gioi-thieu'].includes(path))assert.ok(html.includes('WinGlobal Law Firm Alliance'),path);
 if(path==='/vi/chuyen-gia/feng-liu')for(const text of ['15 năm','University of Southern California','Amazon'])assert.ok(html.includes(text));
 if(path==='/professionals/feng-liu'){assert.ok(html.includes('/images/liu-mark.svg'));assert.ok(!html.includes('/images/franc-liu-speaking.webp'));}
}
const response=await fetch(origin+'/images/tan-haidong-meeting.jpg',{signal:AbortSignal.timeout(30000)});assert.equal(response.status,200);
const hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(hash(Buffer.from(await response.arrayBuffer())),hash(fs.readFileSync('public/images/tan-haidong-meeting.jpg')));
console.log('PASS: 5 live pages, language-specific content, and replacement image SHA-256.');
