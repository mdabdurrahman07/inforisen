"use client";

import * as React from "react";

import { Container } from "@/components/layout/container";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { Testimonial } from "@/lib/data/testimonials";

const TICKS = [1, 2, 3, 4, 5].map((i) => i * 17.14);

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [inView, setInView] = React.useState<number[]>([]);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const updateView = () => setInView(api.slidesInView());
    const updateProgress = () => setProgress(api.scrollProgress());

    updateView();
    updateProgress();
    api.on("slidesInView", updateView);
    api.on("reInit", updateView);
    api.on("reInit", updateProgress);
    api.on("scroll", updateProgress);

    return () => {
      api.off("slidesInView", updateView);
      api.off("reInit", updateView);
      api.off("reInit", updateProgress);
      api.off("scroll", updateProgress);
    };
  }, [api]);

  // Doubled so Embla has enough slides to loop. The second copy is hidden from assistive tech.
  const slides = [...items, ...items];
  const fill = `${Math.max(progress, 0.02) * 100}%`;

  return (
    <>
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true, inViewThreshold: 1 }}
        className="mt-[60px] w-full"
      >
        <CarouselContent className="-ml-4 lg:-ml-[135px]">
          {slides.map((item, index) => (
            <CarouselItem
              key={`${item.name}-${index}`}
              aria-hidden={index >= items.length ? true : undefined}
              className="basis-[88%] pl-4 sm:basis-[60%] lg:basis-[540px] lg:pl-[30px]"
            >
              <TestimonialCard
                testimonial={item}
                dimmed={!inView.includes(index)}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Progress bar */}
      <Container>
        <div aria-hidden className="relative mt-[60px] h-5 w-full">
          <div className="absolute inset-x-0 top-[5px] h-2.5 rounded-full bg-white/10" />
          <div
            className="absolute left-0 top-1.5 h-2 rounded-full bg-linear-to-r from-[#388379] via-cream to-brand"
            style={{ width: fill }}
          />
          {TICKS.map((left) => (
            <span
              key={left}
              className="absolute top-0.5 h-[18px] w-px bg-white/20"
              style={{ left: `${left}%` }}
            />
          ))}
          <span
            className="absolute top-0 size-5 -translate-x-1/2 rounded-full border-2 border-brand bg-black"
            style={{ left: fill }}
          />
        </div>
      </Container>
    </>
  );
}