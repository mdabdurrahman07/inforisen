import Image from "next/image";

import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DEFAULT_PANEL_ART,
  FIRST_ROW_COUNT,
  getPlatformDescription,
  servicePlatforms,
  type ServicePlatform,
} from "@/lib/data/services";
import { cn } from "@/lib/utils";

const firstRow = servicePlatforms.slice(0, FIRST_ROW_COUNT);
const secondRow = servicePlatforms.slice(FIRST_ROW_COUNT);

// Mobile: 2 per line, tablet: 3 per line, desktop: 6 / 7 per row like Figma.
const mobileWidth =
  "w-[calc(50%-8px)] sm:w-[calc((100%-32px)/3)]";

function PlatformTrigger({
  platform,
  className,
}: {
  platform: ServicePlatform;
  className?: string;
}) {
  return (
    <TabsTrigger
      value={platform.id}
      className={cn(mobileWidth, className)}
    >
      <Image
        src={platform.icon}
        alt=""
        width={24}
        height={24}
        className="size-6"
      />
      {platform.name}
    </TabsTrigger>
  );
}

export function ServicesTabs() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative mt-24 bg-[#0b0a0a] py-20 lg:mt-[150px]"
    >
      {/* Thin gradient rules at the top and bottom edges */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px max-w-[1400px] bg-linear-to-r from-transparent via-brand/60 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 mx-auto h-px max-w-[1400px] bg-linear-to-r from-transparent via-brand/60 to-transparent"
      />

      <Container className="flex flex-col items-center gap-[60px]">
        <SectionHeading
          titleId="services-title"
          tag="SMM Panel Services"
          title={
            <>
              Our Affordable <Highlight>SMM Panel Services</Highlight> for Your
              Brand Success
            </>
          }
          description="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
        />

        <Tabs defaultValue="facebook" className="w-full gap-12">
          <TabsList aria-label="Platforms">
            <div className="flex flex-wrap justify-center gap-4">
              {firstRow.map((p) => (
                <PlatformTrigger
                  key={p.id}
                  platform={p}
                  className="lg:w-[calc((100%-80px)/6)]"
                />
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {secondRow.map((p) => (
                <PlatformTrigger
                  key={p.id}
                  platform={p}
                  className="lg:w-[calc((100%-96px)/7)]"
                />
              ))}
            </div>
          </TabsList>

          {servicePlatforms.map((p) => (
            <TabsContent key={p.id} value={p.id}>
              <div className="grid items-center gap-10 overflow-hidden rounded-card border border-brand-border/60 bg-[linear-gradient(135deg,#1c1819_0%,#0e0c0d_100%)] p-6 sm:p-10 lg:min-h-[499px] lg:grid-cols-[580fr_600fr] lg:gap-20">
                <Image
                  src={p.art ?? DEFAULT_PANEL_ART}
                  alt=""
                  width={580}
                  height={488}
                  className="mx-auto h-auto w-full max-w-145"
                />

                <div className="flex flex-col items-start gap-8">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl font-medium leading-normal text-brand">
                      Best SMM Panel for {p.name}
                    </h3>
                    <p className="text-base leading-normal text-ink-strong">
                      {getPlatformDescription(p)}
                    </p>
                  </div>
                  <CtaButton href={`/services/${p.id}`} icon="arrow">
                    Our {p.name} Service
                  </CtaButton>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <CtaButton href="/services" icon="arrow">
          View More Services &amp; Prices
        </CtaButton>
      </Container>
    </section>
  );
}