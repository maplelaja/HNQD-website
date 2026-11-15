import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const origin='https://vietnamlawyers.ai';
for(const path of ['/vi','/vi/lien-he','/vi/gioi-thieu','/vi/chuyen-gia/feng-liu','/vi/doi-ngu','/contact']){
 const response=await fetch(origin+path,{signal:AbortSignal.timeout(30000)});assert.equal(response.status,200);const html=await response.text();
 if(path.startsWith('/vi')){for(const text of ['Luật sư Phong','Franc.f.LIU@gmail.com','tel:+84396317185'])assert.ok(html.includes(text),path+text);assert.ok(!html.includes('chenjinlin001@126.com'));}else assert.ok(html.includes('chenjinlin001@126.com'));
 if(['/vi','/vi/gioi-thieu'].includes(path))assert.ok(html.includes('gần 500 hãng luật hợp tác'));
 if(['/vi/lien-he','/vi/chuyen-gia/feng-liu'].includes(path))assert.ok(html.includes('/images/franc-liu-zalo.png'));
}
const r=await fetch(origin+'/images/franc-liu-zalo.png');assert.equal(r.status,200);const hash=b=>createHash('sha256').update(b).digest('hex');assert.equal(hash(Buffer.from(await r.arrayBuffer())),hash(fs.readFileSync('public/images/franc-liu-zalo.png')));
console.log('PASS: 6 live pages and original Zalo image hash. QR account not scan-tested.');
