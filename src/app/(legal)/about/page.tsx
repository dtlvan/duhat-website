import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Về chúng tôi — duhát",
  description: "Tìm hiểu về đội ngũ xây dựng duhát.",
};

export default function AboutPage() {
  return (
    <>
      <h1>Về chúng tôi</h1>
      <p>
        duhát được xây dựng bởi một đội ngũ kỹ sư và nhà thiết kế người Việt,
        với sứ mệnh tạo ra nền tảng liên lạc an toàn, đáng tin cậy và phù hợp
        văn hóa cho người Việt Nam.
      </p>
      <h2>Sứ mệnh</h2>
      <p>
        Chúng tôi tin rằng mọi cuộc trò chuyện đều xứng đáng được bảo vệ. Với
        mã hóa đầu cuối và thiết kế lấy người dùng làm trung tâm, duhát cam kết
        mang đến trải nghiệm nhắn tin riêng tư, tự do và không có quảng cáo.
      </p>
      <h2>Đội ngũ</h2>
      <p>
        Chúng tôi là những người trẻ đam mê công nghệ, gốc Việt, đang làm việc
        để xây dựng sản phẩm tốt nhất cho cộng đồng trong nước. Ra mắt dự kiến
        năm 2026.
      </p>
      <h2>Liên hệ</h2>
      <p>
        Để biết thêm thông tin, vui lòng liên hệ:{" "}
        <a href="mailto:hello@duhat.vn">hello@duhat.vn</a>
      </p>
    </>
  );
}
