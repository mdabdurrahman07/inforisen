import { cn } from "@/lib/utils";

export function SparkleStar({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("fill-current", className)}
      {...props}
    >
      <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
    </svg>
  );
}

export function Sparkles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-[30px] items-center gap-0.5 text-ink-strong",
        className,
      )}
    >
      <SparkleStar className="size-2.5" />
      <SparkleStar className="size-5" />
      <SparkleStar className="size-7.5" />
      <SparkleStar className="size-5" />
      <SparkleStar className="size-2.5" />
    </div>
  );
}
