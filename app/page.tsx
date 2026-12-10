import { Advantages } from "@/components/sections/advantages";
import { GrowthBanner } from "@/components/sections/growth-banner";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { KeyFeatures } from "@/components/sections/key-features";
import { PaymentMethods } from "@/components/sections/payment-methods";
import { ServicesTabs } from "@/components/sections/services-tabs";
import { StatsCounter } from "@/components/sections/stats-counter";
import { Story } from "@/components/sections/story";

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
    </>
  );
}