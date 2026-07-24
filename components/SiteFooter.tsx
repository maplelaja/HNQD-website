import Link from "next/link";
import { primaryNav, site } from "@/lib/site";

export function SiteFooter() {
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
            扎根越南、理解中国企业，以国际化视野处理法律、交易、财税与经营问题。
          </p>
        </div>
        <div>
          <p className="footer-title">网站导航</p>
          <div className="footer-links">
            {primaryNav.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">河内办公室</p>
          <address>{site.address}</address>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phoneVietnam.replace(/\s/g, "")}`}>{site.phoneVietnam}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 {site.name}</p>
        <p>
          本网站内容仅供一般信息参考，不构成针对具体事项的法律、税务或投资意见。正式服务须经利益冲突审查、范围确认与书面委托。
        </p>
      </div>
    </footer>
  );
}

