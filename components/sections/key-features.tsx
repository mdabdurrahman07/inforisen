import { Container } from "@/components/layout/container";
import { KeyFeaturesCarousel } from "@/components/sections/key-features-carousel";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { keyFeatures } from "@/lib/data/features";

export function KeyFeatures() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative isolate mt-24 overflow-hidden pb-24 pt-20 lg:mt-[150px] lg:pb-[169px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[300px] top-[314px] size-[600px] rounded-full bg-brand/25 blur-[140px]" />
        <div className="absolute -right-[300px] top-0 size-[600px] rounded-full bg-brand/25 blur-[140px]" />
      </div>

      <Container className="flex flex-col items-center gap-[60px]">
        <SectionHeading
          titleId="features-title"
          tag="Key Features"
          descriptionClassName="max-w-[575px]"
          title={
            <>
              Key Features of <Highlight>Our SMM Panel</Highlight>
            </>
          }
          description="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
        />
        <KeyFeaturesCarousel items={keyFeatures} />
      </Container>
    </section>
  );
}