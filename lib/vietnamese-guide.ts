import guide from '@/content/vietnamese-guide.json';
export { guide };
export const guidePath = (slug: string) => `${guide.basePath}/${slug}`;
export const guideArticle = (id: string) => guide.articles.find(a => a.id === id);
