import shareImage from "@/lib/share-image.json";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { LanguageContext } from "@/components/LanguageContext";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export async function generateMetadata(): Promise<Metadata> {
  const origin = "https://vietnamlawyers.ai";
  const vi = (await headers()).get("x-site-language") === "vi";
  const description =
    "越南和义观达律师事务所是企业家的越南拓展顾问，立足河内，为在越南的中国企业家及其企业连接投资、交易、治理、经营与本地执行资源。";

  return {
    metadataBase: new URL(origin),
    keywords: vi ? ["luật sư Trung Quốc", "bảo vệ quyền lợi tại Trung Quốc"] : ["越南律师"],
    other: { "google-adsense-account": "ca-pub-6597747524430001" },
    title: {
      default: "越南和义观达律师事务所｜企业家的越南拓展顾问",
      template: "%s｜越南和义观达律师事务所",
    },
    description,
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
          url: `${origin}${shareImage.url}`,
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
      images: [`${origin}${shareImage.url}`],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = (await headers()).get("x-site-language") === "vi" ? "vi" : "zh-CN";
  return (
    <html lang={language}>
      <head><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6597747524430001" crossOrigin="anonymous" /></head>
      <body>
        <LanguageContext />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
