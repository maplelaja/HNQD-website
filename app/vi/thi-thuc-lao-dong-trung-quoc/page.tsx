import { WorkPermitPage } from '@/components/WorkPermitGuide';
import { pageMetadata } from '@/lib/seo';
import { workPermitGuide } from '@/lib/work-permit-guide';
export const metadata = pageMetadata(workPermitGuide.basePath, { title: 'Thị thực và giấy phép lao động Trung Quốc cho người Việt | HNQD', description: 'Hướng dẫn 8 phần về visa Z, giấy phép lao động A/B/C, thẻ cư trú, Apostille và hồ sơ của công dân Việt Nam; tài liệu cập nhật 19/11/2026.' });
export default function Page() { return <WorkPermitPage />; }
