import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { credentialRecords } from '@/lib/credentials';
import { SITE_ORIGIN } from '@/lib/seo';

export function CredentialsPage({ vi = false }: { vi?: boolean }) {
  const path = vi ? '/vi/thong-tin-phap-ly' : '/credentials';
  const title = vi ? 'Thông tin pháp lý và giấy phép hành nghề' : '律所登记与律师执业证照';
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: SITE_ORIGIN + path, inLanguage: vi ? 'vi' : 'zh-CN', datePublished: '2026-11-22', dateModified: '2026-11-22' }} />
    <PageHero eyebrow={vi ? 'HỒ SƠ TỔ CHỨC & LUẬT SƯ' : '机构与专业资质'} title={title} lead={vi ? 'Thông tin trích từ hồ sơ do công ty luật và luật sư cung cấp, đối chiếu ngày 22/11/2026.' : '依据律所及律师提供的证照摘录，核对日期：2026年11月22日。'} />
    <article className="article-shell">
      <div className="article-meta"><Link href={vi ? '/vi/gioi-thieu' : '/about'}>{vi ? 'Về công ty luật' : '关于律所'}</Link><p><Link href={vi ? '/credentials' : '/vi/thong-tin-phap-ly'} lang={vi ? 'zh-CN' : 'vi'}>{vi ? '中文版' : 'Tiếng Việt'}</Link></p></div>
      <div className="article-body">
        <h2>{vi ? 'Tên pháp lý' : '登记名称'}</h2>
        <p lang="vi">CÔNG TY LUẬT TRÁCH NHIỆM HỮU HẠN HÒA NGHĨA QUAN ĐẠT (VIỆT NAM)</p>
        {credentialRecords.map(record => <section key={record.id} id={record.id}>
          <h2>{vi ? record.vi : record.zh}</h2>
          <dl><dt>{vi ? 'Số giấy phép / đăng ký' : '证照 / 登记编号'}</dt><dd>{record.number}</dd><dt>{vi ? 'Ngày ghi trên hồ sơ' : '证件记载日期'}</dt><dd>{record.date}</dd><dt>{vi ? 'Cơ quan cấp' : '发证机关'}</dt><dd>{vi ? record.issuerVi : record.issuerZh}</dd></dl>
        </section>)}
        <h2>{vi ? 'Phạm vi và cách đối chiếu' : '执业范围与核对方式'}</h2>
        <p>{vi ? 'Giấy phép hành nghề tại Việt Nam của Chen Jin Lin và Feng Liu ghi lĩnh vực tư vấn pháp luật nước ngoài và pháp luật quốc tế, trong phạm vi được phép theo pháp luật Việt Nam. Giấy phép thành lập của công ty ghi tư vấn pháp luật nước ngoài, pháp luật quốc tế và thực hiện các dịch vụ pháp lý khác theo quy định của pháp luật Việt Nam. Công việc cụ thể được phân công theo thẩm quyền của tổ chức và người thực hiện.' : '陈金林、刘锋的在越外国律师执业许可证载明外国法及国际法咨询，并受越南法规定的外国律师执业范围限制。律所设立许可证载明外国法、国际法咨询及依越南法律提供其他法律服务。具体事项须按机构和经办人员的许可范围安排。'}</p>
        <p>{vi ? 'Trang này trích thông tin từ bản chứng nhận được cung cấp; không phải kết quả tra cứu trực tiếp tình trạng đăng ký hiện tại. Địa chỉ văn phòng liên hệ có thể khác địa chỉ đăng ký trên hồ sơ ban đầu. Trước khi ký hợp đồng, vui lòng đề nghị đối chiếu hồ sơ hiện hành, đơn vị ký kết và người phụ trách.' : '本页摘录所提供证件的信息，不代表已完成主管机关实时登记状态查询。日常联络办公室地址可能与首次登记地址不同。正式委托前，可要求核对现行登记材料、签约主体和经办律师。'}</p>
        <p>{vi ? 'Để bảo vệ dữ liệu cá nhân, bản quét đầy đủ, số hộ chiếu, số định danh và chữ ký không được công khai trên website.' : '为保护个人信息，网站不公开完整证件扫描件、身份证件号码、护照号码及签名。'}</p>
        <ul><li><Link href={vi ? '/vi/chuyen-gia/chen-jinlin' : '/professionals/chen-jinlin'}>陈金林 / Chen Jin Lin</Link></li><li><Link href={vi ? '/vi/chuyen-gia/feng-liu' : '/professionals/feng-liu'}>刘锋 / Feng Liu (Franc Liu)</Link></li></ul>
        <Link className="button button--dark" href={vi ? '/vi/lien-he' : '/contact'}>{vi ? 'Đề nghị đối chiếu hồ sơ →' : '联系核对证照 →'}</Link>
      </div>
    </article>
  </>;
}
