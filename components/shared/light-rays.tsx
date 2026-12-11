import { cn } from "@/lib/utils";

export function LightRays({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_85%_0%,rgba(255,138,61,0.18),transparent_70%)]" />
      <div className="absolute -right-40 -top-40 h-[900px] w-[1100px] bg-[repeating-linear-gradient(115deg,transparent_0_70px,rgba(255,138,61,0.07)_70px_150px)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
    </div>
  );
}