import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Xóa tài khoản — duhát",
  description: "Hướng dẫn xóa tài khoản duhát của bạn.",
};

export default function DeleteAccountPage() {
  return (
    <>
      <h1>Xóa tài khoản</h1>
      <p>
        Chúng tôi tôn trọng quyền riêng tư của bạn. Bạn có thể xóa tài khoản
        duhát và toàn bộ dữ liệu liên quan bất kỳ lúc nào.
      </p>
      <h2>Cách xóa tài khoản</h2>
      <p>
        Sau khi ứng dụng ra mắt, bạn có thể xóa tài khoản trực tiếp trong ứng
        dụng theo các bước sau:
      </p>
      <p>
        1. Mở duhát → vào <strong>Cài đặt</strong>
        <br />
        2. Chọn <strong>Tài khoản</strong> → <strong>Xóa tài khoản</strong>
        <br />
        3. Xác nhận bằng mật khẩu hoặc mã OTP
        <br />
        4. Tài khoản và toàn bộ dữ liệu sẽ bị xóa vĩnh viễn trong vòng 30 ngày
      </p>
      <h2>Dữ liệu bị xóa bao gồm</h2>
      <p>
        Hồ sơ cá nhân, tin nhắn, danh sách liên hệ, sticker tự tạo và mọi dữ
        liệu liên quan đến tài khoản của bạn.
      </p>
      <h2>Yêu cầu xóa thủ công</h2>
      <p>
        Nếu bạn chưa có tài khoản hoặc cần hỗ trợ, gửi yêu cầu xóa dữ liệu
        tới <a href="mailto:privacy@duhat.vn">privacy@duhat.vn</a> với tiêu đề
        "Yêu cầu xóa tài khoản". Chúng tôi sẽ xử lý trong vòng 7 ngày làm việc.
      </p>
    </>
  );
}
