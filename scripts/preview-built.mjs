import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import worker from '../dist/server/index.js';
const root=path.resolve('dist/client');
const types={'.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.txt':'text/plain'};
async function asset(request){const name=path.resolve(root,'.'+decodeURIComponent(new URL(request.url).pathname));if(!name.startsWith(root+path.sep))return new Response('',{status:404});try{return new Response(await fs.readFile(name),{headers:{'content-type':types[path.extname(name)]||'application/octet-stream'}});}catch{return new Response('',{status:404});}}
http.createServer(async(req,res)=>{try{const request=new Request('http://'+(req.headers.host||'127.0.0.1:3006')+req.url,{method:req.method,headers:req.headers});const response=await worker.fetch(request,{ASSETS:{fetch:asset}},{waitUntil(){},passThroughOnException(){}});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch{res.writeHead(500);res.end('Preview error');}}).listen(Number(process.env.PORT || 3006),'127.0.0.1',()=>console.log('Preview http://127.0.0.1:3006'));
