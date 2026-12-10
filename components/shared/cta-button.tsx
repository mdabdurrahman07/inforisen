import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

type CtaButtonProps = Omit<React.ComponentProps<typeof Link>, "children"> & {
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light";
  icon?: "arrow" | "lock";
};

const variantMap = {
  solid: "brand",
  outline: "brand-outline",
  light: "brand-light",
} as const;

export function CtaButton({
  children,
  variant = "solid",
  icon,
  className,
  ...linkProps
}: CtaButtonProps) {
  return (
    <Link
      {...linkProps}
      className={buttonVariants({
        variant: variantMap[variant],
        size: "xl",
        className,
      })}
    >
      {icon === "lock" && <Lock aria-hidden />}
      {children}
      {icon === "arrow" && <ArrowUpRight aria-hidden />}
    </Link>
  );
}
