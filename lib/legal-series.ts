import original from '@/content/legal-series.json';

// Editorial navigation changes do not update the legal verification date.
export const seriesEditedOn = '2026-11-25';
const titles: Record<string, string> = {
  'vietnam-securities/chapter-01': '越南金融科技监管沙盒、国际金融中心与专门法院：企业融资入口',
  'vietnam-tax/chapter-09': '越南电子发票开具时点与错误处理：企业应核对什么？',
};

export const legalSeries = original.map(series => ({
  ...series,
  articles: series.articles.map(article => {
    const subject = article.title.replace(/^(?:第[一二三四五六七八九十百]+章|导论|序章|专题)[\s｜：:]*/, '');
    return { ...article, originalTitle: article.title,
      title: titles[`${series.id}/${article.slug}`] || (subject.includes('越南') ? subject : `越南${series.id === 'vietnam-tax' ? '税务' : '融资'}：${subject}`),
    };
  }),
}));

// This only decorates trusted, imported article HTML; it is not an HTML sanitizer.
export function articleNavigation(source: string) {
  const used = new Set([...source.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]));
  const sections: { id: string; title: string }[] = [];
  const html = source.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (whole, attrs: string, inner: string) => {
    const title = inner.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
    if (!title) return whole;
    let id = attrs.match(/\bid=["']([^"']+)["']/)?.[1];
    if (!id) {
      let suffix = sections.length + 1;
      do { id = `reading-section-${suffix++}`; } while (used.has(id));
      attrs += ` id="${id}"`;
    }
    used.add(id);
    if (!/\btabindex=/i.test(attrs)) attrs += ' tabindex="-1"';
    sections.push({ id, title });
    return `<h2${attrs}>${inner}</h2>`;
  });
  return { html, sections };
}
