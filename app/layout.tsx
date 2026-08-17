import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ||
    requestHeaders.get("host") ||
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ||
    (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description =
    "越南和义观达律师事务所是企业家的越南拓展顾问，立足河内，为中国企业及国际客户连接投资、交易、治理、经营与本地执行资源。";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "越南和义观达律师事务所｜企业家的越南拓展顾问",
      template: "%s｜越南和义观达律师事务所",
    },
    description,
    keywords: [
      "越南律师事务所",
      "中国企业越南投资",
      "越南公司设立",
      "越南并购",
      "越南数据合规",
      "HNQD Vietnam",
    ],
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName: "越南和义观达律师事务所",
      title: "越南和义观达律师事务所｜企业家的越南拓展顾问",
      description,
      url: origin,
      images: [
        {
          url: `${origin}/og.png`,
          width: 1734,
          height: 907,
          alt: "越南和义观达律师事务所社交分享卡",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "越南和义观达律师事务所",
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="skip-link" href="#main-content">
          跳至主要内容
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
