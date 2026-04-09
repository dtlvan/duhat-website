import PhoneMockup from "./phone-mockup";
import WaitlistForm from "./waitlist-form";

function ChatPreviewScreen() {
  return (
    <div className="h-full w-full bg-surface-raised flex flex-col pt-8">
      {/* Chat header */}
      <div className="px-4 py-3 bg-surface border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[oklch(0.70_0.12_280)] flex items-center justify-center text-white text-xs font-display font-bold">
          A
        </div>
        <div>
          <div className="text-xs font-display font-bold text-ink">
            An Nhiên
          </div>
          <div className="text-[10px] text-[oklch(0.60_0.15_155)] font-medium">
            Đang hoạt động
          </div>
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 px-3 py-4 flex flex-col gap-3 overflow-hidden">
        <div className="flex gap-2 items-end">
          <div className="w-6 h-6 rounded-full bg-[oklch(0.75_0.10_15)] shrink-0" />
          <div className="bg-surface rounded-2xl rounded-bl-sm px-3 py-2 text-[10px] text-ink-muted shadow-sm max-w-[70%]">
            Duhát hay lắm bạn ơi!
          </div>
        </div>
        <div className="flex gap-2 items-end flex-row-reverse">
          <div className="bg-primary rounded-2xl rounded-br-sm px-3 py-2 text-[10px] text-ink font-medium max-w-[70%]">
            Đúng rồi, mã hóa đầu cuối nữa nè
          </div>
        </div>
        <div className="flex gap-2 items-end">
          <div className="w-6 h-6 rounded-full bg-[oklch(0.75_0.10_15)] shrink-0" />
          <div className="bg-surface rounded-2xl rounded-bl-sm p-1.5 shadow-sm max-w-[60%]">
            <div className="w-12 h-12 rounded-xl bg-[oklch(0.75_0.12_300)] flex items-center justify-center text-2xl">
              🐉
            </div>
            <div className="text-[9px] text-ink-subtle mt-1 px-1">
              Sticker độc quyền
            </div>
          </div>
        </div>
        <div className="flex gap-2 items-end flex-row-reverse">
          <div className="bg-primary rounded-2xl rounded-br-sm px-3 py-2 text-[10px] text-ink font-medium max-w-[70%]">
            Thích quá
          </div>
        </div>
      </div>
      {/* Input bar */}
      <div className="px-3 py-3 bg-surface border-t border-border flex items-center gap-2">
        <div className="flex-1 bg-surface-raised rounded-full px-3 py-2 text-[10px] text-ink-subtle">
          Nhắn tin...
        </div>
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="oklch(0.15 0.015 109)"
            strokeWidth="2.5"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function LandingHero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background — solid primary with subtle texture */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-hover" />
      {/* Soft decorative shapes */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-surface/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-ink/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full px-6 py-24 pt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left: copy + form */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex items-center gap-2 bg-ink text-primary text-xs font-display font-black px-4 py-2 rounded-full w-fit tracking-widest uppercase animate-fadeInUp">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-soft" />
            Early Access — Đang mở đăng ký
          </span>

          <h1
            className="font-display font-black tracking-tighter leading-[0.9] animate-fadeInUp animation-delay-100"
            style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)" }}
          >
            <span className="block text-ink">Giao du</span>
            <span className="block text-ink">là phải</span>
            <span
              className="block"
              style={{
                WebkitTextFillColor: "transparent",
                WebkitTextStroke: "2.5px var(--color-ink)",
              }}
            >
              chat.
            </span>
          </h1>

          <p className="text-ink/65 text-lg md:text-xl font-medium max-w-lg animate-fadeInUp animation-delay-200 leading-relaxed">
            Ứng dụng chat Việt Nam với mã hóa đầu cuối, sticker độc quyền và
            giao diện thân thiện cho cả gia đình.
          </p>

          <div id="waitlist" className="animate-fadeInUp animation-delay-300">
            <WaitlistForm />
          </div>

          <div className="flex items-center gap-4 text-sm text-ink/50 font-medium animate-fadeInUp animation-delay-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.60_0.15_155)] inline-block" />
              Made in Vietnam
            </span>
            <span className="w-1 h-1 rounded-full bg-ink/25" />
            <span>Ra mắt 2026</span>
          </div>
        </div>

        {/* Right: phone mockup */}
        <div className="flex justify-center lg:justify-end animate-fadeInUp animation-delay-200">
          <div className="animate-float">
            <PhoneMockup>
              <ChatPreviewScreen />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
