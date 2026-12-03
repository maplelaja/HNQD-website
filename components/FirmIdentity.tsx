import Link from 'next/link';
import { site } from '@/lib/site';
import { vietnameseContact } from '@/lib/vietnamese-contact';

export function FirmIdentity({ vietnamese = false }: { vietnamese?: boolean }) {
  const email = vietnamese ? vietnameseContact.email : site.email;
  const phone = vietnamese ? vietnameseContact.phone : site.phoneVietnam;
  return (
    <section className="content-section content-section--sand" id="firm-identity">
      <div className="container content-grid">
        <div className="content-grid__aside">
          <p className="eyebrow">{vietnamese ? 'THÔNG TIN LIÊN HỆ' : '机构与联络'}</p>
          <h2>{vietnamese ? 'Xác định đơn vị và luật sư trước khi giao việc' : '委托前，先核对机构与经办人员'}</h2>
        </div>
        <div className="content-grid__body">
          <h3>{vietnamese ? 'Tên tổ chức' : '机构名称'}</h3>
          <p lang="vi">{site.vietnameseName}</p>
          <p><Link href={vietnamese ? '/vi/thong-tin-phap-ly' : '/credentials'}>{vietnamese ? 'Xem số đăng ký, giấy phép công ty luật và luật sư →' : '查看律所登记编号及律师执业证照 →'}</Link></p>
          <p>{vietnamese ? 'Tên tiếng Trung: 越南和义观达律师事务所' : site.name}</p>
          <h3>{vietnamese ? 'Văn phòng liên hệ tại Hà Nội' : '河内联络办公室'}</h3>
          <address>{site.address}</address>
          <p>{vietnamese && `Điện thoại: ${vietnameseContact.phoneName} — `}<a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a><br />{vietnamese && `Email: ${vietnameseContact.name} — `}<a href={`mailto:${email}`}>{email}</a></p>
          <h3>{vietnamese ? 'Thông tin cần đối chiếu' : '可以核对哪些事项'}</h3>
          <p>{vietnamese
            ? 'Trước khi ký hợp đồng, vui lòng xác định tên đơn vị ký kết, người phụ trách, phạm vi dịch vụ và điều kiện hành nghề phù hợp với công việc. Có thể liên hệ để đề nghị đối chiếu thông tin đăng ký của tổ chức và tư cách người thực hiện. Địa chỉ liên hệ ở trên phục vụ việc trao đổi và đặt lịch; thông tin đăng ký pháp lý cần đối chiếu với hồ sơ có hiệu lực của cơ quan có thẩm quyền.'
            : '正式委托前，请核对合同签约主体、经办人员、服务范围及相应执业条件。您可以通过以上联系方式提出机构登记和经办人员资格核对需求。上述地址用于日常联络与预约；法律登记信息应与主管机关的有效档案分别核对。'}</p>
          <p>{vietnamese
            ? 'Việc trao đổi ban đầu không tự động hình thành quan hệ luật sư–khách hàng. Vui lòng chỉ gửi mô tả khái quát; cách tiếp nhận tài liệu được thống nhất sau khi kiểm tra xung đột lợi ích và phạm vi công việc.'
            : '初步联系不自动建立律师与客户关系。首次请仅说明事项概况，在利益冲突审查及范围确认后，再约定文件接收方式。'}</p>
          <p><Link prefetch={false} href={vietnamese ? '/vi/lien-he' : '/contact'}>{vietnamese ? 'Xem cách trao đổi và liên hệ →' : '查看接洽流程与联系方式 →'}</Link></p>
        </div>
      </div>
    </section>
  );
}
