import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {createHash,pbkdf2Sync} from 'node:crypto';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {buildSync} from 'esbuild';
import {withGoogleTag} from '../worker/google-tag.ts';

const temp=mkdtempSync(join(tmpdir(),'hnqd-editor-test-'));
buildSync({entryPoints:['worker/editor.ts'],bundle:true,platform:'node',format:'esm',outfile:join(temp,'editor.mjs')});
const {editorRoutes}=await import(pathToFileURL(join(temp,'editor.mjs')).href);
rmSync(temp,{recursive:true,force:true});
const hash=p=>'test-salt:'+pbkdf2Sync(p,'test-salt',100000,32,'sha256').toString('hex');
const zh={title:'中文活动测试稿件',body:'这是一篇仅在本地数据库中使用的中文测试稿件，验证中文草稿的权限限制，不发布到生产网站。',language:'zh',description:'中文草稿摘要',images:[]};
const vi={title:'Trao đổi với doanh nghiệp Việt Nam',body:'Nội dung thử nghiệm nội bộ về việc trao đổi với doanh nghiệp Việt Nam cần luật sư Trung Quốc.\n\n## Nội dung trao đổi\n\nKiểm tra nguồn và phạm vi áp dụng trước khi xuất bản.',language:'vi',description:'',images:[]};
function docxFixture(){
 const name=Buffer.from('word/document.xml'),xml=Buffer.from('<w:document><w:body><w:p><w:r><w:t>Nội dung tiếng Việt &amp; nguồn thông tin.</w:t></w:r></w:p><w:p><w:r><w:t>Đoạn thứ hai.</w:t></w:r></w:p></w:body></w:document>');
 const local=Buffer.alloc(30),central=Buffer.alloc(46),end=Buffer.alloc(22);
 local.writeUInt32LE(0x04034b50);local.writeUInt32LE(xml.length,18);local.writeUInt32LE(xml.length,22);local.writeUInt16LE(name.length,26);
 central.writeUInt32LE(0x02014b50);central.writeUInt32LE(xml.length,20);central.writeUInt32LE(xml.length,24);central.writeUInt16LE(name.length,28);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(1,10);end.writeUInt32LE(central.length+name.length,12);end.writeUInt32LE(local.length+name.length+xml.length,16);
 return Buffer.concat([local,name,xml,central,name,end]);
}

function database(){
 const sql=new DatabaseSync(':memory:');
 for(const file of ['0001_editor.sql','0002_editor_roles.sql'])sql.exec(readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
 const prepare=(query)=>{let args=[];const statement={bind(...values){args=values.map(v=>v instanceof ArrayBuffer?new Uint8Array(v):v);return statement},async first(){return sql.prepare(query).get(...args)||null},async all(){return {results:sql.prepare(query).all(...args)}},async run(){const result=sql.prepare(query).run(...args);return {success:true,meta:{changes:Number(result.changes)}}}};return statement};
 return {sql,prepare,async batch(statements){sql.exec('BEGIN');try{const result=[];for(const s of statements)result.push(await s.run());sql.exec('COMMIT');return result}catch(e){sql.exec('ROLLBACK');throw e}}};
}
test('editor roles, complete Vietnamese publication, private images and safe exports',async()=>{
 const db=database(),env={EDITOR_DB:db,EDITOR_PASSWORD_HASH:hash('local-editor-test'),VNWRITER_PASSWORD_HASH:hash('local-vn-test')};
 const origin='https://vietnamlawyers.ai';
 let ip=0;
 const req=async(path,auth,body,extra={})=>editorRoutes(new Request(origin+path,{method:body===undefined?'GET':'POST',headers:{Origin:origin,...(auth?{Cookie:auth.cookie,'X-CSRF-Token':auth.csrf}:{}),...extra},...(body===undefined?{}:{body:body instanceof Uint8Array?body:JSON.stringify(body)})}),env);
 async function login(username,password){const r=await req('/editor/api/login',null,{username,password},{'CF-Connecting-IP':'192.0.2.'+(++ip)});assert.equal(r.status,200);const cookie=r.headers.get('set-cookie').split(';')[0],auth={cookie,csrf:''};const page=await req('/vi/editor',auth);auth.csrf=(await page.text()).match(/name="csrf-token" content="([^"]+)"/)[1];return auth}
 const editor=await login('editor','local-editor-test'),writer=await login('vnwriter','local-vn-test');
 const imported=await (await req('/editor/api/import',writer,docxFixture())).json();assert.equal(imported.text,'Nội dung tiếng Việt & nguồn thông tin.\n\nĐoạn thứ hai.');
 assert.equal((await req('/editor/api/import',writer,new Uint8Array([0,1,2]))).status,400);
 const page=await req('/vi/editor',writer);const pageText=await (await withGoogleTag(page,new Request(origin+'/vi/editor'))).text();
 assert.match(pageText,/<html lang="vi">/);assert.match(pageText,/Tối ưu SEO/);assert.match(pageText,/Xuất bài viết/);assert.doesNotMatch(pageText,/value="zh"|googletagmanager|adsbygoogle|[\u3400-\u9fff]/);
 assert.match(page.headers.get('X-Robots-Tag'),/noindex/);
 const zhSaved=await (await req('/editor/api/save',editor,{draft:zh})).json();assert.ok(zhSaved.id);
 const png=new Uint8Array(40);png.set([137,80,78,71,13,10,26,10]);
 const zhImage=await (await req('/editor/api/image?id='+zhSaved.id,editor,png)).json();assert.ok(zhImage.id);
 assert.equal((await req('/news-media/'+zhImage.id,writer)).status,404);
 assert.equal((await req('/news-media/'+zhImage.id,editor)).status,200);
 assert.equal((await req('/editor/api/image?id='+zhSaved.id,writer,png)).status,403);
 assert.equal((await req('/editor/api/post?id='+zhSaved.id,writer)).status,403);
 for(const action of ['save','seo'])assert.equal((await req('/editor/api/'+action,writer,{draft:zh})).status,403,action);
 assert.equal((await req('/editor/api/save',writer,{id:zhSaved.id,revision:1,draft:vi})).status,403);
 for(const action of ['preview','publish','unpublish','export'])assert.equal((await req('/editor/api/'+action,writer,{id:zhSaved.id,revision:1,format:'html'})).status,403,action);
 assert.deepEqual((await (await req('/editor/api/posts',writer)).json()).posts,[]);
 assert.equal((await req('/editor/api/posts')).status,401);
 assert.equal((await req('/editor/api/save',writer,{draft:vi},{Origin:'https://example.com'})).status,403);
 assert.equal((await req('/editor/api/save',writer,{draft:vi},{'X-CSRF-Token':'wrong'})).status,403);
 const seo=await (await req('/editor/api/seo',writer,{draft:vi})).json();assert.equal(seo.draft.body,vi.body);assert.ok(seo.draft.description);assert.ok(seo.checks.length);
 let saved=await (await req('/editor/api/save',writer,{draft:seo.draft})).json();assert.match(saved.path,/^\/vi\/tin-tuc\//);
 assert.equal((await req(saved.path)).status,404);
 const image=await (await req('/editor/api/image?id='+saved.id,writer,png)).json();
 assert.equal((await req('/news-media/'+image.id)).status,404);
 const draft={...seo.draft,images:[{id:image.id,alt:'Ảnh thử nghiệm nội bộ'}]};
 saved=await (await req('/editor/api/save',writer,{id:saved.id,revision:saved.revision,draft})).json();
 assert.equal((await req('/editor/api/export',writer,{id:saved.id,revision:0,format:'html'})).status,409);
 for(const format of ['html','md','json']){
  const r=await req('/editor/api/export',writer,{id:saved.id,revision:saved.revision,format});assert.equal(r.status,200);assert.match(r.headers.get('content-disposition'),/attachment/);assert.match(r.headers.get('cache-control'),/no-store/);
  const text=await r.text();if(format==='html'){assert.match(text,/data:image\/png;base64,/);assert.doesNotMatch(text,/<script|googletagmanager|adsbygoogle/)}
  if(format==='json'){const file=JSON.parse(text);assert.equal(file.draft.body,vi.body);assert.equal(file.images[0].data,Buffer.from(png).toString('base64'))}
  if(format==='md'){assert.match(text,/language: vi/);assert.match(text,/Ảnh thử nghiệm nội bộ/)}
 }
 const preview=await (await req('/editor/api/preview',writer,{id:saved.id})).json();assert.match(preview.html,/noindex/);assert.doesNotMatch(preview.html,/adsbygoogle/);
 const published=await (await req('/editor/api/publish',writer,{id:saved.id,revision:saved.revision})).json();assert.ok(published.ok);
 const publicArticle=await (await req(saved.path)).text();assert.match(publicArticle,/rel="canonical"/);assert.match(publicArticle,/application\/ld\+json/);assert.match(publicArticle,/href="\/vi\/editor"/);
 assert.equal((await req('/news-media/'+image.id)).status,200);
 assert.equal((await req('/editor/api/save',writer,{id:saved.id,revision:1,draft})).status,409);
 const updated=await (await req('/editor/api/save',writer,{id:saved.id,revision:published.revision,draft:{...draft,title:'Bản nháp chưa công khai mới'}})).json();
 assert.doesNotMatch(await (await req(saved.path)).text(),/Bản nháp chưa công khai mới/);
 assert.equal((await req('/editor/api/unpublish',writer,{id:saved.id,revision:updated.revision})).status,200);
 assert.equal((await req(saved.path)).status,404);assert.equal((await req('/news-media/'+image.id)).status,404);
 // Existing sessions without a role row retain the original editor capability.
 const token='a'.repeat(64);db.sql.prepare('INSERT INTO editor_sessions VALUES(?,?,?)').run(createHash('sha256').update(token).digest('hex'),'legacy-csrf',Date.now()+10000);
 const legacy=await (await req('/editor/api/posts',{cookie:'editor_session='+token,csrf:'legacy-csrf'})).json();assert.equal(legacy.posts.length,2);
 await req('/editor/api/logout',writer,{});assert.equal((await req('/editor/api/posts',writer)).status,401);
 assert.equal((await req('/editor/api/login',null,{username:'vnwriter',password:'wrong'},{'CF-Connecting-IP':'192.0.2.250'})).status,401);
 db.sql.close();
});
