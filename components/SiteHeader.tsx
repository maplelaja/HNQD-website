"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { reflectionPairs } from "@/lib/reflection-paths";
import { languageNav, primaryNav, site, vietnamesePrimaryNav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menuRef.current) menuRef.current.open = false; }, [pathname]);
  const isVietnamese = pathname.startsWith("/vi");
  const pairs: Record<string,string> = {'/':'/vi','/about':'/vi/gioi-thieu','/services':'/vi/dich-vu','/team':'/vi/doi-ngu','/insights':'/vi/goc-nhin','/contact':'/vi/lien-he','/credentials':'/vi/thong-tin-phap-ly','/privacy':'/vi/chinh-sach-bao-mat','/terms':'/vi/dieu-khoan-su-dung','/professionals/chen-jinlin':'/vi/chuyen-gia/chen-jinlin','/professionals/feng-liu':'/vi/chuyen-gia/feng-liu'};
  Object.assign(pairs, reflectionPairs);
  const chinesePath = isVietnamese ? Object.keys(pairs).find(key=>pairs[key]===pathname) || '/' : pathname;
  // Full document navigation lets the server remember an explicit choice, even without JS.
  const languageHref = (href:string) => `${href === '/vi' ? pairs[chinesePath] || '/vi' : chinesePath}?lang=${href === '/vi' ? 'vi' : 'zh'}`;
  const navItems = isVietnamese ? vietnamesePrimaryNav : primaryNav;
  const ctaHref = isVietnamese ? "/vi/lien-he" : "/contact";
  const ctaLabel = isVietnamese ? "Trao đổi vụ việc" : "预约事项研判";
  return (
    <header className="site-header">
      <div className="legal-strip">
        <div className="container legal-strip__inner">
          <span lang="vi">{site.vietnameseName}</span>
          <span className="legal-strip__meta">HANOI · VIETNAM</span>
        </div>
      </div>

        <div className="container site-header__inner">
          <Link prefetch={false} className="brand" href={isVietnamese ? "/vi" : "/"} aria-label={isVietnamese ? "Trang chủ HNQD dành cho khách hàng Việt Nam" : "返回越南和义观达律师事务所首页"}>
            <span className="brand__mark">和</span>
            <span className="brand__type">
              <strong lang="zh-CN">越南和义观达</strong>
              <small lang="en">HNQD VIETNAM LAW FIRM</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label={isVietnamese ? "Điều hướng chính" : "主导航"}>
            {navItems.map((item) => (
              <Link prefetch={false} href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="language-nav" aria-label={isVietnamese ? "Chọn ngôn ngữ và nhu cầu" : "选择语言与服务需求"}>
            {languageNav.map((item) => (
              <a href={languageHref(item.href)} key={item.href} title={item.longLabel} lang={item.href === "/vi" ? "vi" : "zh-CN"} aria-label={item.href === "/vi" ? "Tiếng Việt — Khách hàng Việt Nam cần luật sư Trung Quốc" : "中文 — 在越南经营的中国企业"}>
                {item.label}
              </a>
            ))}
          </nav>

          <Link prefetch={false} className="button button--small button--dark header-cta" href={ctaHref}>
            {ctaLabel}
          </Link>

          <details className="mobile-menu" ref={menuRef} onKeyDown={(event) => { if (event.key === "Escape" && menuRef.current?.open) { menuRef.current.open = false; menuRef.current.querySelector("summary")?.focus(); } }}>
            <summary aria-label={isVietnamese ? "Trình đơn" : "导航菜单"}>
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label={isVietnamese ? "Điều hướng trên điện thoại" : "移动端导航"}>
              {navItems.map((item) => (
                <Link prefetch={false} href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
              <div className="mobile-language-nav">
                {languageNav.map((item) => (
                  <a href={languageHref(item.href)} key={item.href} lang={item.href === "/vi" ? "vi" : "zh-CN"}>
                    {item.longLabel}
                  </a>
                ))}
              </div>
              <Link prefetch={false} className="button button--dark" href={ctaHref}>
                {ctaLabel}
              </Link>
            </nav>
          </details>
        </div>
      </header>

  );
}
