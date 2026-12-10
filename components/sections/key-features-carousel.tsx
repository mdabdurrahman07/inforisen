"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { FeatureCard } from "@/components/shared/feature-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { FeatureItem } from "@/lib/data/features";

export function KeyFeaturesCarousel({ items }: { items: FeatureItem[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(false);

  React.useEffect(() => {
    if (!api) return;

    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };

    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <div className="flex w-full flex-col items-center gap-[60px]">
      <Carousel opts={{ align: "start" }} setApi={setApi} className="w-full">
        <CarouselContent className="-ml-[31px]">
          {items.map((item) => (
            <CarouselItem
              key={item.title}
              className="basis-full pl-[31px] md:basis-1/2 lg:basis-1/3"
            >
              <FeatureCard {...item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="flex items-center gap-6">
        <button
          type="button"
          aria-label="Previous features"
          onClick={() => api?.scrollPrev()}
          disabled={!canPrev}
          className="text-brand transition-opacity disabled:opacity-40"
        >
          <ChevronLeft className="size-3.5" />
        </button>
        <span aria-hidden className="h-1 w-[30px] rounded-full bg-brand" />
        <button
          type="button"
          aria-label="Next features"
          onClick={() => api?.scrollNext()}
          disabled={!canNext}
          className="text-brand transition-opacity disabled:opacity-40"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}