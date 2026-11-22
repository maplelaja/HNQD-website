export type NewsDraft = {title:string;body:string;description:string;seoTitle:string;language:'zh'|'vi';images:{id:string;alt:string}[]};
export const escapeHtml=(value:unknown)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function detectLanguage(text:string):'zh'|'vi'|null {
 const han=(text.match(/[\u3400-\u9fff]/g)||[]).length;
 const latin=(text.match(/[a-zA-ZÀ-ỹ]/g)||[]).length;
 const vi=(text.match(/\b(?:và|của|luật|doanh|nghiệp|tại|trong|công|việt|khách|hàng|hoạt|động)\b/giu)||[]).length;
 if(han>=5&&han>latin/3)return 'zh';
 if(latin>20&&(vi>=2||/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉĩọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(text)))return 'vi';
 return null;
}
export function cleanDraft(value:any):NewsDraft {
 if(!value||typeof value!=='object')throw Error('稿件格式不正确。');
 const title=String(value.title||'').trim(),body=String(value.body||'').trim();
 if(title.length<3||title.length>180||body.length<30||body.length>60000)throw Error('标题需3–180字，正文需30–60000字。');
 const language=value.language==='auto'?detectLanguage(title+' '+body):value.language;
 if(language!=='zh'&&language!=='vi')throw Error('无法可靠识别语言，请选择中文或越南语。');
 const images:{id:string;alt:string}[]=Array.isArray(value.images)?value.images:[];
 if(images.length>8)throw Error('每篇最多8张照片。');
 for(const image of images)if(!/^[a-f0-9-]{36}$/.test(image.id)||typeof image.alt!=='string'||image.alt.length>240)throw Error('照片说明或编号不正确。');
 return {title,body,language,seoTitle:String(value.seoTitle||title).trim().slice(0,180),description:String(value.description||'').trim().slice(0,320),images:images.map(i=>({id:i.id,alt:i.alt.trim()}))};
}
export function optimizeDraft(d:NewsDraft):NewsDraft {
 const text=d.body.replace(/^#+\s*/gm,'').replace(/\s+/g,' ').trim();
 return {...d,seoTitle:d.title.slice(0,d.language==='zh'?35:65),description:text.slice(0,d.language==='zh'?100:160),images:d.images.map((im,i)=>({...im,alt:im.alt||`${d.title} — ${d.language==='zh'?'活动照片':'Ảnh hoạt động'} ${i+1}`}))};
}
export function bodyHtml(body:string){return body.split(/\n\s*\n/).filter(Boolean).map(p=>p.startsWith('## ')?`<h2>${escapeHtml(p.slice(3))}</h2>`:`<p>${escapeHtml(p).replace(/\n/g,'<br>')}</p>`).join('');}
export function imageMime(bytes:Uint8Array):string|null {if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'image/jpeg';if([137,80,78,71,13,10,26,10].every((x,i)=>bytes[i]===x))return 'image/png';if(new TextDecoder().decode(bytes.slice(0,4))==='RIFF'&&new TextDecoder().decode(bytes.slice(8,12))==='WEBP')return 'image/webp';return null;}
