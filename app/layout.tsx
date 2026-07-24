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
    "越南和义观达律师事务所立足河内，为中国企业及国际客户提供越南投资、公司治理、并购交易、劳动、数据合规与争议解决服务。";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "越南和义观达律师事务所｜越南跨境法律与企业服务",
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
      title: "越南和义观达律师事务所｜在越南，把复杂问题变成可执行决策",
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
