const stickers = [
  { emoji: "🐉", bg: "bg-[oklch(0.92_0.04_300)]", size: "w-20 h-20", rotate: "-rotate-12" },
  { emoji: "🌸", bg: "bg-[oklch(0.92_0.04_350)]", size: "w-14 h-14", rotate: "rotate-6" },
  { emoji: "⚡", bg: "bg-[oklch(0.92_0.04_90)]", size: "w-16 h-16", rotate: "-rotate-6" },
  { emoji: "🎮", bg: "bg-[oklch(0.92_0.04_270)]", size: "w-[4.5rem] h-[4.5rem]", rotate: "rotate-12" },
  { emoji: "🔥", bg: "bg-[oklch(0.92_0.04_40)]", size: "w-14 h-14", rotate: "-rotate-3" },
  { emoji: "🌈", bg: "bg-[oklch(0.92_0.04_200)]", size: "w-20 h-20", rotate: "rotate-8" },
  { emoji: "💎", bg: "bg-[oklch(0.92_0.04_160)]", size: "w-12 h-12", rotate: "-rotate-10" },
  { emoji: "🎵", bg: "bg-[oklch(0.92_0.04_10)]", size: "w-16 h-16", rotate: "rotate-5" },
];

const stickersRow2 = [
  { emoji: "🦋", bg: "bg-[oklch(0.92_0.04_320)]", size: "w-14 h-14", rotate: "rotate-10" },
  { emoji: "🍜", bg: "bg-[oklch(0.92_0.04_80)]", size: "w-[4.5rem] h-[4.5rem]", rotate: "-rotate-8" },
  { emoji: "🎉", bg: "bg-[oklch(0.92_0.04_120)]", size: "w-20 h-20", rotate: "rotate-3" },
  { emoji: "🐼", bg: "bg-[oklch(0.92_0.04_109)]", size: "w-16 h-16", rotate: "-rotate-5" },
  { emoji: "🚀", bg: "bg-[oklch(0.92_0.04_240)]", size: "w-14 h-14", rotate: "rotate-12" },
  { emoji: "💜", bg: "bg-[oklch(0.92_0.04_305)]", size: "w-[4.5rem] h-[4.5rem]", rotate: "-rotate-6" },
  { emoji: "🌺", bg: "bg-[oklch(0.92_0.04_25)]", size: "w-16 h-16", rotate: "rotate-9" },
  { emoji: "⭐", bg: "bg-[oklch(0.92_0.04_95)]", size: "w-20 h-20", rotate: "-rotate-12" },
];

function StickerBubble({
  emoji,
  bg,
  size,
  rotate,
}: {
  emoji: string;
  bg: string;
  size: string;
  rotate: string;
}) {
  return (
    <div
      className={`${bg} ${size} ${rotate} rounded-3xl flex items-center justify-center text-2xl shrink-0 hover:scale-110 hover:rotate-0 transition-all duration-200 cursor-default border border-ink/5`}
    >
      {emoji}
    </div>
  );
}

export default function StickerShowcase() {
  return (
    <section className="py-20 md:py-28 overflow-hidden bg-surface-warm">
      <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
        <h2
          className="font-display font-black tracking-tighter text-ink"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
        >
          Sticker chỉ có ở duhát
        </h2>
        <p className="text-ink-muted mt-3 text-lg leading-relaxed">
          Hàng trăm sticker động sắc màu, thiết kế riêng cho người Việt.
        </p>
      </div>

      {/* Row 1 */}
      <div className="flex gap-4 px-6 mb-4 overflow-x-auto justify-start md:justify-center flex-wrap md:flex-nowrap">
        {stickers.map((s, i) => (
          <StickerBubble
            key={i}
            emoji={s.emoji}
            bg={s.bg}
            size={s.size}
            rotate={s.rotate}
          />
        ))}
      </div>

      {/* Row 2 — offset */}
      <div className="flex gap-4 px-6 overflow-x-auto justify-start md:justify-center flex-wrap md:flex-nowrap md:ml-12">
        {stickersRow2.map((s, i) => (
          <StickerBubble
            key={i}
            emoji={s.emoji}
            bg={s.bg}
            size={s.size}
            rotate={s.rotate}
          />
        ))}
      </div>
    </section>
  );
}
