import { cn } from "@/lib/utils";

// Decorative flowing lines behind the "Who can benefit" section.
export function WaveLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1920 900"
      preserveAspectRatio="none"
      fill="none"
      className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)}
    >
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M-100 ${300 + i * 22} C 300 ${120 + i * 18}, 700 ${620 - i * 10}, 1100 ${420 + i * 14} S 1700 ${160 + i * 20}, 2020 ${380 + i * 12}`}
          stroke="#ff8a3d"
          strokeOpacity={0.12}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}