"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function LanguageContext() {
  const pathname = usePathname();
  const vi = pathname === "/vi" || pathname.startsWith("/vi/");
  useEffect(() => { document.documentElement.lang = vi ? "vi" : "zh-CN"; }, [vi]);
  return <a className="skip-link" href="#main-content">{vi ? "Chuyển đến nội dung chính" : "跳至主要内容"}</a>;
}
