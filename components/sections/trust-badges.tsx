import Image from "next/image";
import { Star } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

// Logo sizes are approximate; the images keep their own aspect ratio.
const platforms = [
  { name: "Google", logo: "/images/trust/google.svg", w: 220, h: 72 },
  { name: "Trustpilot", logo: "/images/trust/trustpilot.svg", w: 270, h: 66 },
  { name: "Facebook", logo: "/images/trust/facebook.svg", w: 250, h: 58 },
] as const;

export function TrustBadges() {
  return (
    <section
      aria-labelledby="trust-title"
      className="relative isolate overflow-hidden pb-24 pt-20 lg:pb-[102px]"
    >
      {/* Blurred radial streaks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,138,61,0.16),transparent_70%)]"
      >
        <div className="absolute inset-0 bg-[repeating-conic-gradient(from_0deg_at_50%_50%,rgba(255,138,61,0.10)_0deg_4deg,transparent_4deg_9deg)] opacity-70 blur-[6px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <Container className="flex flex-col items-center gap-[60px]">
        <SectionHeading
          titleId="trust-title"
          tag="Why Choose Us"
          title="Why Users Choose Us?"
        />

        <ul className="grid w-full gap-6 md:grid-cols-3 lg:gap-[30px]">
          {platforms.map((p) => (
            <li
              key={p.name}
              className="glass flex min-h-[245px] flex-col items-center justify-center gap-6 rounded-card border border-brand-border/60 p-8"
            >
              <Image
                src={p.logo}
                alt={p.name}
                width={p.w}
                height={p.h}
                className="h-16 w-auto"
              />
              <div className="flex gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden className="size-7 fill-brand text-brand" />
                ))}
                <span className="sr-only">Rated 5 out of 5 on {p.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}