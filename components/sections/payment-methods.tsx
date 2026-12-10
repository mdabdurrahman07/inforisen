import Image from "next/image";

import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { Highlight, SectionHeading } from "@/components/shared/section-heading";
import {
  paymentDots,
  paymentLogos,
  paymentRings,
  type PaymentLogo,
} from "@/lib/data/payments";

const W = 1400;
const H = 524;
const pctX = (v: number) => `${(v / W) * 100}%`;
const pctY = (v: number) => `${(v / H) * 100}%`;

function LogoBadge({ logo }: { logo: PaymentLogo }) {
  return (
    <div className="flex size-full items-center justify-center rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.2)]">
      <Image
        src={logo.src}
        alt={logo.name}
        width={logo.logoW}
        height={logo.logoH}
        className="h-auto object-contain"
        style={{ width: `${(logo.logoW / 80) * 100}%` }}
      />
    </div>
  );
}

export function PaymentMethods() {
  return (
    <section
      id="payment-methods"
      aria-labelledby="payments-title"
      className="mt-24 overflow-x-clip lg:mt-[150px]"
    >
      <Container className="flex flex-col items-center">
        <div className="relative z-10 flex flex-col items-center gap-8">
          <SectionHeading
            titleId="payments-title"
            tag="Payment Methods"
            descriptionClassName="max-w-[673px]"
            title={
              <>
                <Highlight>10+ Payment Methods Available</Highlight>
                <br />
                For International User and Local Users
              </>
            }
            description="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
          />
          <CtaButton href="/sign-up">Create An Account</CtaButton>
        </div>

        {/* Mobile: simple logo row */}
        <ul className="mt-10 flex flex-wrap justify-center gap-4 md:hidden">
          {paymentLogos.map((logo) => (
            <li key={logo.name} className="size-16">
              <LogoBadge logo={logo} />
            </li>
          ))}
        </ul>

        {/* md+: orbit */}
        <div className="relative mx-auto hidden aspect-[1400/524] w-full max-w-[1400px] md:block">
          <svg
            aria-hidden
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 size-full overflow-visible"
          >
            <defs>
              <linearGradient id="payment-ring-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff8a3d" stopOpacity="0.02" />
                <stop offset="1" stopColor="#ff8a3d" stopOpacity="0.14" />
              </linearGradient>
              <linearGradient id="payment-ring-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff8a3d" stopOpacity="0.5" />
                <stop offset="1" stopColor="#8f542e" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {paymentRings.map((ring) => (
              <ellipse
                key={ring.rx}
                cx={700}
                cy={ring.cy}
                rx={ring.rx}
                ry={ring.ry}
                fill="url(#payment-ring-fill)"
                stroke="url(#payment-ring-stroke)"
                strokeWidth={1}
              />
            ))}
          </svg>

          {paymentDots.map((dot) => (
            <span
              key={`${dot.x}-${dot.y}`}
              aria-hidden
              className="absolute aspect-square rounded-full bg-white/25 p-[25%]"
              style={{ left: pctX(dot.x), top: pctY(dot.y), width: pctX(dot.size) }}
            >
              <span className="block size-full rounded-full bg-white" />
            </span>
          ))}

          {paymentLogos.map((logo) => (
            <div
              key={logo.name}
              className="absolute aspect-square"
              style={{ left: pctX(logo.x), top: pctY(logo.y), width: pctX(80) }}
            >
              <LogoBadge logo={logo} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}