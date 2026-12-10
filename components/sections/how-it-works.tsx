import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { SurfaceCard } from "@/components/shared/surface-card";
import { steps, type Step } from "@/lib/data/how-it-works";
import { cn } from "@/lib/utils";

function StepCard({ step }: { step: Step }) {
  const { cta } = step;

  return (
    <li className="relative">
      {/* Roman numeral tab that overlaps the card's left edge */}
      <span
        aria-hidden
        className="absolute -left-3 top-10 z-10 flex size-8 items-center justify-center rounded-md bg-brand-gradient font-serif text-sm font-bold text-ink-strong shadow-[0_0_12px_rgba(255,138,61,0.5)] lg:-left-4"
      >
        {step.numeral}
      </span>

      <SurfaceCard
        padding="none"
        className="min-h-[234px] bg-[linear-gradient(135deg,#2a2527_0%,#1a1617_100%)] px-6 py-8 sm:px-10"
      >
        <div
          aria-hidden
          className="pattern-diamonds pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_75%)]"
        />
        <div className="relative flex flex-col items-start gap-6">
          <div className="flex max-w-[574px] flex-col gap-3">
            <h3 className="text-2xl font-medium leading-normal text-ink-strong">
              {step.title}
            </h3>
            <p className="text-sm leading-normal text-ink-body">
              {step.description}
            </p>
          </div>
          <CtaButton
            href={cta.href}
            variant={cta.variant}
            icon={cta.icon}
            className={cn(cta.variant === "outline" && "px-7")}
          >
            {cta.label}
          </CtaButton>
        </div>
      </SurfaceCard>
    </li>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative isolate mt-24 overflow-hidden lg:mt-[150px]"
    >
      {/* World map backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[212px] -z-10 mx-auto h-[1232px] max-w-[1400px] bg-[url('/images/how-it-works/world-map.png')] bg-contain bg-top bg-no-repeat"
      />

      <Container className="flex flex-col items-center gap-[60px]">
        <SectionHeading
          titleId="how-title"
          tag="How does SMM Panel Work?"
          className="max-w-[675px]"
          titleClassName="capitalize"
          title={
            <>
              Want to start placing orders on our panel?
              <br />
              <Highlight>Follow these easy steps.</Highlight>
            </>
          }
        />

        <ol className="grid w-full gap-6 lg:grid-cols-2 lg:gap-x-[76px] lg:gap-y-[60px] lg:pl-4">
          {steps.map((step) => (
            <StepCard key={step.numeral} step={step} />
          ))}
        </ol>

        <CtaButton href="/sign-up" icon="arrow">
          Get Started
        </CtaButton>
      </Container>
    </section>
  );
}