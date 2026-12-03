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
 if(!value||typeof value!=='object')throw Error('稿件格式不正确 / Dữ liệu bài viết không hợp lệ');
 const title=String(value.title||'').trim(),body=String(value.body||'').trim();
 if(title.length<3||title.length>180||body.length<30||body.length>60000)throw Error('标题需3–180字，正文需30–60000字 / Tiêu đề 3–180 ký tự; nội dung 30–60000 ký tự');
 const language=value.language==='auto'?detectLanguage(title+' '+body):value.language;
 if(language!=='zh'&&language!=='vi')throw Error('无法可靠识别语言，请选择中文或越南语 / Chọn tiếng Trung hoặc tiếng Việt');
 const images:{id:string;alt:string}[]=Array.isArray(value.images)?value.images:[];
 if(images.length>8)throw Error('每篇最多8张照片 / Tối đa 8 ảnh mỗi bài');
 for(const image of images)if(!/^[a-f0-9-]{36}$/.test(image.id)||typeof image.alt!=='string'||image.alt.length>240)throw Error('照片说明或编号不正确 / Mã hoặc mô tả ảnh không hợp lệ');
 return {title,body,language,seoTitle:String(value.seoTitle||title).trim().slice(0,180),description:String(value.description||'').trim().slice(0,320),images:images.map(i=>({id:i.id,alt:i.alt.trim()}))};
}
export function optimizeDraft(d:NewsDraft):NewsDraft {
 const text=d.body.replace(/^#+\s*/gm,'').replace(/\s+/g,' ').trim();
 const shorten=(value:string,limit:number)=>{if(value.length<=limit)return value;let cut=value.slice(0,limit);if(d.language==='vi'&&value[limit]!==' '&&cut.lastIndexOf(' ')>limit/2)cut=cut.slice(0,cut.lastIndexOf(' '));return cut.trimEnd();};
 // Keep intentional metadata and the source body. SEO suggestions never invent legal facts.
 return {...d,seoTitle:shorten(d.seoTitle||d.title,d.language==='zh'?35:65),description:d.description||shorten(text,d.language==='zh'?100:160),images:d.images.map((im,i)=>({...im,alt:im.alt||`${d.title} — ${d.language==='zh'?'配图':'Minh họa'} ${i+1}`}))};
}
export function seoChecks(d:NewsDraft):string[]{
 const vi=d.language==='vi',notes:string[]=[];
 if(d.seoTitle.length>(vi?65:35))notes.push(vi?'Rút gọn tiêu đề tìm kiếm nếu phù hợp, giữ đúng chủ đề.':'建议精简搜索标题，保留准确主题。');
 if(!d.description)notes.push(vi?'Thêm mô tả tìm kiếm tóm tắt đúng nội dung.':'补充准确的搜索摘要。');
 if(d.body.length>1200&&!/^##\s+\S/m.test(d.body))notes.push(vi?'Chia bài dài bằng tiêu đề phụ (##), theo nội dung thực tế.':'长文建议用 ## 添加符合实际内容的小标题。');
 if(d.images.some(im=>!im.alt))notes.push(vi?'Mô tả đúng nội dung của từng ảnh trước khi xuất bản.':'发布前为每张照片补充准确说明。');
 notes.push(vi?'Kiểm tra nguồn, ngày hiệu lực và phạm vi áp dụng của thông tin pháp luật; không thêm từ khóa không liên quan.':'核对法源、时效和适用范围，不添加无关关键词。');
 return notes;
}
export function bodyHtml(body:string){return body.split(/\n\s*\n/).filter(Boolean).map(p=>p.startsWith('## ')?`<h2>${escapeHtml(p.slice(3))}</h2>`:`<p>${escapeHtml(p).replace(/\n/g,'<br>')}</p>`).join('');}
export function imageMime(bytes:Uint8Array):string|null {if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'image/jpeg';if([137,80,78,71,13,10,26,10].every((x,i)=>bytes[i]===x))return 'image/png';if(new TextDecoder().decode(bytes.slice(0,4))==='RIFF'&&new TextDecoder().decode(bytes.slice(8,12))==='WEBP')return 'image/webp';return null;}
