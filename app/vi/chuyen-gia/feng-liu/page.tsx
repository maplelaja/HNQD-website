import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Luật sư Feng Liu | Pháp lý, tài chính và quản trị xuyên biên giới",
  },
  description:
    "Feng Liu là luật sư xuyên biên giới, cựu CFO/COO và chuyên gia PE/VC, tập trung vào đầu tư Việt Nam, giao dịch, tài chính, thuế, quản trị và AI.",
  alternates: {
    canonical: "/vi/chuyen-gia/feng-liu",
    languages: {
      "zh-CN": "/professionals/feng-liu",
      vi: "/vi/chuyen-gia/feng-liu",
    },
  },
};

export default function FengLiuVietnamesePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: "vi",
    mainEntity: {
      "@type": "Person",
      "@id": "/professionals/feng-liu/#person",
      name: "Feng Liu",
      alternateName: ["刘锋", "Franc Liu"],
      image: "/images/liufeng-portrait.webp",
      worksFor: {
        "@type": "LegalService",
        name: "Shanghai Yingdong Law Firm",
      },
      affiliation: {
        "@type": "LegalService",
        "@id": "/#organization",
        name: "HNQD Vietnam Law Firm",
      },
    },
  };

  return (
    <div lang="vi">
      <JsonLd data={schema} />
      <section className="profile-hero">
        <div className="container profile-hero__grid">
          <img src="/images/liufeng-portrait.webp" alt="Luật sư Feng Liu" />
          <div>
            <p className="eyebrow eyebrow--light">FENG LIU · FRANC LIU · 刘锋</p>
            <h1>
              <span>LUẬT SƯ XUYÊN BIÊN GIỚI · CỰU CFO/COO</span>
              Luật sư Feng Liu
            </h1>
            <p className="profile-hero__lead">
              Kết nối pháp lý, tài chính, vốn và vận hành để hỗ trợ ban lãnh đạo ra quyết định tại Việt Nam và trong các giao dịch xuyên biên giới.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-grid">
          <aside className="content-grid__aside">
            <p className="eyebrow">HỒ SƠ CHUYÊN MÔN</p>
            <h2>Góc nhìn của nhà quản lý đối với tư vấn pháp lý</h2>
          </aside>
          <div className="content-grid__body">
            <p>
              Kinh nghiệm của Feng Liu bao gồm năm năm trong lĩnh vực PE/VC, mười lăm năm ở vị trí CFO/COO, hành nghề pháp lý xuyên biên giới, tài chính, thuế và quản trị AI. Ông tập trung vào đầu tư, M&A, tài chính, quản trị doanh nghiệp, kiểm soát nội bộ và phối hợp thuế xuyên biên giới.
            </p>
            <p>
              Tại Trung Quốc, Feng Liu hành nghề thông qua Shanghai Yingdong Law Firm; ông hợp tác với HNQD Việt Nam với vai trò đối tác kinh doanh xuyên biên giới và không hành nghề tại Ningbo HNQD Law Firm. Dịch vụ pháp lý tại mỗi quốc gia được cung cấp thông qua tổ chức có giấy phép phù hợp và hợp đồng dịch vụ chính thức.
            </p>
            <Link className="button button--dark" href="/contact">
              Liên hệ đội ngũ <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
