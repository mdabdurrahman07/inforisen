import { cn } from "@/lib/utils";

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("fill-current", className)}>
      <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
    </svg>
  );
}

export function Sparkles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-1.5 text-ink-strong", className)}
    >
      <Star className="size-2.5" />
      <Star className="size-5" />
      <Star className="size-2.5" />
    </div>
  );
}