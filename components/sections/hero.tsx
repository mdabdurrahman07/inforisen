import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { SectionTag } from "@/components/shared/section-tag";
import { HeroVisual } from "./hero-visuals";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-16 pt-32 lg:flex lg:min-h-[960px] lg:items-center lg:pb-[110px] lg:pt-24"
    >
      {/* Background: warm glow behind the visual + faint vertical stripes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_68%_55%,rgba(255,138,61,0.30),transparent_70%)]" />
        <div className="absolute inset-0 [background-image:repeating-linear-gradient(90deg,rgba(255,138,61,0.06)_0_84px,transparent_84px_165px)] [background-position:258px_0] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,654fr)_minmax(0,730fr)] lg:gap-4">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start gap-2">
              <SectionTag>World&apos;s #1 SMM PANEL</SectionTag>
              <h1
                id="hero-title"
                className="font-display text-4xl leading-[1.2] text-ink-strong sm:text-5xl"
              >
                World&apos;s Best and Cheapest SMM Panel Services Provider
              </h1>
            </div>

            <div className="flex max-w-[577px] flex-col gap-2 text-base leading-relaxed text-ink-body">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p className="font-semibold text-ink-strong">
                <span className="text-brand">Special Offer:</span> Deposit $100
                and get a 5% Bonus instantly.
              </p>
            </div>
          </div>

          {/* TODO(figma): confirm button labels and links */}
          <div className="flex flex-wrap gap-3">
            <CtaButton href="/sign-up" icon="arrow">
              Get Started
            </CtaButton>
            <CtaButton href="/services" variant="light">
              Explore Services
            </CtaButton>
          </div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}