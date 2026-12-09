import { cn } from "@/lib/utils";

export function SectionTag({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-tag border border-brand-border bg-surface px-4 py-1.5",
        "text-xs font-semibold tracking-[0.15em] text-brand",
        className,
      )}
      {...props}
    />
  );
}