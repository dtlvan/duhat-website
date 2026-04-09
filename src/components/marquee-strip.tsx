interface MarqueeStripProps {
  items: string[];
  dark?: boolean;
  reverse?: boolean;
}

export default function MarqueeStrip({
  items,
  dark = false,
  reverse = false,
}: MarqueeStripProps) {
  const repeated = [...items, ...items, ...items];
  const bg = dark ? "bg-surface-strong" : "bg-primary";
  const text = dark ? "text-primary" : "text-ink";
  const dot = dark ? "bg-primary/30" : "bg-ink/20";
  const animationName = reverse ? "marqueeScrollReverse" : "marqueeScroll";

  return (
    <div className={`${bg} overflow-hidden py-4`}>
      <div
        className="marquee-track flex gap-8 w-max"
        style={{ animation: `${animationName} 30s linear infinite` }}
      >
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span
              className={`text-sm font-display font-black tracking-widest uppercase ${text} whitespace-nowrap`}
            >
              {item}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${dot}`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
