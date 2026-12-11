import { Container } from "@/components/layout/container";
import { BrandAccordion } from "@/components/shared/brand-accordion";
import { CtaButton } from "@/components/shared/cta-button";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { WaveLines } from "@/components/shared/wave-lines";
import { audiences } from "@/lib/data/audiences";

export function AudienceAccordion() {
  return (
    <section
      id="audience"
      aria-labelledby="audience-title"
      className="relative isolate overflow-hidden py-24 lg:py-[173px]"
    >
      <WaveLines />

      <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,520fr)_minmax(0,685fr)] xl:grid-cols-[520px_685px] xl:justify-between">
        <div className="flex flex-col items-start gap-8">
          <SectionHeading
            align="left"
            titleId="audience-title"
            tag="Who can benefit"
            className="max-w-[357px]"
            descriptionClassName="max-w-[357px]"
            title={
              <>
                <Highlight>Who Can Benefit</Highlight> from Our SMM Services?
              </>
            }
            description="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
          />
          <CtaButton href="/sign-up" icon="arrow">
            Don&apos;t Wait
          </CtaButton>
        </div>

        <BrandAccordion
          items={audiences.map((a) => ({
            id: a.id,
            title: a.title,
            content: a.content,
          }))}
        />
      </Container>
    </section>
  );
}