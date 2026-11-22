'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { SeriesTopic } from '@/lib/series-navigation';
import './series-browser.css';

type Article = { slug: string; title: string; description: string };
export function SeriesBrowser({ series, articles, topics }: { series: string; articles: Article[]; topics: SeriesTopic[] }) {
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => setReady(true), []);
  const selected = topics.find(item => item.id === topic);
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const visible = articles.filter(article => (!selected || selected.slugs.includes(article.slug)) && words.every(word => `${article.title} ${article.description}`.toLocaleLowerCase().includes(word)));
  useEffect(() => { const timer = window.setTimeout(() => setAnnouncement(`找到${visible.length}篇，共${articles.length}篇`), 350); return () => window.clearTimeout(timer); }, [visible.length, articles.length]);
  return <>
    <search className="series-search" hidden={!ready} aria-label="筛选本专栏文章">
      <div><label htmlFor="series-query">搜索标题与摘要</label><input id="series-query" type="search" value={query} onChange={event => setQuery(event.target.value)} aria-describedby="series-search-hint" placeholder="例如：发票、贷款、合同" /></div>
      <div><label htmlFor="series-topic">按阅读任务筛选</label><select id="series-topic" value={topic} onChange={event => setTopic(event.target.value)}><option value="">全部主题</option>{topics.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>
      <button type="button" className="button button--light" onClick={() => { setQuery(''); setTopic(''); }}>清除筛选</button>
      <p id="series-search-hint">只筛选本页目录的标题与摘要，不检索全文；关键词只在当前浏览器中处理，不发送到服务器。</p>
      <p role="status" aria-live="polite" aria-atomic="true">{announcement}</p>
    </search>
    <noscript><p>以下为完整文章目录。关闭脚本时仍可打开每篇文章，也可使用浏览器的页内查找。</p></noscript>
    {selected && <p>{selected.description}</p>}
    <div className="insight-list" id="series-results">{visible.map(article => <Link prefetch={false} className="insight-list__item" href={`/insights/${series}/${article.slug}`} key={article.slug}><span>{String(articles.indexOf(article) + 1).padStart(2, '0')}</span><div><h3>{article.title}</h3><p>{article.description}</p></div><span aria-hidden="true">↗</span></Link>)}</div>
    {visible.length === 0 && <p>没有匹配的文章。请缩短关键词或清除主题筛选；可尝试用“税”“融资”“合同”等较宽的词查找。</p>}
  </>;
}
