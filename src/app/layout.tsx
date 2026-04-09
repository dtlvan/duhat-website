import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { Figtree } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin", "vietnamese"],
  variable: "--font-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://duhat.vn"),
  title: "duhát — Giao du là phải chat",
  description:
    "Ứng dụng nhắn tin an toàn với mã hóa đầu cuối, thiết kế riêng cho người Việt. Đăng ký early access ngay.",
  keywords: [
    "duhát",
    "chat",
    "nhắn tin",
    "mã hóa đầu cuối",
    "E2EE",
    "bảo mật",
    "Việt Nam",
    "ứng dụng chat",
    "sticker",
  ],
  openGraph: {
    title: "duhát — Giao du là phải chat",
    description:
      "Ứng dụng nhắn tin an toàn với mã hóa đầu cuối, thiết kế riêng cho người Việt.",
    url: "https://duhat.vn",
    siteName: "duhát",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "duhát — Giao du là phải chat",
    description:
      "Ứng dụng nhắn tin an toàn với mã hóa đầu cuối, thiết kế riêng cho người Việt.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${lexend.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
