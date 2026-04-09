import Link from "next/link";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Simple top bar */}
      <header className="bg-[#EAF057] px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-black text-[#1a1a1a] tracking-tight">
            duhát
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors"
          >
            ← Trang chủ
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 py-16">
        <div className="legal-prose">{children}</div>
      </main>

      <footer className="px-6 py-8 border-t border-neutral-100 text-center">
        <p className="text-neutral-400 text-xs">
          © 2026 duhát. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
