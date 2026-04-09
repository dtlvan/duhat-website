"use client";

import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";

interface WaitlistFormProps {
  dark?: boolean;
}

export default function WaitlistForm({ dark = false }: WaitlistFormProps) {
  const [tab, setTab] = useState<"email" | "phone">("email");
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    setSubmitted(true);
  }

  const tabBase =
    "px-4 py-2 rounded-full text-sm font-display font-bold transition-all cursor-pointer";
  const tabActive = dark
    ? "bg-primary text-ink shadow-sm"
    : "bg-ink text-primary shadow-sm";
  const tabInactive = dark
    ? "text-surface/50 hover:text-surface/80"
    : "text-ink-subtle hover:text-ink";

  const inputClass = dark
    ? "flex-1 bg-surface-strong border border-surface-strong text-surface placeholder:text-surface/40 rounded-2xl px-5 py-3.5 text-sm font-body outline-none focus:border-primary transition-colors"
    : "flex-1 bg-surface/80 border border-border text-ink placeholder:text-ink-subtle rounded-2xl px-5 py-3.5 text-sm font-body outline-none focus:border-ink focus:bg-surface transition-all";

  if (submitted) {
    return (
      <div className="flex items-center gap-3 font-display font-bold text-base py-2">
        <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
          <Zap size={16} className="text-ink" fill="currentColor" />
        </span>
        <span className={dark ? "text-surface" : "text-ink"}>
          Bạn đã trong danh sách!
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full max-w-md">
      <div
        className={`flex gap-1 p-1 rounded-full w-fit ${
          dark ? "bg-surface-strong" : "bg-ink/10"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setTab("email");
            setValue("");
          }}
          className={`${tabBase} ${tab === "email" ? tabActive : tabInactive}`}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("phone");
            setValue("");
          }}
          className={`${tabBase} ${tab === "phone" ? tabActive : tabInactive}`}
        >
          Số điện thoại
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        {tab === "phone" && (
          <span
            className={`flex items-center px-4 rounded-2xl text-sm font-bold font-display border ${
              dark
                ? "bg-surface-strong border-surface-strong text-surface"
                : "bg-surface/80 border-border text-ink"
            }`}
          >
            +84
          </span>
        )}
        <input
          type={tab === "email" ? "email" : "tel"}
          className={inputClass}
          placeholder={tab === "email" ? "email@example.com" : "09x xxx xxxx"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          aria-label={tab === "email" ? "Địa chỉ email" : "Số điện thoại"}
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-ink font-display font-black px-5 py-3.5 rounded-2xl text-sm transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          Tham gia <ArrowRight size={15} />
        </button>
      </form>
    </div>
  );
}
