import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const input = path.resolve(process.argv[2] || '../../越南朋友走进中国_系列文章_2026-11-16/vietnamese');
const basePath = '/vi/cam-nang-trung-quoc';
const topics = [
  {id:'nhap-canh',title:'Nhập cảnh và giấy tờ',description:'Chọn diện nhập cảnh, đọc thời hạn và chuẩn bị việc cần làm khi đến Trung Quốc.',from:1,to:5},
  {id:'lam-viec',title:'Làm việc tại Trung Quốc',description:'Giấy phép, hợp đồng, tiền lương, bảo hiểm và chuyển việc.',from:6,to:8},
  {id:'giao-thuong',title:'Giao thương với doanh nghiệp Trung Quốc',description:'Thẩm tra đối tác, hợp đồng, chuyển tiền, nghiệm thu và bảo vệ thương hiệu.',from:9,to:13},
  {id:'dau-tu',title:'Đầu tư và quản trị doanh nghiệp',description:'Lựa chọn mô hình, góp vốn, quản lý con dấu, tài khoản và rút vốn.',from:14,to:17},
  {id:'doi-song',title:'Du lịch và đời sống',description:'Thanh toán, đi lại, tiêu dùng, y tế, bảo hiểm và an toàn.',from:18,to:20},
  {id:'gia-dinh',title:'Học tập, gia đình và nhà ở',description:'Du học, thực tập, hôn nhân, thuê nhà, con cái và cư trú lâu dài.',from:21,to:24},
  {id:'tro-giup',title:'Khi cần trợ giúp',description:'Mất hộ chiếu, quá hạn và chuẩn bị hồ sơ khi có tranh chấp.',from:25,to:26},
];
const descriptions = [
 'Cẩm nang cho người Việt đến Trung Quốc: nhập cảnh, làm việc, giao thương, đầu tư, du lịch, học tập và gia đình; cách đọc và sử dụng 26 bài hướng dẫn.',
 'Người Việt đến Trung Quốc cần thị thực nào? Phân biệt du lịch, thương mại, làm việc và điều kiện miễn thị thực quá cảnh 240 giờ, Hải Nam 30 ngày.',
 'Cách đọc hạn nhập cảnh, số lần nhập cảnh và thời gian lưu trú trên thị thực Trung Quốc; chuẩn bị gia hạn và tránh nhầm ngày hết hạn.',
 'Công tác, đàm phán hay thực hiện công việc ngắn hạn tại Trung Quốc: phân biệt mục đích chuyến đi và kiểm tra thủ tục trước khi khởi hành.',
 'Chuẩn bị giấy tờ Việt Nam dùng tại Trung Quốc: xác nhận yêu cầu của nơi tiếp nhận, Apostille, bản dịch, thời hạn và thông tin thống nhất.',
 'Sau khi nhập cảnh Trung Quốc: đăng ký lưu trú, kiểm tra thời hạn cư trú và lưu giấy tờ; lưu ý đăng ký ngoài khách sạn qua hệ thống trực tuyến.',
 'Trước khi nhận việc tại Trung Quốc, người lao động Việt Nam cần kiểm tra người sử dụng lao động, giấy phép làm việc và giấy tờ cư trú phù hợp.',
 'Hợp đồng lao động tại Trung Quốc cho người Việt: xác định tiền lương, thuế, bảo hiểm xã hội, thời gian làm việc và cách lưu chứng cứ.',
 'Đổi việc hoặc nghỉ việc tại Trung Quốc: kiểm tra hợp đồng, bàn giao, giấy phép làm việc, cư trú, tiền lương và thời hạn giải quyết tranh chấp.',
 'Thẩm tra công ty Trung Quốc trước khi ký hoặc chuyển tiền: tên pháp lý, mã đăng ký, người đại diện, năng lực nhà máy và vai trò từng bên.',
 'Ký hợp đồng với công ty Trung Quốc: xác định chủ thể, thẩm quyền ký, chất lượng, thanh toán, luật áp dụng và điều khoản giải quyết tranh chấp.',
 'Chuyển tiền cho đối tác Trung Quốc: kiểm tra chủ tài khoản, thay đổi tài khoản, thanh toán bên thứ ba, tiền đặt cọc và điều kiện hoàn tiền.',
 'Mua hàng từ Trung Quốc: thỏa thuận giao nhận, tiêu chuẩn chất lượng, nghiệm thu, thông báo sai sót và chứng cứ khi hàng không đúng hợp đồng.',
 'Bảo vệ nhãn hiệu và công nghệ khi hợp tác tại Trung Quốc: đăng ký, bảo mật, quyền sử dụng, dữ liệu và phân biệt luật hiện hành với luật sắp có hiệu lực.',
 'Doanh nghiệp Việt Nam có cần lập công ty tại Trung Quốc? So sánh giao dịch xuyên biên giới, đại lý và hiện diện kinh doanh; kiểm tra ngành nghề.',
 'Lập công ty tại Trung Quốc: vốn đăng ký, thời hạn góp vốn, trách nhiệm hữu hạn, điều lệ và nghĩa vụ đối với hoạt động đầu tư ra nước ngoài của Việt Nam.',
 'Quản lý công ty Trung Quốc: phân quyền con dấu, tài khoản ngân hàng, người đại diện, chữ ký và lưu trữ hồ sơ để hạn chế rủi ro quản trị.',
 'Lợi nhuận, chuyển tiền và rút vốn khỏi công ty tại Trung Quốc: phân biệt tiền công ty và tiền chủ sở hữu, nghĩa vụ thuế, thanh lý và chấm dứt nghĩa vụ.',
 'Người Việt sinh sống và đi lại tại Trung Quốc: chuẩn bị SIM, thanh toán, tài khoản, vé tàu, giấy tờ và bảo vệ thông tin cá nhân.',
 'Du lịch, đặt phòng và mua hàng tại Trung Quốc: kiểm tra điều kiện hủy, hoàn tiền, quyền người tiêu dùng và cách lưu chứng cứ khi khiếu nại.',
 'Y tế, bảo hiểm và an toàn tại Trung Quốc: chuẩn bị hồ sơ sức khỏe, phạm vi bảo hiểm, xử lý tình huống khẩn cấp và bảo vệ thông tin cá nhân.',
 'Du học và thực tập tại Trung Quốc: phân biệt học tập, thực tập và làm việc; kiểm tra sự đồng ý của trường và thủ tục cư trú trước khi bắt đầu.',
 'Người Việt kết hôn hoặc đoàn tụ gia đình tại Trung Quốc: xác nhận nơi đăng ký, giấy tờ, Apostille và thủ tục cư trú riêng biệt.',
 'Thuê nhà và mua nhà tại Trung Quốc: xác minh chủ nhà, hợp đồng, tiền đặt cọc, đăng ký lưu trú và điều kiện mua nhà theo địa phương.',
 'Con cái và cư trú lâu dài tại Trung Quốc: giấy khai sinh, quốc tịch, hộ chiếu, học tập, thay đổi giấy tờ và điều kiện thường trú.',
 'Mất hộ chiếu, quá hạn lưu trú hoặc bị từ chối nhập cảnh Trung Quốc: lưu thông tin, liên hệ cơ quan có thẩm quyền và tránh tiếp tục dùng giấy tờ đã mất.',
 'Có tranh chấp tại Trung Quốc: chuẩn bị diễn biến, hợp đồng, chứng từ, trao đổi điện tử, mục tiêu xử lý và các thời hạn cần luật sư kiểm tra.',
];
const services = {
 '09':['tham-tra-cong-ty-trung-quoc','hop-dong-voi-doi-tac-trung-quoc'],
 '10':['hop-dong-voi-doi-tac-trung-quoc','tranh-chap-voi-cong-ty-trung-quoc'],
 '11':['thu-hoi-cong-no-tai-trung-quoc','tham-tra-cong-ty-trung-quoc'],
 '12':['tranh-chap-voi-cong-ty-trung-quoc','hop-dong-voi-doi-tac-trung-quoc'],
 '13':['hop-dong-voi-doi-tac-trung-quoc'],
 '14':['tham-tra-cong-ty-trung-quoc'],
 '15':['hop-dong-voi-doi-tac-trung-quoc'],
 '16':['hop-dong-voi-doi-tac-trung-quoc'],
 '17':['tranh-chap-voi-cong-ty-trung-quoc'],
 '26':['tranh-chap-voi-cong-ty-trung-quoc','thu-hoi-cong-no-tai-trung-quoc'],
};
const filenames=fs.readdirSync(input).filter(f=>/^\d{2}_.+\.md$/.test(f)).sort();
if(filenames.length!==27)throw new Error('Expected introduction and 26 articles');
const linkMap=new Map(filenames.map(f=>[f,`${basePath}/${f.replace(/^\d{2}_/,'').replace(/\.md$/,'')}`]));
const report=[];
const articles=filenames.map(filename=>{
 const raw=fs.readFileSync(path.join(input,filename),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
 if(/[\u3400-\u9fff]/u.test(raw))throw new Error('Chinese text in Vietnamese publication: '+filename);
 const id=filename.slice(0,2), n=Number(id), slug=filename.replace(/^\d{2}_/,'').replace(/\.md$/,'');
 const title=raw.match(/^# (.+)$/m)?.[1];if(!title)throw new Error('Missing title');
 let body=raw.replace(/^---\n[\s\S]*?\n---\s*/,'').replace(/^# [^\n]+\n+/,'').replace(/^\*Cùng bạn Việt[^\n]+\n+/,'');
 body=body.replace(/\]\(([^)]+\.md)(#[^)]*)?\)/g,(_,file,hash='')=>{
  if(!linkMap.has(file))throw new Error('Unresolved link: '+file);return `](${linkMap.get(file)}${hash})`;
 });
 // State the reference date without implying an identified lawyer has signed off.
 body=body.replace('Kiểm tra pháp luật ngày 16/11/2026.','Mốc đối chiếu tài liệu: 16/11/2026.');
 const toc=[];let headingIndex=0;
 const renderer=new marked.Renderer();
 renderer.heading=function({tokens,depth}){
  if(depth<2||depth>3)throw new Error('Unexpected heading depth');
  const text=this.parser.parseInline(tokens), plain=sanitizeHtml(text,{allowedTags:[],allowedAttributes:{}});
  const anchor=`muc-${++headingIndex}`;toc.push({id:anchor,title:plain,level:depth});
  return `<h${depth} id="${anchor}">${text}</h${depth}>\n`;
 };
 const html=sanitizeHtml(marked.parse(body,{gfm:true,renderer}),{allowedTags:sanitizeHtml.defaults.allowedTags,allowedAttributes:{a:['href','title'],h2:['id'],h3:['id']},allowedSchemes:['http','https','mailto']});
 const citations=[...new Set([...body.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(m=>m[1]))];
 if(!citations.length)throw new Error('Missing references');
 report.push({id,filename,sha256:crypto.createHash('sha256').update(raw).digest('hex'),url:`https://vietnamlawyers.ai${basePath}/${slug}`,citations:citations.length});
 return {id,slug,title,description:descriptions[n],topic:n===0?'loi-mo-dau':topics.find(t=>n>=t.from&&n<=t.to).id,html,toc,citations,services:services[id]||[],readingMinutes:Math.max(2,Math.ceil(body.split(/\s+/).length/180))};
});
fs.writeFileSync('content/vietnamese-guide.json',JSON.stringify({title:'Cùng bạn Việt tìm hiểu Trung Quốc',basePath,publishedOn:'2026-11-16',referenceDate:'2026-11-16',topics,articles}));
fs.writeFileSync('docs/vietnamese-guide-import-report.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({imported:articles.length,topics:topics.length,unresolvedLinks:0,publicLanguage:'vi'}));
