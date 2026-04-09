import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chính sách bảo mật — duhát",
  description: "Chính sách bảo mật và quyền riêng tư của duhát.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Chính sách bảo mật</h1>
      <p>Cập nhật lần cuối: tháng 4, 2026</p>
      <h2>1. Thông tin chúng tôi thu thập</h2>
      <p>
        Chúng tôi thu thập thông tin bạn cung cấp khi đăng ký (email hoặc số
        điện thoại) và dữ liệu sử dụng ẩn danh để cải thiện dịch vụ. Chúng tôi
        không bán thông tin cá nhân của bạn.
      </p>
      <h2>2. Mã hóa đầu cuối</h2>
      <p>
        Toàn bộ tin nhắn được mã hóa đầu cuối (E2EE). Điều này có nghĩa là ngay
        cả duhát cũng không thể đọc nội dung cuộc trò chuyện của bạn.
      </p>
      <h2>3. Lưu trữ dữ liệu</h2>
      <p>
        Dữ liệu được lưu trữ trên các máy chủ đặt tại Việt Nam và tuân thủ
        quy định pháp luật về bảo vệ dữ liệu cá nhân. Chúng tôi áp dụng các
        biện pháp bảo mật kỹ thuật và tổ chức phù hợp.
      </p>
      <h2>4. Quyền của bạn</h2>
      <p>
        Bạn có quyền truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân của mình
        bất kỳ lúc nào. Xem hướng dẫn xóa tài khoản tại trang{" "}
        <a href="/delete-account">Xóa tài khoản</a>.
      </p>
      <h2>5. Liên hệ</h2>
      <p>
        Mọi thắc mắc về quyền riêng tư, liên hệ:{" "}
        <a href="mailto:privacy@duhat.vn">privacy@duhat.vn</a>
      </p>
    </>
  );
}
