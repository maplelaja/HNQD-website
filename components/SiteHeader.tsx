"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languageNav, primaryNav, site, vietnamesePrimaryNav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isVietnamese = pathname.startsWith("/vi");
  const pairs: Record<string,string> = {'/':'/vi','/about':'/vi/gioi-thieu','/services':'/vi/dich-vu','/team':'/vi/doi-ngu','/insights':'/vi/goc-nhin','/contact':'/vi/lien-he','/professionals/chen-jinlin':'/vi/chuyen-gia/chen-jinlin','/professionals/feng-liu':'/vi/chuyen-gia/feng-liu'};
  const chinesePath = isVietnamese ? Object.keys(pairs).find(key=>pairs[key]===pathname) || '/' : pathname;
  const languageHref = (href:string) => href === '/vi' ? pairs[chinesePath] || '/vi' : chinesePath;
  const navItems = isVietnamese ? vietnamesePrimaryNav : primaryNav;
  const ctaHref = isVietnamese ? "/vi/lien-he" : "/contact";
  const ctaLabel = isVietnamese ? "Trao đổi vụ việc" : "预约事项研判";
  return (
    <>
      <div className="legal-strip">
        <div className="container legal-strip__inner">
          <span>{site.vietnameseName}</span>
          <span className="legal-strip__meta">HANOI · VIETNAM</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="brand" href="/" aria-label="返回越南和义观达律师事务所首页">
            <span className="brand__mark">和</span>
            <span className="brand__type">
              <strong>越南和义观达</strong>
              <small>HNQD VIETNAM LAW FIRM</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="主导航">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="language-nav" aria-label="语言选择">
            {languageNav.map((item) => (
              <Link href={languageHref(item.href)} key={item.href} title={item.longLabel}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="button button--small button--dark header-cta" href={ctaHref}>
            {ctaLabel}
          </Link>

          <details className="mobile-menu">
            <summary aria-label="打开导航">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="移动端导航">
              {navItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <div className="mobile-language-nav" aria-label="语言选择">
                {languageNav.map((item) => (
                  <Link href={languageHref(item.href)} key={item.href}>
                    {item.longLabel}
                  </Link>
                ))}
              </div>
              <Link className="button button--dark" href={ctaHref}>
                {ctaLabel}
              </Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
