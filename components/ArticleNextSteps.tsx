import Link from "next/link";
import type { ArticleSource } from "@/lib/article-sources";

export function ArticleSources({ sources, editNote = "补充来源与相关阅读" }: { sources: ArticleSource[]; editNote?: string }) {
  return (
    <section>
      <h2>官方来源与查阅说明</h2>
      <ul>
        {sources.map((source) => (
          <li key={source.href}>
            <a href={source.href}>{source.label}</a>：{source.purpose}
          </li>
        ))}
      </ul>
      <p>页面编辑：<time dateTime="2026-11-21">2026年11月21日</time>（{editNote}）。原文核验日期保留；本次编辑不表示已重新完成全文法律复核。</p>
    </section>
  );
}

type ArticleNextStepsProps = {
  context: string;
  service: { href: string; label: string };
  related: Array<{ href: string; label: string }>;
  contactLabel: string;
};

export function ArticleNextSteps({ context, service, related, contactLabel }: ArticleNextStepsProps) {
  return (
    <section className="article-note">
      <h2>把阅读问题带到具体事项中</h2>
      <p>{context}</p>
      <ul>
        <li><Link href={service.href}>{service.label}</Link></li>
        {related.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
        <li><Link href="/professionals/chen-jinlin">了解陈金林律师及其中越跨境工作领域</Link></li>
        <li><Link href="/contact">{contactLabel}</Link></li>
      </ul>
      <p>首次联系请说明企业、涉及地区、事项概况与关键期限。正式确认接收方式前，请勿提交机密文件或附件。</p>
    </section>
  );
}
