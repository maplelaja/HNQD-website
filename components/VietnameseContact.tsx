import { SiteImage } from "@/components/SiteImage";
import { vietnameseContact as contact } from '@/lib/vietnamese-contact';

export function VietnameseContact() {
  return <section aria-label="Thông tin liên hệ luật sư">
    <h2>Trao đổi với luật sư</h2>
    <h3>Điện thoại: {contact.phoneName}</h3>
    <p><a href={`tel:${contact.telephone}`}>{contact.phone}</a><br/>Trong nước: {contact.phoneLocal}</p>
    <h3>Email và Zalo: {contact.name} (Franc Liu)</h3>
    <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    <p>Quét mã QR bằng Zalo hoặc mở ảnh để lưu mã trên điện thoại.</p>
    <a href={contact.zaloQr} target="_blank" rel="noreferrer" aria-label="Mở mã QR Zalo của Luật sư Phong">
      <SiteImage src={contact.zaloQr} alt="Mã QR Zalo của Luật sư Phong – Franc Liu" width={984} height={1200} style={{width:'100%',maxWidth:360,height:'auto'}} />
    </a>
  </section>;
}
