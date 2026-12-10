import Image from "next/image";

import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  variant?: "plain" | "glow";
  className?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  variant = "plain",
  className,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col gap-8 overflow-hidden rounded-card p-8",
        variant === "plain"
          ? "border-2 border-brand-border bg-[linear-gradient(160deg,#2a2527_0%,#1a1617_100%)]"
          : "border border-brand/60 bg-[linear-gradient(180deg,#120e0d_0%,#2b1608_55%,#7a3a12_130%)]",
        className,
      )}
    >
      <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-brand-border bg-black/50">
        <div aria-hidden className="pattern-diamonds absolute inset-0" />
        <Image
          src={icon}
          alt=""
          width={80}
          height={80}
          className="relative size-full object-contain p-1"
        />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-medium leading-normal text-brand">
          {title}
        </h3>
        <p className="text-sm leading-normal text-ink-body">{description}</p>
      </div>
    </article>
  );
}