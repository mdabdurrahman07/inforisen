import { GrowthBanner } from "@/components/sections/growth-banner";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PaymentMethods } from "@/components/sections/payment-methods";
import { ServicesTabs } from "@/components/sections/services-tabs";
import { StatsCounter } from "@/components/sections/stats-counter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GrowthBanner />
      <StatsCounter />
      <ServicesTabs />
      <HowItWorks />
      <PaymentMethods />
    </>
  );
}