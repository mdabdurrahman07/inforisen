"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Visual only for now. Real theme switching (next-themes) comes later.
export function ThemeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = useState(true);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={() => setIsDark((v) => !v)}
      className={cn(
        "relative h-8 w-15.5 shrink-0 rounded-full bg-ink-strong outline-none",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 size-7 rounded-full transition-transform duration-300",
          "bg-[radial-gradient(circle_at_30%_30%,#ffd9b8,#ff8a3d_60%,#fe6511)]",
          "shadow-[0_0_14px_rgba(255,138,61,0.7)]",
          isDark ? "translate-x-8" : "translate-x-0.5",
        )}
      />
    </button>
  );
}