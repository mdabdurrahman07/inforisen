import Image from "next/image";
import { Star } from "lucide-react";

import type { Testimonial } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialCard({
  testimonial,
  dimmed = false,
}: {
  testimonial: Testimonial;
  dimmed?: boolean;
}) {
  const { name, role, quote, rating, avatar } = testimonial;

  return (
    <figure
      className={cn(
        "flex flex-col gap-8 transition duration-300",
        dimmed && "opacity-40 blur-[1px]",
      )}
    >
      <div className="relative">
        <blockquote className="flex min-h-[257px] flex-col gap-5 rounded-card border border-brand-border bg-[linear-gradient(160deg,#1c1819_0%,#141011_100%)] p-8">
          <div
            className="inline-flex w-fit gap-1 rounded-lg bg-white/10 px-3 py-2"
            role="img"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                aria-hidden
                className={cn(
                  "size-4",
                  i < rating ? "fill-ink-strong text-ink-strong" : "text-white/30",
                )}
              />
            ))}
          </div>
          <p className="text-sm leading-relaxed text-ink-strong">{quote}</p>
        </blockquote>

        {/* Speech-bubble tip */}
        <span
          aria-hidden
          className="absolute -bottom-3 left-6 size-7 rotate-45 border-b border-r border-brand-border bg-[#141011]"
        />
      </div>

      <figcaption className="flex items-center gap-4 pl-2">
        <Image
          src={avatar}
          alt=""
          width={70}
          height={70}
          className="size-[70px] rounded-full border-2 border-brand object-cover"
        />
        <div className="flex flex-col">
          <span className="text-base font-semibold text-brand">{name}</span>
          <span className="text-sm text-ink-strong">{role}</span>
        </div>
      </figcaption>
    </figure>
  );
}