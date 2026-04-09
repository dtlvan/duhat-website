import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng — duhát",
  description: "Điều khoản sử dụng dịch vụ duhát.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Điều khoản sử dụng</h1>
      <p>Cập nhật lần cuối: tháng 4, 2026</p>
      <h2>1. Chấp thuận điều khoản</h2>
      <p>
        Bằng cách sử dụng duhát, bạn đồng ý tuân theo các điều khoản và điều
        kiện được nêu trong tài liệu này. Nếu bạn không đồng ý, vui lòng không
        sử dụng dịch vụ.
      </p>
      <h2>2. Sử dụng dịch vụ</h2>
      <p>
        Bạn đồng ý sử dụng duhát chỉ cho các mục đích hợp pháp và không vi phạm
        quyền của người khác. Nghiêm cấm sử dụng dịch vụ để phát tán nội dung
        spam, lừa đảo hoặc vi phạm pháp luật Việt Nam.
      </p>
      <h2>3. Tài khoản người dùng</h2>
      <p>
        Bạn chịu trách nhiệm bảo mật thông tin tài khoản và mọi hoạt động xảy
        ra dưới tài khoản của mình. Thông báo cho chúng tôi ngay nếu phát hiện
        truy cập trái phép.
      </p>
      <h2>4. Quyền sở hữu trí tuệ</h2>
      <p>
        Toàn bộ nội dung, thiết kế và phần mềm của duhát thuộc sở hữu của công
        ty. Bạn không được sao chép, phân phối hoặc tạo sản phẩm phái sinh mà
        không có sự cho phép bằng văn bản.
      </p>
      <h2>5. Thay đổi điều khoản</h2>
      <p>
        Chúng tôi có thể cập nhật điều khoản này theo thời gian. Phiên bản mới
        nhất sẽ luôn được đăng tải tại trang này.
      </p>
    </>
  );
}
