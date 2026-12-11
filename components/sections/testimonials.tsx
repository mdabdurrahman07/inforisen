import { Container } from "@/components/layout/container";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="mt-24 overflow-x-clip py-2.5 lg:mt-[150px]"
    >
      <Container>
        <SectionHeading
          titleId="testimonials-title"
          tag="Testimonial"
          descriptionClassName="max-w-[636px]"
          title={
            <>
              Client feedback on our
              <br />
              <Highlight>Cheap SMM Panel Services</Highlight>
            </>
          }
          description="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />
      </Container>

      <TestimonialsCarousel items={testimonials} />
    </section>
  );
}