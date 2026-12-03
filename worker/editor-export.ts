import {bodyHtml, escapeHtml as e, type NewsDraft} from './editor-core';

export type ExportImage = {id:string; mime:string; data:string};
export function exportArticle(draft:NewsDraft, images:ExportImage[], format:string) {
  if(format==='json')return {type:'application/json; charset=utf-8',extension:'json',content:JSON.stringify({version:1,exportedAt:new Date().toISOString(),draft,images},null,2)};
  if(format==='md'){
    const meta=['---',`title: ${JSON.stringify(draft.title)}`,`seoTitle: ${JSON.stringify(draft.seoTitle)}`,`description: ${JSON.stringify(draft.description)}`,`language: ${draft.language}`,'---'];
    const captions=draft.images.map((im,i)=>`${i+1}. ${im.alt}`).join('\n');
    return {type:'text/markdown; charset=utf-8',extension:'md',content:meta.join('\n')+'\n\n# '+draft.title+'\n\n'+draft.body+(captions?'\n\n## '+(draft.language==='vi'?'Mô tả ảnh':'图片说明')+'\n\n'+captions:'')+'\n'};
  }
  if(format!=='html')throw Error('请选择HTML、Markdown或JSON / Chọn HTML, Markdown hoặc JSON');
  const figures=draft.images.map(im=>{const asset=images.find(a=>a.id===im.id);if(!asset||!/^image\/(jpeg|png|webp)$/.test(asset.mime)||!/^[A-Za-z0-9+/=]+$/.test(asset.data))throw Error('图片导出失败 / Không thể xuất ảnh');return `<figure><img src="data:${asset.mime};base64,${asset.data}" alt="${e(im.alt)}"><figcaption>${e(im.alt)}</figcaption></figure>`}).join('');
  return {type:'text/html; charset=utf-8',extension:'html',content:`<!doctype html><html lang="${draft.language==='vi'?'vi':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>${e(draft.seoTitle)}</title><meta name="description" content="${e(draft.description)}"><style>body{max-width:820px;margin:40px auto;padding:0 20px;font:18px/1.7 system-ui,sans-serif;color:#172c40;overflow-wrap:anywhere}img{max-width:100%;height:auto}figure{margin:24px 0}h1{line-height:1.3}figcaption{font-size:15px}</style></head><body><main><article><h1>${e(draft.title)}</h1>${bodyHtml(draft.body)}${figures}</article></main></body></html>`};
}
