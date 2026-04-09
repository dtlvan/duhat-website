const commitments = [
  {
    claim: "100% mã hóa đầu cuối",
    detail: "Mọi tin nhắn, cuộc gọi và file đều được mã hóa.",
    icon: "🔒",
  },
  {
    claim: "Không quảng cáo. Không bao giờ.",
    detail: "Doanh thu không đến từ dữ liệu của bạn.",
    icon: "🚫",
  },
  {
    claim: "10,000+ người đang chờ",
    detail: "Cộng đồng early access đang phát triển mỗi ngày.",
    icon: "🙌",
  },
];

const badges = [
  { icon: "🇻🇳", label: "Made in Vietnam" },
  { icon: "🛡️", label: "E2EE mặc định" },
  { icon: "👨‍👩‍👧", label: "Thân thiện gia đình" },
  { icon: "✨", label: "Sticker độc quyền" },
];

export default function TrustSection() {
  return (
    <section className="px-6 py-20 md:py-28 bg-surface-raised">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="font-display font-black tracking-tighter text-ink"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Được xây dựng với tâm huyết
          </h2>
          <p className="text-ink-muted mt-3 text-lg leading-relaxed">
            Bởi đội ngũ người Việt, cho người Việt.
          </p>
        </div>

        {/* Commitments — compact proof points, NOT big-number stat cards */}
        <div className="flex flex-col gap-4 mb-14">
          {commitments.map((c) => (
            <div
              key={c.claim}
              className="flex items-start gap-4 bg-surface rounded-2xl px-6 py-5"
            >
              <span className="text-2xl shrink-0 mt-0.5">{c.icon}</span>
              <div>
                <p className="font-display font-bold text-ink text-base">
                  {c.claim}
                </p>
                <p className="text-ink-subtle text-sm mt-0.5 leading-relaxed">
                  {c.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 bg-surface border border-border rounded-full px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/15"
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
