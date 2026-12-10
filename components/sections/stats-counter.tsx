import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { stats, type Stat } from "@/lib/data/stats";
import { cn } from "@/lib/utils";

// Figma shows Indian digit grouping (13,90,199)
const formatter = new Intl.NumberFormat("en-IN");

function StatCard({ stat }: { stat: Stat }) {
  const Icon = stat.icon;

  return (
    <div className="relative isolate flex w-[327px] max-w-full flex-col items-center gap-[22px] overflow-hidden rounded-2xl border border-brand-border/60 bg-[linear-gradient(135deg,#2a2527_0%,#1a1617_100%)] py-7">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-20 -z-10 size-40 rounded-full bg-brand/50 blur-3xl",
          stat.glow === "left" ? "-left-16" : "-right-16",
        )}
      />
      <Icon className="size-[50px] stroke-[1.25] text-brand" aria-hidden />
      <div className="flex flex-col items-center gap-1">
        <dt className="text-sm text-ink-strong">{stat.label}</dt>
        <dd className="text-[28px] font-semibold leading-9 text-brand">
          {formatter.format(stat.value)}
        </dd>
      </div>
    </div>
  );
}

export function StatsCounter() {
  return (
    <section
      aria-label="Platform statistics"
      className="relative isolate overflow-hidden bg-page pb-5 pt-24 lg:pt-[133px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-1/4 h-1/2 w-1/4 rounded-full bg-[#8a4a1c]/60 blur-[120px]" />
        <div className="absolute -right-24 top-1/4 h-1/2 w-1/4 rounded-full bg-[#8a4a1c]/60 blur-[120px]" />
      </div>

      <Container className="flex flex-col items-center gap-[60px]">
        <dl className="flex flex-wrap justify-center gap-[31px]">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </dl>

        <CtaButton href="/services" icon="arrow">
          Starting Prices
        </CtaButton>
      </Container>
    </section>
  );
}