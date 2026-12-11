import { Advantages } from "@/components/sections/advantages";
import { Affiliate } from "@/components/sections/affiliate";
import { AudienceAccordion } from "@/components/sections/audience-accordion";
import { GrowthBanner } from "@/components/sections/growth-banner";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { KeyFeatures } from "@/components/sections/key-features";
import { PaymentMethods } from "@/components/sections/payment-methods";
import { ServicesTabs } from "@/components/sections/services-tabs";
import { StatsCounter } from "@/components/sections/stats-counter";
import { Story } from "@/components/sections/story";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBadges } from "@/components/sections/trust-badges";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GrowthBanner />
      <StatsCounter />
      <ServicesTabs />
      <HowItWorks />
      <PaymentMethods />
      <KeyFeatures />
      <Story />
      <Advantages />
      <AudienceAccordion />
      <Affiliate />
      <TrustBadges />
      <Testimonials />
    </>
  );
}
