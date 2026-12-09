import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Inforisen home"
      className={cn(
        "font-logo text-2xl font-extrabold text-ink-strong",
        className,
      )}
    >
      Inforisen
    </Link>
  );
}