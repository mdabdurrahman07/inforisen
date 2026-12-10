import { GrowthBanner } from "@/components/sections/growth-banner";
import { Hero } from "@/components/sections/hero";
import { StatsCounter } from "@/components/sections/stats-counter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GrowthBanner />
      <StatsCounter />
    </>
  );
}