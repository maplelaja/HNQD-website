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
          <Link prefetch={false} className="brand brand--light" href={isVietnamese ? "/vi" : "/"}>
            <span className="brand__mark">和</span>
            <span className="brand__type">
              <strong>{site.name}</strong>
              <small>{site.vietnameseName}</small>
            </span>
          </Link>
          <p className="footer-intro">
            {isVietnamese
              ? "Hỗ trợ doanh nghiệp và doanh nhân Việt Nam cần luật sư Trung Quốc để bảo vệ quyền lợi tại Trung Quốc về hợp đồng, công nợ và tranh chấp. Trao đổi bằng tiếng Việt, phối hợp theo từng vụ việc."
              : "扎根河内，协同中方律师与越南律师，为在越南的中国企业家提供合同、用工、合规、投融资及争议解决法律支持。"}
          </p>
        </div>
        <div>
          <p className="footer-title">{isVietnamese ? "Điều hướng" : "网站导航"}</p>
          <div className="footer-links">
            <a href={isVietnamese ? '/vi/tin-tuc' : '/news'}>{isVietnamese ? 'Tin tức & hoạt động' : '律所动态'}</a>
            <a href={isVietnamese ? "/vi/editor" : "/editor"}>{isVietnamese ? 'Biên tập viên' : '员工编辑入口'}</a>
            <Link prefetch={false} href={isVietnamese ? '/vi/thong-tin-phap-ly' : '/credentials'}>{isVietnamese ? 'Thông tin pháp lý & giấy phép' : '律所与律师证照'}</Link>
            {navItems.map((item) => (
              <Link prefetch={false} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link prefetch={false} href={isVietnamese ? "/vi/chinh-sach-bao-mat" : "/privacy"}>
              {isVietnamese ? "Chính sách bảo mật" : "隐私政策"}
            </Link>
            <Link prefetch={false} href={isVietnamese ? "/vi/dieu-khoan-su-dung" : "/terms"}>
              {isVietnamese ? "Điều khoản sử dụng" : "使用条款"}
            </Link>
          </div>
        </div>
        <div>
          <p className="footer-title">{isVietnamese ? "Văn phòng Hà Nội" : "河内办公室"}</p>
          <address>{site.address}</address>
          {isVietnamese && <p>Email và Zalo: {vietnameseContact.name}</p>}
          <a href={`mailto:${email}`}>{email}</a>
          {isVietnamese && <p>Điện thoại: {vietnameseContact.phoneName}</p>}
          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          {isVietnamese && <><Link prefetch={false} href="/vi/lien-he">Kết nối qua Zalo →</Link><Link prefetch={false} href="/vi/cam-nang-trung-quoc">Cẩm nang Trung Quốc cho người Việt →</Link></>}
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
