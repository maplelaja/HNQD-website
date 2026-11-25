// Potential deliverables: scope is agreed for each engagement, not a fixed package.
export const chinaServiceDelivery: Record<string, { outputs: string[]; limit: string; scenario: string }> = {
  'tranh-chap-voi-cong-ty-trung-quoc': {
    outputs: ['Bảng diễn biến và chứng cứ: sự kiện, tài liệu hỗ trợ, điểm còn thiếu và thời hạn cần kiểm tra.', 'Bản đánh giá lựa chọn xử lý: thương lượng, trọng tài hoặc tòa án, cùng điều kiện cần xác minh cho từng hướng.', 'Danh mục bước tiếp theo và phân công giữa doanh nghiệp, đầu mối tiếp nhận tại Việt Nam và luật sư đủ điều kiện tại Trung Quốc.'],
    limit: 'Đánh giá ban đầu không bao gồm việc tự động nộp đơn, đại diện tố tụng hoặc bảo đảm kết quả. Những công việc này cần phạm vi và thỏa thuận riêng.',
    scenario: 'Tình huống minh họa, không phải vụ việc khách hàng: một doanh nghiệp Việt Nam nhận máy móc khác thông số đã đặt. Trước khi chọn thủ tục, cần đối chiếu hợp đồng, hồ sơ nghiệm thu, thông báo lỗi và điều khoản giải quyết tranh chấp.',
  },
  'thu-hoi-cong-no-tai-trung-quoc': {
    outputs: ['Bảng đối chiếu khoản tiền yêu cầu, căn cứ thanh toán, khoản đã nhận và chủ thể có nghĩa vụ.', 'Danh mục chứng cứ còn thiếu và các thông tin cần xác minh về khả năng thực thi từ nguồn hợp pháp.', 'Phương án làm việc theo giai đoạn, dự toán theo phạm vi và điểm cần quyết định trước khi phát sinh công việc tiếp theo.'],
    limit: 'Thông tin về tài sản hoặc khả năng thanh toán có thể không đầy đủ. Không cam kết thu hồi tiền, thời gian thu hồi hoặc thay doanh nghiệp quyết định chi phí tố tụng.',
    scenario: 'Tình huống minh họa, không phải vụ việc khách hàng: nhà cung cấp giữ tiền đặt cọc sau khi đơn hàng không thực hiện. Hồ sơ cần phân biệt thỏa thuận hoàn tiền, bên nhận chuyển khoản và lý do giao dịch dừng lại.',
  },
  'hop-dong-voi-doi-tac-trung-quoc': {
    outputs: ['Bản hợp đồng có nhận xét hoặc đề xuất sửa đổi theo định dạng đã thống nhất.', 'Bảng vấn đề ưu tiên: chủ thể ký, thanh toán, chất lượng, giao nhận, trách nhiệm và cách giải quyết tranh chấp.', 'Danh sách câu hỏi để đàm phán và các giả định cần doanh nghiệp hoặc chuyên gia kỹ thuật xác nhận.'],
    limit: 'Rà soát pháp lý không thay thế kiểm định kỹ thuật, thẩm định thuế hay bản dịch chứng thực. Ngôn ngữ và giá trị của từng bản hợp đồng được xác định riêng.',
    scenario: 'Tình huống minh họa, không phải vụ việc khách hàng: doanh nghiệp đặt gia công theo bản vẽ riêng. Nội dung rà soát cần gắn lịch thanh toán với nghiệm thu, quyền đối với bản vẽ và xử lý sản phẩm không đạt yêu cầu.',
  },
  'tham-tra-cong-ty-trung-quoc': {
    outputs: ['Bản tổng hợp thông tin pháp nhân, nguồn tra cứu, ngày tra cứu và mức độ đối chiếu được.', 'Bảng điểm không nhất quán giữa tên trên hợp đồng, giấy đăng ký, bên nhận tiền và đơn vị thực hiện.', 'Danh sách rủi ro, giới hạn nguồn dữ liệu và câu hỏi cần xác minh trước khi ký hoặc chuyển tiền.'],
    limit: 'Không phải mọi nghĩa vụ, tranh chấp hoặc tài sản đều được công khai. Thẩm tra không phải chứng nhận đối tác an toàn và không mặc định bao gồm kiểm tra thực địa hay kiểm toán.',
    scenario: 'Tình huống minh họa, không phải vụ việc khách hàng: tên trên báo giá khác tên tài khoản nhận tiền. Cần xác định từng pháp nhân và cơ sở nhận tiền trước khi kết luận về giao dịch.',
  },
};
