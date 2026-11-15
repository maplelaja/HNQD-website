"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, site, vietnamesePrimaryNav } from "@/lib/site";
import { vietnameseContact } from '@/lib/vietnamese-contact';

export function SiteFooter() {
  const pathname = usePathname();
  const isVietnamese = pathname.startsWith("/vi");
  const navItems = isVietnamese ? vietnamesePrimaryNav : primaryNav;
  const email = isVietnamese ? vietnameseContact.email : site.email;
  const phone = isVietnamese ? vietnameseContact.phone : site.phoneVietnam;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand brand--light" href="/">
            <span className="brand__mark">和</span>
            <span className="brand__type">
              <strong>{site.name}</strong>
              <small>{site.vietnameseName}</small>
            </span>
          </Link>
          <p className="footer-intro">
            {isVietnamese
              ? "Cố vấn mở rộng tại Việt Nam cho doanh nhân, kết nối pháp lý, giao dịch, tài chính, quản trị và triển khai tại chỗ."
              : "企业家的越南拓展顾问：扎根越南、理解中国企业，以国际化视野处理法律、交易、财税、治理与经营问题。"}
          </p>
        </div>
        <div>
          <p className="footer-title">{isVietnamese ? "Điều hướng" : "网站导航"}</p>
          <div className="footer-links">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">{isVietnamese ? "Văn phòng Hà Nội" : "河内办公室"}</p>
          <address>{site.address}</address>
          {isVietnamese && <p>{vietnameseContact.name}</p>}
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          {isVietnamese && <Link href="/vi/lien-he">Kết nối qua Zalo →</Link>}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 {site.name}</p>
        <p>
          {isVietnamese
            ? "Nội dung website chỉ mang tính thông tin chung, không phải ý kiến pháp lý, thuế hoặc đầu tư cho trường hợp cụ thể. Dịch vụ chính thức cần kiểm tra xung đột lợi ích, xác định phạm vi và ký hợp đồng bằng văn bản."
            : "本网站内容仅供一般信息参考，不构成针对具体事项的法律、税务或投资意见。正式服务须经利益冲突审查、范围确认与书面委托。"}
        </p>
      </div>
    </footer>
  );
}
