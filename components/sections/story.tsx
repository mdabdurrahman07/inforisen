import { Bitcoin } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { Highlight } from "@/components/shared/section-heading";
import { SectionTag } from "@/components/shared/section-tag";
import { Sparkles } from "@/components/shared/sparkles";
import { cn } from "@/lib/utils";

// Ring diameters as a % of the 580px artwork (580 / 480 / 380 / 280)
const rings = [100, 82.76, 65.52, 48.28] as const;

function CurlArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 108 80"
      fill="none"
      aria-hidden
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("stroke-brand", className)}
    >
      <path d="M6 62C18 14 62 2 96 28" />
      <path d="M82 16l14 12-18 6" />
    </svg>
  );
}

function StoryArtwork() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[639/580] w-full max-w-[639px] lg:ml-auto"
    >
      <div className="absolute left-[4.5%] top-0 aspect-square w-[90.8%]">
        {rings.map((size) => (
          <span
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/25 bg-brand/[0.03]"
            style={{ width: `${size}%`, height: `${size}%` }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 flex size-[60%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gradient shadow-[0_0_80px_rgba(255,138,61,0.5)]">
          <Bitcoin className="size-1/2 text-white" strokeWidth={2.25} />
        </span>
      </div>

      <CurlArrow className="absolute left-[98%] top-[12%] hidden w-[16.9%] xl:block" />
      <CurlArrow className="absolute left-[5.5%] top-[84.7%] hidden w-[13.6%] -scale-x-100 rotate-180 xl:block" />
    </div>
  );
}

export function Story() {
  return (
    <section
      id="about"
      aria-labelledby="story-title"
      className="relative isolate overflow-hidden py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_70%_at_85%_0%,rgba(255,138,61,0.18),transparent_70%)]"
      />

      <Container className="grid items-center gap-12 lg:min-h-[580px] lg:grid-cols-[520px_1fr]">
        <div className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col items-start gap-2">
              <Sparkles />
              <SectionTag>SMM Panel Services Provider</SectionTag>
            </div>

            <h2
              id="story-title"
              className="font-heading text-2xl leading-[1.4] text-ink-strong sm:text-[28px]"
            >
              The Story Behind <Highlight>Inforisen</Highlight>
            </h2>

            <div className="mt-2 flex flex-col gap-2 text-sm leading-normal text-ink-body">
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>
          </div>

          <CtaButton href="/sign-up" icon="lock">
            Sign Up for Free
          </CtaButton>
        </div>

        <StoryArtwork />
      </Container>
    </section>
  );
}