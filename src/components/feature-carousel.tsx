import { Lock, ShieldCheck, Heart, Palette, Users } from "lucide-react";
import PhoneMockup from "./phone-mockup";

/* ════════════════════════════════════════════
   Phone screens — detailed visual content
   ════════════════════════════════════════════ */

function EncryptionScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-[oklch(0.94_0.04_280)] to-surface flex flex-col p-4 gap-3 pt-8">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-[oklch(0.85_0.06_280)]" />
        <div className="flex-1">
          <div className="h-2.5 w-20 bg-[oklch(0.85_0.06_280)] rounded-full" />
          <div className="h-2 w-14 bg-[oklch(0.90_0.04_280)] rounded-full mt-1" />
        </div>
        <Lock size={14} className="text-[oklch(0.55_0.10_280)]" />
      </div>
      <div className="flex flex-col gap-2.5 flex-1">
        <div className="self-start bg-[oklch(0.92_0.04_280)] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[75%]">
          <div className="h-2 w-28 bg-[oklch(0.85_0.06_280)] rounded-full" />
          <div className="h-2 w-20 bg-[oklch(0.85_0.06_280)] rounded-full mt-1.5" />
          <div className="flex items-center gap-1 mt-1.5">
            <Lock size={8} className="text-[oklch(0.55_0.10_280)]" />
            <div className="h-1.5 w-8 bg-[oklch(0.85_0.06_280)] rounded-full" />
          </div>
        </div>
        <div className="self-end bg-[oklch(0.50_0.12_280)] rounded-2xl rounded-tr-sm px-3 py-2 max-w-[75%]">
          <div className="h-2 w-24 bg-[oklch(0.60_0.08_280)] rounded-full" />
          <div className="h-2 w-16 bg-[oklch(0.60_0.08_280)] rounded-full mt-1.5" />
          <div className="flex items-center gap-1 mt-1.5 justify-end">
            <Lock size={8} className="text-[oklch(0.70_0.06_280)]" />
            <div className="h-1.5 w-6 bg-[oklch(0.60_0.08_280)] rounded-full" />
          </div>
        </div>
        <div className="self-start bg-[oklch(0.92_0.04_280)] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[60%]">
          <div className="h-2 w-20 bg-[oklch(0.85_0.06_280)] rounded-full" />
          <div className="flex items-center gap-1 mt-1.5">
            <Lock size={8} className="text-[oklch(0.55_0.10_280)]" />
            <div className="h-1.5 w-6 bg-[oklch(0.85_0.06_280)] rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 py-2 bg-[oklch(0.92_0.04_280)] rounded-xl">
        <Lock size={10} className="text-[oklch(0.50_0.12_280)]" />
        <span className="text-[9px] font-display font-bold text-[oklch(0.50_0.12_280)] tracking-wide">
          MÃ HÓA ĐẦU CUỐI
        </span>
      </div>
    </div>
  );
}

function SafetyScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-[oklch(0.96_0.02_155)] to-surface flex flex-col p-4 gap-2 pt-8">
      {/* Warning alert */}
      <div className="bg-[oklch(0.95_0.04_85)] border border-[oklch(0.88_0.06_85)] rounded-xl p-3 flex items-start gap-2">
        <div className="w-6 h-6 rounded-full bg-[oklch(0.80_0.10_85)] flex items-center justify-center text-[oklch(0.40_0.10_85)] text-xs font-bold shrink-0">
          !
        </div>
        <div>
          <div className="h-2.5 w-24 bg-[oklch(0.85_0.06_85)] rounded-full" />
          <div className="h-2 w-32 bg-[oklch(0.90_0.04_85)] rounded-full mt-1.5" />
        </div>
      </div>
      {/* Blocked contact */}
      <div className="bg-[oklch(0.96_0.02_25)] border border-[oklch(0.92_0.03_25)] rounded-xl p-3 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[oklch(0.88_0.04_25)]" />
        <div className="flex-1">
          <div className="h-2.5 w-20 bg-[oklch(0.85_0.05_25)] rounded-full" />
          <div className="h-2 w-28 bg-[oklch(0.92_0.03_25)] rounded-full mt-1" />
        </div>
        <ShieldCheck size={16} className="text-[oklch(0.60_0.10_25)]" />
      </div>
      {/* Safe contacts */}
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-surface border border-[oklch(0.92_0.03_155)] rounded-xl p-3 flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-[oklch(0.92_0.04_155)]" />
          <div className="flex-1">
            <div className="h-2.5 w-16 bg-[oklch(0.88_0.04_155)] rounded-full" />
            <div className="h-2 w-24 bg-[oklch(0.93_0.02_155)] rounded-full mt-1" />
          </div>
          <div className="w-5 h-5 rounded-full bg-[oklch(0.92_0.04_155)] flex items-center justify-center">
            <ShieldCheck size={10} className="text-[oklch(0.50_0.12_155)]" />
          </div>
        </div>
      ))}
      {/* Toggle */}
      <div className="mt-auto bg-[oklch(0.92_0.04_155)] rounded-xl p-3 flex items-center justify-between">
        <div className="h-2.5 w-24 bg-[oklch(0.85_0.06_155)] rounded-full" />
        <div className="w-10 h-5 rounded-full bg-[oklch(0.50_0.12_155)] relative">
          <div className="w-4 h-4 rounded-full bg-surface absolute right-0.5 top-0.5" />
        </div>
      </div>
    </div>
  );
}

function FamilyScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-[oklch(0.96_0.02_15)] to-surface flex flex-col p-4 gap-3 pt-8">
      {/* Family group header */}
      <div className="bg-[oklch(0.92_0.04_15)] rounded-2xl p-3 flex items-center gap-2">
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-[oklch(0.80_0.06_15)] border-2 border-[oklch(0.92_0.04_15)] flex items-center justify-center text-xs">
            👵
          </div>
          <div className="w-8 h-8 rounded-full bg-[oklch(0.80_0.08_60)] border-2 border-[oklch(0.92_0.04_15)] flex items-center justify-center text-xs">
            👨
          </div>
          <div className="w-8 h-8 rounded-full bg-[oklch(0.80_0.08_85)] border-2 border-[oklch(0.92_0.04_15)] flex items-center justify-center text-xs">
            👧
          </div>
        </div>
        <div>
          <div className="h-2.5 w-16 bg-[oklch(0.85_0.05_15)] rounded-full" />
          <div className="h-2 w-20 bg-[oklch(0.90_0.03_15)] rounded-full mt-1" />
        </div>
      </div>
      {/* Chat messages */}
      <div className="self-start bg-[oklch(0.92_0.04_15)] rounded-2xl rounded-tl-sm px-3 py-2 max-w-[80%]">
        <div className="text-[10px] font-display font-bold text-[oklch(0.60_0.08_15)] mb-1">
          Bà Hai
        </div>
        <div className="h-2 w-24 bg-[oklch(0.85_0.05_15)] rounded-full" />
        <div className="h-2 w-16 bg-[oklch(0.85_0.05_15)] rounded-full mt-1" />
      </div>
      <div className="self-end bg-[oklch(0.55_0.10_15)] rounded-2xl rounded-tr-sm px-3 py-2 max-w-[70%]">
        <div className="h-2 w-20 bg-[oklch(0.70_0.06_15)] rounded-full" />
      </div>
      {/* Sticker */}
      <div className="self-start flex flex-col items-start">
        <div className="text-[10px] font-display font-bold text-[oklch(0.60_0.08_15)] mb-1 ml-1">
          Ba
        </div>
        <div className="w-16 h-16 rounded-2xl bg-[oklch(0.92_0.04_15)] flex items-center justify-center text-2xl">
          🤗
        </div>
      </div>
      {/* Large text indicator */}
      <div className="mt-auto bg-[oklch(0.96_0.02_15)] border border-[oklch(0.92_0.03_15)] rounded-xl p-2 flex items-center justify-center gap-1.5">
        <span className="text-[9px] font-display font-bold text-[oklch(0.60_0.08_15)]">
          CHỮ LỚN
        </span>
        <span className="text-[9px] text-[oklch(0.75_0.04_15)]">·</span>
        <span className="text-[9px] font-display font-bold text-[oklch(0.60_0.08_15)]">
          ĐƠN GIẢN
        </span>
      </div>
    </div>
  );
}

function CustomizeScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-[oklch(0.96_0.02_80)] to-surface flex flex-col p-4 gap-3 pt-8">
      {/* Theme picker */}
      <div className="bg-surface rounded-2xl border border-[oklch(0.92_0.03_80)] p-3">
        <div className="h-2.5 w-16 bg-[oklch(0.88_0.04_80)] rounded-full mb-3" />
        <div className="flex gap-2">
          {[280, 15, 155, 80, 300].map((hue, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-full ${i === 3 ? "ring-2 ring-offset-2" : ""}`}
              style={{
                background: `oklch(0.65 0.12 ${hue})`,
                ...(i === 3
                  ? { ringColor: `oklch(0.50 0.12 80)` }
                  : {}),
              }}
            />
          ))}
        </div>
      </div>
      {/* Background options */}
      <div className="bg-surface rounded-2xl border border-[oklch(0.92_0.03_80)] p-3">
        <div className="h-2.5 w-20 bg-[oklch(0.88_0.04_80)] rounded-full mb-3" />
        <div className="grid grid-cols-3 gap-2">
          {[220, 340, 155].map((hue, i) => (
            <div
              key={i}
              className="rounded-xl aspect-[3/4]"
              style={{
                background: `linear-gradient(135deg, oklch(0.85 0.06 ${hue}), oklch(0.70 0.10 ${hue + 20}))`,
              }}
            />
          ))}
        </div>
      </div>
      {/* Ringtone */}
      <div className="bg-surface rounded-2xl border border-[oklch(0.92_0.03_80)] p-3 flex items-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-[oklch(0.92_0.04_80)] flex items-center justify-center text-lg">
          🎵
        </div>
        <div className="flex-1">
          <div className="h-2.5 w-20 bg-[oklch(0.88_0.04_80)] rounded-full" />
          <div className="h-2 w-28 bg-[oklch(0.93_0.02_80)] rounded-full mt-1" />
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "oklch(0.50 0.12 80)" }}
        >
          <span className="text-surface text-xs">▶</span>
        </div>
      </div>
    </div>
  );
}

function CommunityScreen() {
  return (
    <div className="h-full bg-gradient-to-b from-[oklch(0.96_0.02_300)] to-surface flex flex-col p-4 gap-2.5 pt-8">
      {/* AMA card */}
      <div className="bg-[oklch(0.92_0.04_300)] rounded-2xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-[oklch(0.80_0.06_300)] flex items-center justify-center text-xs">
            👑
          </div>
          <div>
            <div className="h-2.5 w-20 bg-[oklch(0.85_0.05_300)] rounded-full" />
            <div className="h-2 w-12 bg-[oklch(0.90_0.03_300)] rounded-full mt-1" />
          </div>
        </div>
        <div className="bg-[oklch(0.85_0.06_300)] rounded-xl px-2.5 py-1.5 inline-flex">
          <span className="text-[9px] font-display font-bold text-[oklch(0.40_0.12_300)]">
            LIVE AMA
          </span>
        </div>
      </div>
      {/* KOL channels */}
      {[
        { emoji: "⭐", w: "w-16" },
        { emoji: "🎤", w: "w-20" },
        { emoji: "🎮", w: "w-14" },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-surface border border-[oklch(0.92_0.03_300)] rounded-xl p-2.5 flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-[oklch(0.92_0.04_300)] flex items-center justify-center text-sm">
            {item.emoji}
          </div>
          <div className="flex-1">
            <div
              className={`h-2.5 ${item.w} bg-[oklch(0.88_0.04_300)] rounded-full`}
            />
            <div className="h-2 w-12 bg-[oklch(0.93_0.02_300)] rounded-full mt-1" />
          </div>
          <div
            className="text-surface text-[8px] font-display font-bold px-2 py-1 rounded-full"
            style={{ background: "oklch(0.50 0.12 300)" }}
          >
            Theo dõi
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════
   Feature sections — each with unique layout
   ════════════════════════════════════════════ */

export default function FeatureCarousel() {
  return (
    <>
      {/* ── Section header ── */}
      <section className="pt-24 md:pt-32 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-display font-black tracking-tighter text-ink"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Tính năng nổi bật
          </h2>
          <p className="text-ink-muted text-lg mt-3 max-w-lg leading-relaxed">
            An toàn, vui, và hoàn toàn trong tầm kiểm soát của bạn.
          </p>
        </div>
      </section>

      {/* ═══ 1. Encryption — flagship, dark bg ═══ */}
      <section className="bg-surface-strong py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 bg-primary text-ink text-xs font-display font-bold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit">
              <Lock size={12} />
              Bảo mật
            </span>
            <h3
              className="font-display font-black text-surface tracking-tighter leading-[0.95]"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
            >
              Mã hóa đầu cuối.
              <span className="block text-primary mt-1">
                Riêng tư. Thật sự.
              </span>
            </h3>
            <p className="text-surface/55 text-base md:text-lg leading-relaxed max-w-md">
              Toàn bộ tin nhắn được mã hóa đầu cuối. Chỉ bạn và người nhận mới
              đọc được — ngay cả duhát cũng không thể truy cập nội dung của bạn.
            </p>
            {/* Security proof points */}
            <div className="flex flex-col gap-2 mt-2">
              {[
                "Mã hóa E2EE mọi tin nhắn & cuộc gọi",
                "Không lưu trữ nội dung trên server",
                "Xác minh danh tính đầu cuối",
              ].map((text) => (
                <div key={text} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Lock size={10} className="text-primary" />
                  </div>
                  <span className="text-surface/45 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup className="w-[260px] md:w-[280px]">
              <EncryptionScreen />
            </PhoneMockup>
          </div>
        </div>
      </section>

      {/* ═══ 2. Safety — light bg, phone right ═══ */}
      <section className="py-20 md:py-28 px-6 bg-surface">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col gap-5 lg:order-1">
            <span className="inline-flex items-center gap-2 bg-[oklch(0.92_0.04_155)] text-[oklch(0.40_0.12_155)] text-xs font-display font-bold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit">
              <ShieldCheck size={12} />
              An toàn
            </span>
            <h3
              className="font-display font-black text-ink tracking-tighter leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Chống lừa đảo.
              <span className="block text-[oklch(0.45_0.12_155)]">
                Luôn được bảo vệ.
              </span>
            </h3>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-md">
              Tự động nhận diện số điện thoại lạ, cảnh báo link nguy hiểm. Bạn
              toàn quyền kiểm soát ai có thể nhắn tin và tìm kiếm thông tin
              liên lạc của mình.
            </p>
            {/* Safety highlights */}
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                "Phát hiện spam tự động",
                "Cảnh báo link lừa đảo",
                "Chặn số lạ",
                "Kiểm soát quyền riêng tư",
              ].map((label) => (
                <span
                  key={label}
                  className="text-xs font-medium bg-[oklch(0.96_0.02_155)] text-[oklch(0.40_0.10_155)] px-3 py-1.5 rounded-full border border-[oklch(0.92_0.03_155)]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-center lg:order-2">
            <PhoneMockup className="w-[260px] md:w-[280px]">
              <SafetyScreen />
            </PhoneMockup>
          </div>
        </div>
      </section>

      {/* ═══ 3. Family — warm bg, phone left, text right ═══ */}
      <section className="py-20 md:py-28 px-6 bg-surface-warm">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex justify-center">
            <PhoneMockup className="w-[260px] md:w-[280px]">
              <FamilyScreen />
            </PhoneMockup>
          </div>
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 bg-[oklch(0.92_0.04_15)] text-[oklch(0.50_0.10_15)] text-xs font-display font-bold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit">
              <Heart size={12} />
              Gia đình
            </span>
            <h3
              className="font-display font-black text-ink tracking-tighter leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Cho cả gia đình.
              <span className="block text-[oklch(0.55_0.10_15)]">
                Kết nối mọi thế hệ.
              </span>
            </h3>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-md">
              Giao diện đơn giản dành cho người lớn tuổi. Sticker Việt độc
              quyền, mini-games vui nhộn. Chế độ gia đình giúp mọi thành viên
              luôn gần nhau.
            </p>
            {/* Family features */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              {[
                { emoji: "👵", label: "Chế độ chữ lớn" },
                { emoji: "👨‍👩‍👧", label: "Nhóm gia đình" },
                { emoji: "🎮", label: "Mini-games" },
                { emoji: "🔔", label: "Nhắc nhở sức khỏe" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 bg-surface rounded-xl px-3 py-2.5"
                >
                  <span className="text-lg">{item.emoji}</span>
                  <span className="text-sm text-ink-muted font-medium">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. Customization — cool bg, phone right ═══ */}
      <section className="py-20 md:py-28 px-6 bg-surface-raised">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col gap-5 lg:order-1">
            <span className="inline-flex items-center gap-2 bg-[oklch(0.92_0.04_80)] text-[oklch(0.45_0.12_80)] text-xs font-display font-bold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit">
              <Palette size={12} />
              Cá nhân hóa
            </span>
            <h3
              className="font-display font-black text-ink tracking-tighter leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Của riêng bạn.
              <span className="block text-[oklch(0.50_0.12_80)]">
                Sáng tạo không giới hạn.
              </span>
            </h3>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-md">
              Đổi theme, hình nền, nhạc chờ, nhạc chuông. Tùy biến từ giao
              diện đến âm thanh. Biến duhát thành không gian của riêng bạn.
            </p>
            {/* Customization options preview */}
            <div className="flex gap-3 mt-2">
              {[
                { label: "Theme", icon: "🎨" },
                { label: "Hình nền", icon: "🖼️" },
                { label: "Nhạc chuông", icon: "🎵" },
                { label: "Font chữ", icon: "✏️" },
              ].map((opt) => (
                <div
                  key={opt.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[oklch(0.96_0.02_80)] border border-[oklch(0.92_0.03_80)] flex items-center justify-center text-lg">
                    {opt.icon}
                  </div>
                  <span className="text-[11px] text-ink-subtle font-medium">
                    {opt.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center lg:order-2">
            <PhoneMockup className="w-[260px] md:w-[280px]">
              <CustomizeScreen />
            </PhoneMockup>
          </div>
        </div>
      </section>

      {/* ═══ 5. Community — white bg, phone left ═══ */}
      <section className="py-20 md:py-28 px-6 bg-surface">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex justify-center">
            <PhoneMockup className="w-[260px] md:w-[280px]">
              <CommunityScreen />
            </PhoneMockup>
          </div>
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 bg-[oklch(0.92_0.04_300)] text-[oklch(0.45_0.12_300)] text-xs font-display font-bold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit">
              <Users size={12} />
              Cộng đồng
            </span>
            <h3
              className="font-display font-black text-ink tracking-tighter leading-[0.95]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
            >
              Không chỉ là chat.
              <span className="block text-[oklch(0.50_0.12_300)]">
                Cộng đồng sôi động.
              </span>
            </h3>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-md">
              AMA với chuyên gia, KOL channels, brand accounts. Kết nối rộng
              hơn, chia sẻ nhiều hơn. Xây dựng cộng đồng chất lượng ngay trên
              duhát.
            </p>
            {/* Community highlights */}
            <div className="flex flex-col gap-2 mt-2">
              {[
                { emoji: "👑", text: "AMA trực tiếp với chuyên gia" },
                { emoji: "📢", text: "Kênh KOL & thương hiệu" },
                { emoji: "🎯", text: "Nhóm sở thích chung" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-lg">{item.emoji}</span>
                  <span className="text-sm text-ink-muted">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
