// Run from the repository root. Password is read without echo and never persisted.
const crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const names={editor:'EDITOR_PASSWORD_HASH',vnwriter:'VNWRITER_PASSWORD_HASH'};
const secretName=names[process.argv[2]];
if(!secretName){console.error('Usage: node scripts/set-editor-password.cjs editor|vnwriter');process.exit(1)}
process.stdout.write('Ready for password on stdin (hidden).\n');
if(process.stdin.isTTY)process.stdin.setRawMode(true);
process.stdin.resume();
let password='';
process.stdin.on('data',chunk=>{
 const text=chunk.toString();if(text.includes('\u0003'))process.exit(130);
 password+=text;
 if(/[\r\n]/.test(password)){
  password=password.replace(/[\r\n]+$/,'');
  if(password.length<10||password.length>200){console.error('Password must contain 10–200 characters.');process.exit(1)}
  const salt=crypto.randomBytes(24).toString('hex');
  const hash=salt+':'+crypto.pbkdf2Sync(password,salt,100000,32,'sha256').toString('hex');password='';
  const result=spawnSync(process.execPath,['node_modules/wrangler/bin/wrangler.js','secret','put',secretName,'--config','wrangler.jsonc'],{input:hash+'\n',encoding:'utf8'});
  // Wrangler output may contain account metadata; do not echo it or the secret.
  console.log(result.status===0?'Password hash stored in Cloudflare secret.':'Secret configuration failed. Check Cloudflare authentication.');
  process.exit(result.status===0?0:1);
 }
});
