import originalGuide from '@/content/vietnamese-guide.json';

const articleUpdates: Record<string, { title: string; description: string; updatedOn: string }> = {
  'xac-minh-doi-tac-trung-quoc': {
    title: 'Kiểm tra công ty Trung Quốc trước khi ký hợp đồng và chuyển tiền',
    description: 'Cách kiểm tra tên pháp lý, mã đăng ký, người đại diện và vai trò của công ty Trung Quốc trước khi ký hợp đồng hoặc chuyển tiền.',
    updatedOn: '2026-11-21',
  },
  'hop-dong-va-tham-quyen-ky': {
    title: 'Hợp đồng với công ty Trung Quốc: kiểm tra chủ thể và thẩm quyền ký',
    description: 'Các điểm cần kiểm tra khi ký hợp đồng với công ty Trung Quốc: chủ thể, thẩm quyền ký, chất lượng, thanh toán và giải quyết tranh chấp.',
    updatedOn: '2026-11-21',
  },
};

export const guide = {
  ...originalGuide,
  articles: originalGuide.articles.map(article => ({
    ...article,
    ...articleUpdates[article.slug],
    updatedOn: articleUpdates[article.slug]?.updatedOn,
  })),
};

export const guidePath = (slug: string) => `${guide.basePath}/${slug}`;
export const guideArticle = (id: string) => guide.articles.find(a => a.id === id);
