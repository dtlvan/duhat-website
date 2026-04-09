const steps = [
  {
    number: "01",
    title: "Đăng ký danh sách chờ",
    description: "Nhập email hoặc số điện thoại. Chỉ 10 giây, không cần thẻ tín dụng.",
  },
  {
    number: "02",
    title: "Nhận lời mời",
    description: "Chúng tôi gửi lời mời theo thứ tự. Đăng ký sớm, được ưu tiên trước.",
  },
  {
    number: "03",
    title: "Tải app và trải nghiệm",
    description: "Tạo tài khoản và bắt đầu giao du an toàn với bạn bè, gia đình.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-20 md:py-28 bg-surface">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-display font-black tracking-tighter text-ink"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Bắt đầu chỉ 3 bước
          </h2>
          <p className="text-ink-muted mt-3 text-lg leading-relaxed">
            Đơn giản, nhanh chóng, không rắc rối.
          </p>
        </div>

        {/* Horizontal steps on desktop, vertical on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col gap-3">
              <span className="font-display font-black text-primary text-4xl tracking-tighter">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-ink text-lg">
                {step.title}
              </h3>
              <p className="text-ink-muted text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
