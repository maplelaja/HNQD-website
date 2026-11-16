import { SiteImage } from "@/components/SiteImage";
import { vietnameseContact as contact } from '@/lib/vietnamese-contact';

export function VietnameseContact() {
  return <section aria-label="Liên hệ Luật sư Phong">
    <h2>{contact.name}</h2>
    <p>Luật sư thành viên cao cấp · Franc Liu</p>
    <p><a href={`mailto:${contact.email}`}>{contact.email}</a><br/><a href={`tel:${contact.telephone}`}>{contact.phone}</a><br/>Trong nước: {contact.phoneLocal}</p>
    <h3>Kết nối qua Zalo</h3>
    <p>Quét mã QR bằng Zalo hoặc mở ảnh để lưu mã trên điện thoại.</p>
    <a href={contact.zaloQr} target="_blank" rel="noreferrer" aria-label="Mở mã QR Zalo của Luật sư Phong">
      <SiteImage src={contact.zaloQr} alt="Mã QR Zalo của Luật sư Phong – Franc Liu" width={984} height={1200} style={{width:'100%',maxWidth:360,height:'auto'}} />
    </a>
  </section>;
}
