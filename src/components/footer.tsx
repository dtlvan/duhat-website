import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-strong px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <span className="font-display text-2xl font-black text-surface tracking-tight">
            duhát
          </span>
          <p className="text-surface/45 text-sm leading-relaxed max-w-xs">
            Giao du là phải chat. Nền tảng liên lạc an toàn và đáng tin cậy
            cho người Việt.
          </p>
        </div>

        {/* Công ty */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-display font-bold text-surface/35 uppercase tracking-widest">
            Công ty
          </p>
          <Link
            href="/about"
            className="text-surface/60 hover:text-surface text-sm transition-colors"
          >
            Về chúng tôi
          </Link>
        </div>

        {/* Pháp lý */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-display font-bold text-surface/35 uppercase tracking-widest">
            Pháp lý
          </p>
          <Link
            href="/terms"
            className="text-surface/60 hover:text-surface text-sm transition-colors"
          >
            Điều khoản sử dụng
          </Link>
          <Link
            href="/privacy"
            className="text-surface/60 hover:text-surface text-sm transition-colors"
          >
            Chính sách bảo mật
          </Link>
          <Link
            href="/delete-account"
            className="text-surface/60 hover:text-surface text-sm transition-colors"
          >
            Xóa tài khoản
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-surface/10">
        <p className="text-surface/25 text-xs">
          © 2026 duhát. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
