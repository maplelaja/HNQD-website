import { consultationLink } from "@/lib/a7s-events";
import { SiteImage } from "@/components/SiteImage";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { serviceStages, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/", {
 alternates: { canonical: "/", languages: { 'zh-CN': '/', vi: '/vi' }, },
  title: "越南律师服务｜在越中国企业投资经营与争议解决",
  description:
    "寻找越南律师支持企业经营？越南和义观达律师事务所立足河内，为在越南的中国公司和中国企业家提供投资、合同、劳动用工、合规、融资与争议解决法律支持，协同中越律师处理经营中的具体问题。",
});

const proofPoints = [
  {
    title: "正式设立",
    text: "经越南司法主管机关批准设立并在河内持续运营。",
  },
  {
    title: "在地协同",
    text: "中方律师理解中国企业决策逻辑，越南律师处理本地规则、语言与程序。",
  },
  {
    title: "复合判断",
    text: "从法律、交易、财税、治理和运营多重视角识别方案风险。",
  },
  {
    title: "区域连接",
    text: "以越南为核心，连接东南亚专业机构与跨境项目资源。",
  },
];

const insights = [
  {
    tag: "管理层决策",
    title: "进入越南前，管理层应先回答的七个问题",
    excerpt:
      "先确定商业目标、准入、地点、控制、资金、团队与退出，再决定公司如何设立。",
    href: "/insights/vietnam-market-entry-decision-sequence",
  },
  {
    tag: "数据合规",
    title: "越南数据项目为什么必须从业务场景出发",
    excerpt:
      "员工、消费者、供应商、跨境传输与并购数据室，对应的责任链和文件并不相同。",
    href: "/insights/vietnam-data-compliance",
  },
  {
    tag: "劳动管理",
    title: "越南劳动内规：为什么中文版员工手册不能替代可执行的本地内规",
    excerpt:
      "劳动内规、员工告知、版本控制和纪律证据，必须构成可执行闭环。",
    href: "/insights/vietnam-internal-labor-regulations",
  },
];

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": "/#organization",
    name: site.name,
    alternateName: [site.vietnameseName, site.shortName, site.englishName],
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Room S15, 29/F, Lotte Center, 54 Lieu Giai",
      addressLocality: "Hanoi",
      addressRegion: "Ba Dinh",
      addressCountry: "VN",
    },
    telephone: site.phoneVietnam,
    email: site.email,
    areaServed: ["Vietnam", "China", "Southeast Asia"],
  };

  return (
    <>
      <JsonLd data={organizationSchema} />

      <section className="home-hero">
        <div className="container home-hero__grid home-hero__grid--single">
          <div className="home-hero__copy">
            <p className="eyebrow">LEGAL SUPPORT FOR CHINESE BUSINESSES IN VIETNAM</p>
            <h1>
              在越南的中国企业
              <br />
              <span>身边的法律顾问。</span>
            </h1>
            <p className="home-hero__lead">
              面向在越南经营的中国公司和中国企业家，我们协助处理投资设立、合同交易、劳动用工、合规经营、融资担保与争议解决。由理解中国企业的中方律师与越南律师协同，衔接企业决策与本地执行。
            </p>
            <div className="hero-actions">
              <Link className="button button--gold" href="/contact" {...consultationLink('home', 'zh', 'hero')}>
                预约事项研判 <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/services">
                查看专业服务 <span aria-hidden="true">→</span>
              </Link>
              <Link className="text-link" href="/services/international-guarantees">国际工程保函 →</Link>
            </div>
          </div>

        </div>
      </section>

      <section className="section section--sand">
        <div className="container split-heading">
          <div>
            <p className="eyebrow">WHY HNQD VIETNAM</p>
            <h2>真正的在地能力，必须同时经得起四种检验。</h2>
          </div>
          <p>
            不是简单转述法条，也不是短期出差式服务。我们把客户目标、越南规则、程序执行与经营结果放在同一套工作框架中。
          </p>
        </div>
        <div className="container proof-grid">
          {proofPoints.map((item, index) => (
            <article key={item.title}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">SERVICES AROUND THE BUSINESS LIFECYCLE</p>
            <h2>围绕中国企业在越南经营的七大法律服务</h2>
          </div>
          <Link className="text-link" href="/services">
            查看全部服务 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="container stage-list">
          {serviceStages.map((stage) => (
            <article className="stage-row" key={stage.number}>
              <div className="stage-row__number">{stage.number}</div>
              <div className="stage-row__title">
                <span>{stage.eyebrow}</span>
                <h3><Link href={`/services#service-${stage.number.replace(/^0/, "")}`}>{stage.title}</Link></h3>
              </div>
              <p>{stage.description}</p>
              <ul>
                {stage.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--ink personal-feature">
        <div className="container personal-feature__grid">
          <div className="portrait-frame">
            <SiteImage
              src="/images/chen-jinlin-portrait.webp"
              alt="越南和义观达律师事务所主任陈金林律师"
            />
            <div>
              <span>JINLIN CHEN</span>
              <span>陈金林律师</span>
            </div>
          </div>
          <div>
            <p className="eyebrow eyebrow--light">VIETNAM-BASED · BILINGUAL · CROSS-BORDER</p>
            <h2>长期在越南工作的中越跨境律师</h2>
            <p className="feature-lead">
              陈金林律师担任越南和义观达主任、高级合伙人，具备中国律师资格，并持有越南司法部颁发的在越南执业许可，可使用中文和越南语工作。自2019年起持续深耕越南，重点处理投资落地、劳动人事、商业秘密、建设工程与争议解决。
            </p>
            <div className="credential-line">
              <span>事务所主任</span>
              <span>中国律师资格 · 越南执业许可</span>
              <span>中文与越南语工作</span>
              <span>自2019年深耕越南</span>
              <span>仲裁与争议解决</span>
            </div>
            <Link className="button button--outline-light" href="/professionals/chen-jinlin">
              了解陈金林律师 <span aria-hidden="true">→</span>
            </Link>
            <div className="feature-secondary">
              <Link href="/professionals/zhang-jianli">
                张建立律师 · 中国端交易与复杂项目协同
              </Link>
              <Link href="/professionals/feng-liu">
                刘锋律师 · 财务、资本与企业经营视角
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">INSIGHTS FOR DECISION-MAKERS</p>
            <h2>给董事长、总经理、CFO与法务的越南实务洞察</h2>
          </div>
          <Link className="text-link" href="/insights">
            进入洞察中心 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="container insight-grid">
          {insights.map((item, index) => (
            <article className={index === 0 ? "insight-card insight-card--featured" : "insight-card"} key={item.title}>
              <p className="card-tag">{item.tag}</p>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
              <Link href={item.href}>
                阅读洞察 <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--sand">
        <div className="container section-heading">
          <div>
            <p className="eyebrow">ON THE GROUND</p>
            <h2>专业网络来自持续交流与共同工作</h2>
          </div>
          <Link className="text-link" href="/about#activities">
            查看近期动态 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="container field-grid">
          <figure className="field-card field-card--wide">
            <SiteImage
              src="/images/enterprise-exchange-hanoi.webp"
              alt="越南和义观达律师在河内与企业代表开展业务交流"
            />
            <figcaption>
              <span>河内 · 2026</span>
              <strong>企业来访与项目交流</strong>
            </figcaption>
          </figure>
          <figure className="field-card">
            <SiteImage
              src="/images/regional-network-abnr.webp"
              alt="越南和义观达团队拜访印度尼西亚ABNR律师事务所"
            />
            <figcaption>
              <span>雅加达 · 2026</span>
              <strong>连接东南亚专业机构</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">START WITH THE DECISION, NOT THE FORM</p>
            <h2>先把问题定义清楚，再讨论越南方案。</h2>
          </div>
          <div>
            <p>
              告诉我们企业所处阶段、商业目标与关键时间节点。首次联系请勿提交机密信息或附件。
            </p>
            <Link className="button button--gold" href="/contact" {...consultationLink('home', 'zh', 'closing')}>
              发起事项研判 <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
