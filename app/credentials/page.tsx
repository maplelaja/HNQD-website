import { CredentialsPage } from '@/components/CredentialsPage';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/credentials', { title: '律所登记与律师执业证照', description: '查看越南和义观达律师事务所设立与活动登记编号，以及陈金林、刘锋律师的中国和在越外国律师执业证照摘录与核对方式。' });
export default function Page() { return <CredentialsPage />; }
