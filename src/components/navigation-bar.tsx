"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-2xl font-black text-ink tracking-tight hover:opacity-80 transition-opacity"
        >
          duhát
        </Link>
        <a
          href="#waitlist"
          className="font-display text-xs font-bold bg-primary hover:bg-primary-hover text-ink px-4 py-2.5 rounded-full tracking-wide uppercase transition-all duration-200 hover:scale-105 active:scale-95"
        >
          Đăng ký sớm
        </a>
      </div>
    </header>
  );
}
