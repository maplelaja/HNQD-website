import type { Metadata } from "next";
import { pageMetadata, SITE_ORIGIN } from "@/lib/seo";

export type PolicyLanguage = "zh" | "vi";
export type PolicyKind = "privacy" | "terms";
type PolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};
export type PolicyDocument = {
  title: string;
  description: string;
  lead: string;
  sections: PolicySection[];
};

export const policyUpdatedOn = "2026-11-25";
export const privacyUpdatedOn = "2026-12-18";
export const policyPaths = {
  privacy: { zh: "/privacy", vi: "/vi/chinh-sach-bao-mat" },
  terms: { zh: "/terms", vi: "/vi/dieu-khoan-su-dung" },
} as const;

const privacyZh: PolicyDocument = {
  title: "隐私政策与 Cookie 说明",
  description: "了解越南和义观达网站的语言偏好 Cookie、访问技术信息、主动联系资料、第三方服务、数据保留与隐私联系途径。",
  lead: "说明您浏览网站或主动联系我们时涉及的信息、用途及可作出的选择。网站已加入 Google AdSense 广告代码，已接入 Google Tag Manager，GA4 数据采集状态待后台确认；广告展示及审核结果由 Google 决定。",
  sections: [
    {
      id: "scope", title: "1. 适用范围与网站运营方",
      paragraphs: ["本政策适用于 vietnamlawyers.ai 的公开网页，由越南和义观达律师事务所（Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam）提供。中文与越南语版本说明同一网站的数据处理方式。正式委托中的案件资料，还应结合具体服务的告知、保密安排与书面约定理解。"],
    },
    {
      id: "information", title: "2. 浏览网站与主动联系涉及哪些信息",
      paragraphs: ["为将网页传送到您的设备并保障访问安全，网站托管及网络服务会处理 IP 地址、所请求的网址、访问时间、浏览器发送的技术信息及请求状态；排查故障或滥用时也可能涉及相关技术日志。浏览器提供的语言偏好用于选择首页语言。", "当您通过邮件、电话或 Zalo 主动联系时，我们会收到您提供的联系方式、所属单位、事项概况及通信内容。请先只发送判断服务范围所需的信息；在确认接收方式前，请勿发送身份证件、账户密码、完整合同或其他敏感及保密资料。"],
      bullets: ["公开网站不提供客户注册或付款。员工编辑入口使用必要的登录Cookie，支持上传已获授权的活动稿件和照片；登录会话最长8小时，草稿及图片存入Cloudflare数据库，发布后对公众可见。登录失败会作短期安全限流记录。", "网站加载 Google AdSense，Google及合作伙伴可能处理设备、IP、Cookie和广告互动信息，用于投放、衡量和防止欺诈；网站已接入 Google Tag Manager（GTM-K68X9HM3）；是否启用GA4及其数据采集状态，以容器已发布的配置和后台核验为准。", "网站不请求您的精确位置、相机或麦克风权限。"],
    },
    {
      id: "purposes", title: "3. 信息用于什么目的",
      paragraphs: ["访问技术信息用于提供网页、维持网站安全、识别异常请求与排查故障。语言偏好用于记住您主动选择的版本。联系信息用于回复您、了解事项范围、进行必要的利益冲突审查及商议后续服务。具体委托资料的处理目的与接收范围将在接洽时进一步说明。", "我们按具体处理目的及适用法律处理信息；需要取得同意的处理活动，会在相应活动开始前另行告知并取得必要同意。请勿在网址参数中填写姓名、邮箱、证件号或案件细节。"],
    },
    {
      id: "cookies", title: "4. 语言 Cookie 与您的选择",
      paragraphs: ["您主动使用语言切换链接后，网站会设置第一方 Cookie“site_language”，值为“zh”或“vi”，用于记住中文或越南语选择。有效期为一年；再次主动切换时会更新。它不保存您的姓名、邮箱或案件内容，也不是广告标识符。", "您可以在浏览器的网站数据设置中删除或阻止该 Cookie。删除后，首页会重新参考浏览器语言；直接打开中文或越南语页面仍可阅读。关闭 Cookie 或 JavaScript 不会阻止阅读网站的主要内容。"],
    },
    {
      id: "providers", title: "5. 托管、通信与外部链接",
      paragraphs: ["网站使用 Cloudflare 提供托管、内容传送与网络服务。Cloudflare 会为提供和保护这些服务处理请求技术信息；其全球网络及服务安排可能涉及您所在国家或地区以外的处理。相关服务商对数据的处理详见其隐私说明。", "正式网站还加载 Cloudflare Web Analytics 性能统计组件，用于了解页面访问和加载体验。它会处理页面地址、来源页面及浏览器性能指标。根据 Cloudflare 的产品说明，该统计组件不依赖 Cookie、localStorage 或 sessionStorage；这并不意味着访问网站时没有任何技术信息被处理，也不改变上述托管与网络处理说明。",
        "公开页面使用 A7s 统计访问、阅读深度和外链点击。浏览器可在本地存储（localStorage）中保存随机访客标识，您可通过浏览器清除或限制网站存储。统计数据可包括页面路径、推广参数、广告点击标记、来源网站及外链的域名和路径。启用服务器端统计后，网站还会向 A7s 发送疑似自动访问的 IP 地址、用户代理、访问时间、经过处理的公开路径和响应状态。员工编辑页面不加载 A7s。",
        "公开页面使用 PVUV.ai 统计浏览量和访客数，并识别自动访问。浏览器可能向 PVUV.ai 发送页面地址、来源、设备信息、下载及外链点击等数据，并通过 Cookie 或本地存储保存访客和会话标识。您可以在浏览器设置中限制或清除这些数据。员工编辑和草稿预览页面不加载该脚本。",
        "邮件、电话及 Zalo 由您选用的通信服务提供支持；这些服务商可能依其规则处理通信及账户信息。网站展示 Zalo 联系二维码，打开图片本身不等于向 Zalo 发送咨询；您扫码或打开相应应用后，应同时查看该服务的隐私规则。", "文章中的官方法源、机构及其他外部链接在您点击后由相应网站提供。外部网站的数据处理受其自身规则约束。"],
      links: [{ href: "https://www.cloudflare.com/privacypolicy/", label: "Cloudflare 隐私政策" }, { href: "https://developers.cloudflare.com/speed/observatory/rum-beacon/", label: "Cloudflare 页面性能统计及隐私说明" }],
    },
    {
      id: "advertising", title: "6. Google AdSense 广告与您的选择",
      paragraphs: ["网站已加入 Google AdSense 代码（发布商 ca-pub-6597747524430001）。代码接入不代表 Google 已批准网站或一定展示广告。网站同时加载 Google Tag Manager（GTM-K68X9HM3），用于管理统计标签；接入容器不等于已确认GA4采集成功。标签可能处理页面地址、设备、访问及交互信息；具体用途与Cookie取决于后台实际启用的标签，启用或变更时应同步告知和适用的同意设置。", "Google及实际广告合作伙伴可能使用Cookie或类似标识，处理IP、设备、页面访问和广告互动信息，用于投放、衡量、个性化及防止欺诈；相关处理可能发生在境外。您可在Google广告设置中管理个性化偏好，也可通过浏览器限制Cookie。", "涉及欧洲经济区、英国及瑞士的广告，应按Google适用要求配置经认证的同意管理平台；本隐私说明并不代替同意工具。账号中的地区投放及同意设置需由管理员确认。"],
      links: [
        { href: "https://adssettings.google.com/", label: "Google 广告设置" },
        { href: "https://policies.google.com/technologies/partner-sites?hl=zh-CN", label: "Google 如何使用合作网站提供的信息" },
      ],
    },
    {
      id: "retention", title: "7. 保留、访问与保护",
      paragraphs: ["语言 Cookie 的有效期见上文。联系记录及事务资料的保留应限于回复、审查、服务、处理争议或履行适用义务所需的期间；不同事项不使用一个统一的保留天数。托管与通信服务商的技术数据还受相应服务安排约束。", "我们将接触资料的范围限制在处理事项所需人员及必要服务提供者。网站使用 HTTPS 传输，但请勿将公开网站或普通电子邮件视为适合发送所有敏感资料的渠道；需要接收进一步文件时，请先与联系人确认。"],
    },
    {
      id: "choices", title: "8. 隐私问题与权利请求",
      paragraphs: ["如需了解与您有关的资料处理，或根据适用法律提出查阅、更正、删除、限制处理、反对处理或撤回同意等请求，请通过下方联系方式说明所涉事项及希望采取的措施。我们可能需要核实请求人与资料的关系，以免向无权人员披露信息；请不要在首次邮件中直接附上身份证件。", "请求的处理范围取决于适用法律、相关资料及必要的保留义务。浏览器中的语言 Cookie 可由您直接删除。您也可向有管辖权的主管机关询问适用的投诉途径。"],
    },
    {
      id: "updates", title: "9. 政策更新",
      paragraphs: ["网站功能、服务提供者或数据用途变化时，我们会更新本页及可见日期，并在适用情况下另外提供通知或取得同意。请在向我们提供进一步信息前查看当前版本。"],
    },
  ],
};

const privacyVi: PolicyDocument = {
  title: "Chính sách bảo mật và Cookie",
  description: "Cách HNQD xử lý dữ liệu truy cập, Cookie ngôn ngữ, thông tin liên hệ, dịch vụ bên thứ ba và yêu cầu về quyền riêng tư trên website.",
  lead: "Thông tin được xử lý khi bạn đọc website hoặc chủ động liên hệ, mục đích sử dụng và các lựa chọn của bạn. Website đã tích hợp mã Google AdSense; việc xét duyệt và hiển thị quảng cáo do Google quyết định. Website đã tích hợp Google Tag Manager (GTM-K68X9HM3); trạng thái thu thập dữ liệu GA4 cần được xác nhận trong cấu hình và báo cáo.",
  sections: [
    {
      id: "scope", title: "1. Phạm vi và đơn vị cung cấp website",
      paragraphs: ["Chính sách này áp dụng cho các trang công khai của vietnamlawyers.ai, do Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam cung cấp. Bản tiếng Việt và tiếng Trung mô tả cùng một cách thức xử lý dữ liệu của website. Việc xử lý hồ sơ trong một vụ việc được tiếp nhận chính thức còn cần được xem cùng thông báo, thỏa thuận bảo mật và hợp đồng dịch vụ liên quan."],
    },
    {
      id: "information", title: "2. Dữ liệu khi truy cập và khi liên hệ",
      paragraphs: ["Để chuyển trang đến thiết bị và bảo vệ việc truy cập, dịch vụ lưu trữ và mạng xử lý địa chỉ IP, địa chỉ trang được yêu cầu, thời điểm truy cập, thông tin kỹ thuật do trình duyệt gửi và trạng thái yêu cầu. Nhật ký kỹ thuật liên quan cũng có thể được xử lý khi kiểm tra lỗi hoặc hành vi lạm dụng. Ngôn ngữ do trình duyệt cung cấp được dùng để chọn ngôn ngữ trang chủ.", "Khi bạn chủ động gửi email, gọi điện hoặc liên hệ qua Zalo, chúng tôi nhận thông tin liên lạc, đơn vị của bạn, mô tả vụ việc và nội dung trao đổi mà bạn cung cấp. Ban đầu, chỉ nên gửi thông tin cần thiết để xác định phạm vi hỗ trợ. Chưa gửi giấy tờ định danh, mật khẩu, hợp đồng đầy đủ hoặc tài liệu nhạy cảm, bí mật trước khi thống nhất cách tiếp nhận."],
      bullets: ["Website không cung cấp tài khoản khách hàng hoặc thanh toán. Cổng nhân viên dùng Cookie đăng nhập cần thiết, phiên tối đa 8 giờ; bản nháp và ảnh hoạt động được phép sử dụng được lưu trong cơ sở dữ liệu Cloudflare, công khai sau khi xuất bản. Lần đăng nhập thất bại được ghi nhận ngắn hạn để hạn chế lạm dụng.", "Website tải mã Google AdSense; Website đã tích hợp Google Tag Manager (GTM-K68X9HM3); trạng thái thu thập dữ liệu GA4 cần được xác nhận trong cấu hình và báo cáo.", "Website không yêu cầu quyền truy cập vị trí chính xác, camera hoặc micro."],
    },
    {
      id: "purposes", title: "3. Mục đích xử lý",
      paragraphs: ["Thông tin kỹ thuật được dùng để cung cấp trang, bảo vệ website, nhận biết yêu cầu bất thường và kiểm tra lỗi. Lựa chọn ngôn ngữ giúp ghi nhớ phiên bản bạn đã chọn. Thông tin liên hệ được dùng để trả lời, tìm hiểu phạm vi vụ việc, kiểm tra xung đột lợi ích khi cần và trao đổi về dịch vụ. Phạm vi hồ sơ và mục đích xử lý cho một vụ việc cụ thể sẽ được làm rõ trong quá trình tiếp nhận.", "Thông tin được xử lý theo mục đích cụ thể và pháp luật áp dụng. Khi một hoạt động cần sự đồng ý, chúng tôi sẽ thông báo và xin sự đồng ý cần thiết trước khi thực hiện. Không đưa tên, email, số giấy tờ định danh hoặc chi tiết vụ việc vào tham số của đường dẫn website."],
    },
    {
      id: "cookies", title: "4. Cookie ngôn ngữ và lựa chọn của bạn",
      paragraphs: ["Sau khi bạn chủ động dùng liên kết đổi ngôn ngữ, website đặt Cookie bên thứ nhất có tên “site_language”, với giá trị “zh” hoặc “vi”, để ghi nhớ lựa chọn tiếng Trung hoặc tiếng Việt. Cookie có thời hạn một năm và được cập nhật khi bạn tiếp tục chủ động đổi ngôn ngữ. Cookie này không lưu tên, email hoặc nội dung vụ việc và không phải mã định danh quảng cáo.", "Bạn có thể xóa hoặc chặn Cookie này trong phần dữ liệu website của trình duyệt. Sau khi xóa, trang chủ sẽ tham khảo lại ngôn ngữ trình duyệt; bạn vẫn có thể mở trực tiếp các trang bằng tiếng Việt hoặc tiếng Trung. Việc tắt Cookie hoặc JavaScript không ngăn bạn đọc nội dung chính của website."],
    },
    {
      id: "providers", title: "5. Lưu trữ, liên lạc và liên kết bên ngoài",
      paragraphs: ["Website sử dụng Cloudflare cho lưu trữ, truyền tải nội dung và dịch vụ mạng. Cloudflare xử lý thông tin kỹ thuật của yêu cầu để cung cấp và bảo vệ dịch vụ. Mạng lưới toàn cầu và cách tổ chức dịch vụ có thể dẫn đến việc xử lý ngoài quốc gia hoặc khu vực của bạn. Vui lòng xem chính sách của nhà cung cấp để biết cách họ xử lý dữ liệu.", "Website chính thức còn tải thành phần Cloudflare Web Analytics để tìm hiểu lượt truy cập và trải nghiệm tải trang. Thành phần này xử lý địa chỉ trang, trang giới thiệu và chỉ số hiệu suất của trình duyệt. Theo tài liệu sản phẩm Cloudflare, thành phần thống kê này không dựa vào Cookie, localStorage hoặc sessionStorage. Điều đó không có nghĩa là hoàn toàn không xử lý thông tin kỹ thuật khi truy cập và không thay đổi phần giải thích về lưu trữ, mạng ở trên.",
        "Các trang công khai dùng A7s để thống kê lượt truy cập, độ sâu cuộn trang và lượt nhấp vào liên kết ngoài. Trình duyệt có thể lưu một mã khách truy cập ngẫu nhiên trong localStorage. Bạn có thể xóa hoặc giới hạn dữ liệu lưu trữ trong cài đặt trình duyệt. Dữ liệu thống kê có thể gồm đường dẫn trang, tham số chiến dịch, dấu hiệu nhấp vào quảng cáo, trang giới thiệu, tên miền và đường dẫn của liên kết ngoài. Khi bật thống kê phía máy chủ, website còn gửi cho A7s địa chỉ IP, chuỗi nhận diện phần mềm truy cập (User-Agent), thời gian, đường dẫn công khai đã xử lý và mã trạng thái phản hồi của các lượt truy cập có dấu hiệu tự động. Trang biên tập nội bộ không tải A7s.",
        "Các trang công khai sử dụng PVUV.ai để thống kê lượt xem trang, số người truy cập và nhận diện truy cập tự động. Trình duyệt có thể gửi cho PVUV.ai địa chỉ trang, nguồn truy cập, thông tin thiết bị, lượt tải tệp và lượt nhấp vào liên kết ngoài, đồng thời lưu mã nhận diện khách truy cập và phiên truy cập qua cookie hoặc bộ nhớ cục bộ. Bạn có thể hạn chế hoặc xóa dữ liệu này trong cài đặt trình duyệt. Trang biên tập và trang xem trước bản nháp không tải mã này.",
        "Email, điện thoại và Zalo được cung cấp qua các dịch vụ liên lạc mà bạn lựa chọn; các nhà cung cấp đó có thể xử lý thông tin liên lạc và tài khoản theo quy định riêng. Việc mở ảnh mã QR trên website chưa đồng nghĩa với gửi yêu cầu qua Zalo. Khi quét mã hoặc mở ứng dụng, bạn cần xem thêm quy tắc quyền riêng tư của dịch vụ đó.", "Các liên kết đến văn bản pháp luật, cơ quan hoặc website khác sẽ dẫn bạn đến dịch vụ tương ứng khi bấm vào. Việc xử lý dữ liệu trên các trang bên ngoài tuân theo quy tắc riêng của họ."],
      links: [{ href: "https://www.cloudflare.com/privacypolicy/", label: "Chính sách bảo mật của Cloudflare" }, { href: "https://developers.cloudflare.com/speed/observatory/rum-beacon/", label: "Thống kê hiệu suất trang và quyền riêng tư tại Cloudflare" }],
    },
    {
      id: "advertising", title: "6. Google AdSense và lựa chọn của bạn",
      paragraphs: ["Website đã tích hợp mã Google AdSense (ca-pub-6597747524430001). Tích hợp mã không có nghĩa là Google đã phê duyệt website hoặc quảng cáo chắc chắn được hiển thị. Website tải Google Tag Manager (GTM-K68X9HM3) để quản lý thẻ thống kê. Tích hợp vùng chứa không chứng minh GA4 đã thu thập dữ liệu. Thẻ có thể xử lý địa chỉ trang, thiết bị, lượt truy cập và tương tác; mục đích và Cookie phụ thuộc vào thẻ thực tế được bật. Cần cập nhật thông báo và cài đặt đồng ý phù hợp khi thay đổi.", "Google và đối tác quảng cáo có thể dùng Cookie hoặc mã định danh tương tự, xử lý IP, thiết bị, lượt truy cập và tương tác quảng cáo để phân phối, đo lường, cá nhân hóa và chống gian lận. Việc xử lý có thể diễn ra ngoài quốc gia của bạn. Bạn có thể quản lý tùy chọn cá nhân hóa trong cài đặt Google và hạn chế Cookie trong trình duyệt.", "Quảng cáo cho người dùng EEA, Vương quốc Anh và Thụy Sĩ cần cấu hình nền tảng quản lý đồng ý được Google chứng nhận theo yêu cầu áp dụng. Chính sách này không thay thế công cụ đồng ý; quản trị viên cần xác nhận cài đặt khu vực và đồng ý trong tài khoản."],
      links: [
        { href: "https://adssettings.google.com/", label: "Cài đặt quảng cáo Google" },
        { href: "https://policies.google.com/technologies/partner-sites?hl=vi", label: "Cách Google dùng thông tin từ website đối tác" },
      ],
    },
    {
      id: "retention", title: "7. Lưu giữ, tiếp cận và bảo vệ",
      paragraphs: ["Thời hạn của Cookie ngôn ngữ được nêu ở trên. Thông tin trao đổi và hồ sơ vụ việc được lưu trong thời gian cần thiết để trả lời, kiểm tra, cung cấp dịch vụ, xử lý tranh chấp hoặc thực hiện nghĩa vụ áp dụng. Không có một số ngày lưu giữ chung cho mọi vụ việc. Dữ liệu kỹ thuật của nhà cung cấp lưu trữ và liên lạc còn phụ thuộc vào dịch vụ tương ứng.", "Việc tiếp cận hồ sơ được giới hạn cho người xử lý vụ việc và nhà cung cấp cần thiết. Website dùng HTTPS để truyền dữ liệu, nhưng website công khai và email thông thường không phù hợp với mọi tài liệu nhạy cảm. Hãy xác nhận cách tiếp nhận với người liên hệ trước khi gửi thêm hồ sơ."],
    },
    {
      id: "choices", title: "8. Câu hỏi và yêu cầu về quyền riêng tư",
      paragraphs: ["Để hỏi về dữ liệu của bạn hoặc đề nghị tiếp cận, sửa, xóa, hạn chế, phản đối xử lý hay rút lại sự đồng ý theo pháp luật áp dụng, vui lòng sử dụng thông tin liên hệ bên dưới, nêu vụ việc và biện pháp bạn yêu cầu. Chúng tôi có thể cần xác minh mối liên hệ giữa người yêu cầu và dữ liệu để tránh tiết lộ cho người không có quyền; không gửi ngay bản sao giấy tờ định danh trong email đầu tiên.", "Phạm vi xử lý yêu cầu phụ thuộc vào pháp luật áp dụng, loại dữ liệu và nghĩa vụ lưu giữ cần thiết. Bạn có thể tự xóa Cookie ngôn ngữ trong trình duyệt. Bạn cũng có thể tìm hiểu cơ chế khiếu nại tại cơ quan có thẩm quyền."],
    },
    {
      id: "updates", title: "9. Cập nhật chính sách",
      paragraphs: ["Khi chức năng website, nhà cung cấp hoặc mục đích dữ liệu thay đổi, chúng tôi sẽ cập nhật trang này và ngày hiển thị, đồng thời thông báo riêng hoặc xin sự đồng ý khi cần. Vui lòng xem phiên bản hiện hành trước khi cung cấp thêm thông tin."],
    },
  ],
};

const termsZh: PolicyDocument = {
  title: "网站使用条款与内容说明",
  description: "越南和义观达网站的一般信息用途、法律内容日期、正式委托条件、引用规范、外部链接及联系与更正方式。",
  lead: "帮助您正确理解网站内容、资料日期与接洽边界。具体服务以利益冲突审查、范围确认和书面委托为基础。",
  sections: [
    {
      id: "scope", title: "1. 网站与适用范围",
      paragraphs: ["vietnamlawyers.ai 由越南和义观达律师事务所（Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam）提供，展示服务范围、专业人员及一般法律信息。中文内容主要面向在越南经营的中国企业与企业家；越南语内容主要帮助需要中国法律支持的越南企业与读者理解相关问题。两条内容路径按受众组织，并非所有文章都具有另一语言的逐字译本。"],
    },
    {
      id: "information", title: "2. 一般信息与具体法律意见",
      paragraphs: ["文章、清单、案例式说明及服务介绍用于一般信息与专业教育，不能替代对具体事实、文件、适用法律和期限的审查。阅读页面、下载公开材料或向联系人发送消息，本身不成立律师委托关系。", "在实施投资、签署合同、安排用工、税务申报或处理争议前，请根据实际事项取得适当的专业意见。网站中的情境示例不代表对您事项的结论，也不构成收费、办理时限、审批、诉讼或其他结果的保证。"],
    },
    {
      id: "dates", title: "3. 发布、编辑与法源日期",
      paragraphs: ["文章发布日期、页面编辑日期与法律资料核对日期具有不同含义。页面修改可能仅涉及标题、作者、链接或阅读体验，不表示该页全部法律结论已重新核验。请同时查看正文列明的司法辖区、法源版本、生效时间和适用条件。", "法律与实践可能变化；中文说明与越南语说明不能取代官方文本。如不同语言材料存在理解差异，应核对其来源及具体事项适用规则。发现可能过时或不准确的内容时，可将页面链接、相关段落与可核查来源发给我们。"],
    },
    {
      id: "engagement", title: "4. 联系与正式委托",
      paragraphs: ["首次联系请说明公司、事项类型及关键时间，不要主动发送敏感或保密附件。后续接收资料、涉及人员、服务范围、费用与责任安排，需在利益冲突审查和必要核实后另行确认。跨境事项还可能需要相关司法辖区具备适当资格的专业人员参与，具体安排以书面约定为准。", "网站不提供自动收案、紧急响应或办理期限承诺。涉及诉讼、申报或其他法定期限时，请及时向能够确认接办的专业人员或主管机关了解措施，不要仅等待普通网站联系渠道的回复。"],
    },
    {
      id: "content-use", title: "5. 内容引用与合理使用",
      paragraphs: ["网站原创文字、图片及编排的权利归相应权利人所有；引用的法源与第三方材料仍按其自身规则使用。您可以在适用法律允许的范围内阅读、链接及合理引用，并保留作者、来源链接和必要上下文。", "转载、翻译、商业再利用或批量使用前，请核对权利基础并在需要时取得许可。不要删去重要限制、修改署名，或将网站内容表述为本所对第三方业务、商品或结论的背书。"],
    },
    {
      id: "external", title: "6. 外部来源与正常使用",
      paragraphs: ["外部链接用于查阅法源或补充资料，不表示我们控制该网站、保证其持续可用或认可其全部内容。使用第三方服务时，请同时查看其条款与隐私说明。请勿干扰网站运行、尝试未经授权的访问，或通过联系渠道发送违法、侵权和恶意内容。", "我们会根据内容维护和运行需要调整页面；可能出现暂时中断、技术错误或第三方链接变化。本文不会排除适用法律不允许排除的责任，也不影响依法不能被限制的权利。"],
    },
    {
      id: "updates", title: "7. 隐私、更正与更新",
      paragraphs: ["数据处理与 Cookie 说明见隐私政策。您可通过下方联系方式提出内容更正、版权或网站使用问题。条款更新后会在本页显示新的日期；具体委托合同的变更仍按其约定处理。"],
      links: [{ href: "/privacy", label: "阅读隐私政策与 Cookie 说明" }],
    },
  ],
};

const termsVi: PolicyDocument = {
  title: "Điều khoản sử dụng website",
  description: "Phạm vi thông tin pháp lý trên website HNQD, ngày cập nhật, điều kiện tiếp nhận dịch vụ, sử dụng nội dung và cách yêu cầu đính chính.",
  lead: "Cách hiểu nội dung, mốc thời gian và giới hạn tiếp nhận qua website. Dịch vụ cụ thể cần kiểm tra xung đột lợi ích, xác nhận phạm vi và có hợp đồng bằng văn bản.",
  sections: [
    {
      id: "scope", title: "1. Website và phạm vi sử dụng",
      paragraphs: ["vietnamlawyers.ai do Công ty Luật TNHH Hòa Nghĩa Quan Đạt Việt Nam cung cấp, giới thiệu phạm vi dịch vụ, nhân sự và thông tin pháp lý chung. Nội dung tiếng Trung chủ yếu dành cho doanh nghiệp và doanh nhân Trung Quốc hoạt động tại Việt Nam. Nội dung tiếng Việt chủ yếu giúp doanh nghiệp và độc giả Việt Nam hiểu các vấn đề cần hỗ trợ pháp lý tại Trung Quốc. Hai luồng nội dung được tổ chức theo nhu cầu riêng; không phải mỗi bài đều có bản dịch nguyên văn sang ngôn ngữ còn lại."],
    },
    {
      id: "information", title: "2. Thông tin chung và ý kiến cho vụ việc cụ thể",
      paragraphs: ["Bài viết, bảng kiểm, tình huống minh họa và giới thiệu dịch vụ phục vụ thông tin, phổ biến kiến thức. Chúng không thay thế việc xem xét sự kiện, hồ sơ, pháp luật và thời hạn của một vụ việc cụ thể. Việc đọc trang, tải tài liệu công khai hoặc gửi tin nhắn chưa tự tạo thành quan hệ dịch vụ pháp lý.", "Trước khi đầu tư, ký hợp đồng, bố trí lao động, khai thuế hoặc xử lý tranh chấp, cần tìm ý kiến chuyên môn phù hợp với hoàn cảnh thực tế. Tình huống minh họa không phải kết luận về vụ việc của bạn. Nội dung website không bảo đảm mức phí, thời gian xử lý, việc được chấp thuận, kết quả tố tụng hoặc kết quả khác."],
    },
    {
      id: "dates", title: "3. Ngày đăng, ngày chỉnh sửa và mốc pháp lý",
      paragraphs: ["Ngày đăng bài, ngày chỉnh sửa trang và mốc đối chiếu tài liệu pháp luật có ý nghĩa khác nhau. Việc chỉnh sửa có thể chỉ liên quan đến tiêu đề, tác giả, liên kết hoặc trải nghiệm đọc; không đồng nghĩa với việc toàn bộ kết luận pháp lý đã được rà soát lại. Hãy kiểm tra đồng thời quốc gia áp dụng, phiên bản nguồn, ngày hiệu lực và điều kiện được nêu trong bài.", "Quy định và thực tiễn có thể thay đổi. Giải thích bằng tiếng Việt hoặc tiếng Trung không thay thế văn bản chính thức. Khi có khác biệt trong cách hiểu giữa các ngôn ngữ, cần đối chiếu nguồn và quy tắc áp dụng cho vụ việc. Nếu phát hiện nội dung có thể đã cũ hoặc thiếu chính xác, bạn có thể gửi đường dẫn, đoạn liên quan và nguồn kiểm chứng để đề nghị xem xét."],
    },
    {
      id: "engagement", title: "4. Liên hệ và tiếp nhận dịch vụ",
      paragraphs: ["Lần liên hệ đầu nên nêu đơn vị, loại vụ việc và mốc thời gian quan trọng; chưa chủ động gửi tài liệu nhạy cảm hoặc bí mật. Cách nhận hồ sơ, người tham gia, phạm vi, phí và trách nhiệm cần được xác nhận riêng sau khi kiểm tra xung đột lợi ích và thông tin cần thiết. Vụ việc xuyên biên giới có thể cần người có tư cách hành nghề phù hợp tại quốc gia liên quan; cách phối hợp cụ thể được xác định trong văn bản thỏa thuận.", "Website không có cơ chế tự động nhận vụ việc, không cam kết phản hồi khẩn cấp hoặc bảo đảm thời hạn giải quyết. Với thời hạn tố tụng, kê khai hoặc thời hạn pháp luật khác, hãy kịp thời hỏi người chuyên môn đã xác nhận tiếp nhận hoặc cơ quan có thẩm quyền về biện pháp cần thiết, thay vì chỉ chờ phản hồi qua kênh liên hệ thông thường."],
    },
    {
      id: "content-use", title: "5. Trích dẫn và sử dụng nội dung",
      paragraphs: ["Quyền đối với nội dung gốc, hình ảnh và cách trình bày thuộc về chủ thể có quyền tương ứng. Nguồn luật và tài liệu bên thứ ba được sử dụng theo quy tắc riêng. Bạn có thể đọc, dẫn liên kết và trích dẫn hợp lý trong phạm vi pháp luật cho phép, đồng thời giữ thông tin tác giả, nguồn và ngữ cảnh cần thiết.", "Trước khi đăng lại, dịch, khai thác thương mại hoặc sử dụng hàng loạt, hãy kiểm tra cơ sở sử dụng và xin phép khi cần. Không xóa giới hạn quan trọng, thay đổi tên tác giả hoặc mô tả nội dung như sự bảo chứng của chúng tôi cho hoạt động, sản phẩm hay kết luận của bên thứ ba."],
    },
    {
      id: "external", title: "6. Nguồn bên ngoài và sử dụng bình thường",
      paragraphs: ["Liên kết bên ngoài giúp tra cứu nguồn hoặc tài liệu bổ sung. Chúng không có nghĩa là chúng tôi kiểm soát website đó, bảo đảm truy cập liên tục hoặc tán thành mọi nội dung. Khi sử dụng dịch vụ bên thứ ba, hãy xem điều khoản và chính sách bảo mật của họ. Không can thiệp hoạt động website, truy cập trái phép hoặc dùng kênh liên hệ để gửi nội dung bất hợp pháp, xâm phạm quyền hay độc hại.", "Các trang có thể được điều chỉnh để bảo trì nội dung và vận hành; có thể xảy ra gián đoạn tạm thời, lỗi kỹ thuật hoặc thay đổi liên kết bên ngoài. Điều khoản này không loại trừ trách nhiệm mà pháp luật không cho phép loại trừ và không hạn chế quyền mà pháp luật không cho phép hạn chế."],
    },
    {
      id: "updates", title: "7. Quyền riêng tư, đính chính và cập nhật",
      paragraphs: ["Việc xử lý dữ liệu và Cookie được giải thích trong chính sách bảo mật. Bạn có thể dùng thông tin liên hệ bên dưới để đề nghị đính chính hoặc hỏi về bản quyền và việc sử dụng website. Ngày mới sẽ được hiển thị khi điều khoản thay đổi. Việc sửa đổi hợp đồng dịch vụ cụ thể vẫn tuân theo thỏa thuận của hợp đồng đó."],
      links: [{ href: "/vi/chinh-sach-bao-mat", label: "Đọc chính sách bảo mật và Cookie" }],
    },
  ],
};

export function sitePolicy(kind: PolicyKind, language: PolicyLanguage): PolicyDocument {
  return kind === "privacy" ? (language === "vi" ? privacyVi : privacyZh) : (language === "vi" ? termsVi : termsZh);
}

export function policyMetadata(kind: PolicyKind, language: PolicyLanguage): Metadata {
  const document = sitePolicy(kind, language);
  const routes = policyPaths[kind];
  const metadata = pageMetadata(routes[language], { title: document.title, description: document.description });
  return {
    ...metadata,
    alternates: {
      canonical: `${SITE_ORIGIN}${routes[language]}`,
      languages: {
        "zh-CN": `${SITE_ORIGIN}${routes.zh}`,
        vi: `${SITE_ORIGIN}${routes.vi}`,
        "x-default": `${SITE_ORIGIN}${routes.zh}`,
      },
    },
  };
}
