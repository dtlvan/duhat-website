import PhoneMockup from "./phone-mockup";

function ChatScreen() {
  return (
    <div className="h-full w-full bg-surface-raised flex flex-col pt-7">
      <div className="px-3 py-2.5 bg-surface border-b border-border flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[oklch(0.70_0.12_280)]" />
        <div>
          <div className="text-[10px] font-display font-bold text-ink">
            Nhóm Gia Đình
          </div>
          <div className="text-[8px] text-ink-subtle">3 thành viên</div>
        </div>
      </div>
      <div className="flex-1 px-2.5 py-3 flex flex-col gap-2 overflow-hidden">
        <div className="flex gap-1.5 items-end">
          <div className="w-5 h-5 rounded-full bg-[oklch(0.75_0.10_15)] shrink-0" />
          <div className="bg-surface rounded-2xl rounded-bl-sm px-2.5 py-1.5 text-[9px] text-ink-muted shadow-sm max-w-[65%]">
            Tối nay ăn gì vậy mọi người?
          </div>
        </div>
        <div className="flex gap-1.5 items-end flex-row-reverse">
          <div className="bg-primary rounded-2xl rounded-br-sm px-2.5 py-1.5 text-[9px] text-ink font-medium max-w-[65%]">
            Mình muốn ăn phở!
          </div>
        </div>
        <div className="flex gap-1.5 items-end">
          <div className="w-5 h-5 rounded-full bg-[oklch(0.80_0.08_80)] shrink-0" />
          <div className="bg-surface rounded-2xl rounded-bl-sm p-1.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[oklch(0.80_0.08_320)] flex items-center justify-center text-xl">
              🎉
            </div>
          </div>
        </div>
        <div className="flex gap-1.5 items-end flex-row-reverse">
          <div className="bg-primary rounded-2xl rounded-br-sm px-2.5 py-1.5 text-[9px] text-ink font-medium max-w-[65%]">
            OK đi thôi!
          </div>
        </div>
      </div>
      <div className="px-2.5 py-2 bg-surface border-t border-border flex items-center gap-1.5">
        <div className="flex-1 bg-surface-raised rounded-full px-2.5 py-1.5 text-[9px] text-ink-subtle">
          Nhắn tin...
        </div>
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-ink font-bold">
          →
        </div>
      </div>
    </div>
  );
}

function StickersScreen() {
  const stickerEmojis = [
    "🐉", "🌸", "⚡", "🎮", "🔥", "🌈", "💎", "🎵", "🦋", "🍜", "🎉", "🐼",
  ];
  const hues = [300, 350, 90, 270, 40, 200, 160, 10, 320, 80, 120, 109];
  return (
    <div className="h-full w-full bg-surface flex flex-col pt-7">
      <div className="px-3 py-2.5 border-b border-border">
        <div className="text-[10px] font-display font-black text-ink">
          Kho Sticker
        </div>
        <div className="text-[8px] text-ink-subtle mt-0.5">
          120+ sticker độc quyền
        </div>
      </div>
      <div className="flex-1 px-3 py-3 grid grid-cols-4 gap-2 content-start overflow-hidden">
        {stickerEmojis.map((emoji, i) => (
          <div
            key={i}
            className="rounded-xl aspect-square flex items-center justify-center text-lg"
            style={{ background: `oklch(0.88 0.06 ${hues[i]})` }}
          >
            {emoji}
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsScreen() {
  const items = [
    { icon: "🎨", label: "Giao diện", sub: "Tùy chỉnh màu sắc" },
    { icon: "🔒", label: "Bảo mật", sub: "Mã hóa & riêng tư" },
    { icon: "🔔", label: "Thông báo", sub: "Nhạc chuông, rung" },
    { icon: "👨‍👩‍👧", label: "Gia đình", sub: "Quản lý thành viên" },
    { icon: "🌙", label: "Chế độ tối", sub: "Bật / Tắt" },
  ];
  return (
    <div className="h-full w-full bg-surface-raised flex flex-col pt-7">
      <div className="px-3 py-2.5 bg-surface border-b border-border">
        <div className="text-[10px] font-display font-black text-ink">
          Cài đặt
        </div>
      </div>
      <div className="flex-1 px-3 py-2 flex flex-col gap-1.5 overflow-hidden">
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl px-3 py-2.5 flex items-center gap-2"
          >
            <span className="text-base">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-display font-bold text-ink truncate">
                {item.label}
              </div>
              <div className="text-[8px] text-ink-subtle truncate">
                {item.sub}
              </div>
            </div>
            <span className="text-ink-subtle text-[10px]">›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AppScreenshots() {
  return (
    <section className="py-20 md:py-28 overflow-hidden bg-surface-raised">
      <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
        <h2
          className="font-display font-black tracking-tighter text-ink"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
        >
          Giao diện đẹp, dễ dùng
        </h2>
        <p className="text-ink-muted mt-3 text-lg leading-relaxed">
          Được thiết kế tỉ mỉ cho trải nghiệm tốt nhất.
        </p>
      </div>

      <div className="flex justify-center items-end gap-6 px-6">
        {/* Left phone — tilted left */}
        <div className="hidden sm:block -rotate-6 hover:rotate-0 transition-transform duration-300 opacity-80 hover:opacity-100 scale-90 hover:scale-95 origin-bottom">
          <PhoneMockup screenClassName="bg-surface">
            <StickersScreen />
          </PhoneMockup>
        </div>

        {/* Center phone */}
        <div className="hover:scale-[1.02] transition-transform duration-300">
          <PhoneMockup>
            <ChatScreen />
          </PhoneMockup>
        </div>

        {/* Right phone — tilted right */}
        <div className="hidden sm:block rotate-6 hover:rotate-0 transition-transform duration-300 opacity-80 hover:opacity-100 scale-90 hover:scale-95 origin-bottom">
          <PhoneMockup screenClassName="bg-surface-raised">
            <SettingsScreen />
          </PhoneMockup>
        </div>
      </div>
    </section>
  );
}
