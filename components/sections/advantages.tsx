import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { FeatureCard } from "@/components/shared/feature-card";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { advantages } from "@/lib/data/features";

export function Advantages() {
  return (
    <section
      id="advantages"
      aria-labelledby="advantages-title"
      className="relative isolate overflow-hidden py-12 lg:py-[34px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-[28%] mx-auto h-[40%] w-[80%] rounded-full bg-brand/30 blur-[160px]" />
        <div className="absolute -left-40 top-1/3 size-[500px] rounded-full bg-brand/15 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 size-[500px] rounded-full bg-brand/15 blur-[140px]" />
      </div>

      <Container className="flex flex-col items-center gap-[60px]">
        <SectionHeading
          titleId="advantages-title"
          tag="The Key Power"
          title={
            <>
              Advantages of Using{" "}
              <Highlight>Our Top SMM Panels Services</Highlight>
            </>
          }
          description="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        />

        <ul className="grid w-full gap-[30px] md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[31px]">
          {advantages.map((item) => (
            <li key={item.title}>
              <FeatureCard {...item} variant="glow" />
            </li>
          ))}
        </ul>

        <CtaButton href="/sign-up" icon="arrow">
          Buy Now
        </CtaButton>
      </Container>
    </section>
  );
}