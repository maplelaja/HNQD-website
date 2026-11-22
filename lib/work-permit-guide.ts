import data from '@/content/china-work-permit-vi.json';
export const workPermitGuide = data;
export const workPermitPath = (slug: string) => `${data.basePath}/${slug}`;
export const workPermitSources = [
  ['Luật Quản lý xuất nhập cảnh — cơ quan quản lý xuất nhập cảnh Trung Quốc', 'https://www.nia.gov.cn/n741440/n741547/c1013311/content.html'],
  ['Hướng dẫn giấy tờ cư trú — NIA', 'https://www.nia.gov.cn/n741445/n741604/n1787224/n1795789/c1792630/content.html'],
  ['Thủ tục công việc ngắn hạn: không quá 90 ngày; mốc 30 ngày', 'https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/201411/t20141106_781286.html'],
  ['Tích hợp giấy phép lao động và thẻ bảo hiểm xã hội — 75/2024', 'https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202501/t20250113_3987501.html'],
  ['Apostille: thông báo 18/9/2026 của Đại sứ quán Trung Quốc tại Việt Nam', 'https://vn.china-embassy.gov.cn/chn/lsyw/202609/t20260918_12025153.htm'],
  ['Việt Nam gia nhập Công ước Apostille — HCCH', 'https://www.hcch.net/en/news-archive/details?varevent=1132'],
] as const;
