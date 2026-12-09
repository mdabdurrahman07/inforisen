import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const surfaceCardVariants = cva("relative overflow-hidden rounded-card border", {
  variants: {
    variant: {
      surface: "border-brand-border bg-surface",
      glass: "glass border-white/10",
      outline: "border-brand-border/60 bg-transparent",
    },
    padding: {
      none: "",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: { variant: "surface", padding: "md" },
});

export function SurfaceCard({
  className,
  variant,
  padding,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof surfaceCardVariants>) {
  return (
    <div
      className={cn(surfaceCardVariants({ variant, padding }), className)}
      {...props}
    />
  );
}