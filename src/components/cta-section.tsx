export default function CtaSection() {
  return (
    <section className="relative bg-primary px-6 py-24 md:py-32 overflow-hidden">
      {/* Subtle decorative shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-surface/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-ink/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto flex flex-col items-center text-center gap-6">
        <span className="inline-flex items-center gap-2 bg-ink text-primary text-xs font-display font-bold px-4 py-2 rounded-full tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-soft" />
          Early Access đang mở
        </span>

        <h2
          className="font-display font-black tracking-tighter leading-tight text-ink"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          Bạn sẽ là người{" "}
          <span className="relative inline-block">
            đầu tiên.
            <span className="absolute bottom-1 left-0 w-full h-3 bg-ink/10 -z-10 rounded-full" />
          </span>
        </h2>

        <p className="text-ink/60 text-lg max-w-md leading-relaxed">
          Đăng ký ngay để nhận quyền truy cập sớm và bộ sticker độc quyền chỉ
          dành cho founding members.
        </p>

        <a
          href="#waitlist"
          className="inline-flex items-center gap-2 bg-ink text-primary font-display font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200 hover:scale-105 active:scale-95"
        >
          Đăng ký ngay
          <span aria-hidden="true">↑</span>
        </a>

        <p className="text-ink/35 text-xs font-medium">
          Miễn phí mãi mãi · Không spam · Hủy bất cứ lúc nào
        </p>
      </div>
    </section>
  );
}
