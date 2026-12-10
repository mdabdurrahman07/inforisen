import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { SectionTag } from "@/components/shared/section-tag";
import { SparkleStar } from "@/components/shared/sparkles";

// Positions converted from the Figma star layer into % of the section.
const stars = [
  { left: 58.5, top: 12.7, size: 14 },
  { left: 13.2, top: 89.4, size: 21 },
  { left: 32.4, top: 82.3, size: 56 },
  { left: 45.1, top: 54.2, size: 28 },
  { left: 19.6, top: 31.1, size: 16 },
  { left: 65.6, top: 75.2, size: 28 },
  { left: 81.0, top: 50.1, size: 14 },
  { left: 99.3, top: 33.2, size: 14 },
] as const;

export function GrowthBanner() {
  return (
    <section
      aria-labelledby="growth-title"
      className="relative isolate overflow-hidden bg-page py-16 lg:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {stars.map((star, i) => (
          <SparkleStar
            key={i}
            className="absolute text-brand/50"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
            }}
          />
        ))}
      </div>

      <Container className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-[585px] flex-col items-start gap-4">
          <SectionTag>Global Leader in SMM</SectionTag>
          <h2
            id="growth-title"
            className="flex flex-col gap-2 font-heading text-2xl sm:text-3xl lg:text-[32px]"
          >
            <span className="leading-normal text-brand">
              #1 Global Growth Platform™
            </span>
            <span className="leading-[1.4] text-ink-strong">
              Join us today, and let&apos;s take your social media expertise to
              the next level!
            </span>
          </h2>
        </div>

        <div className="flex max-w-[584px] flex-col items-start gap-6">
          <p className="text-base leading-normal text-ink-strong">
            We started as a wholesale SMM panel built for resellers. We grew
            into a platform trusted by creators, agencies, and brands across 20+
            countries, with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>
          <CtaButton href="/contact" icon="arrow">
            Get In Touch
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}