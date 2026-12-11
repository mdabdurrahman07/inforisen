import Image from "next/image";

import { Container } from "@/components/layout/container";
import { CtaButton } from "@/components/shared/cta-button";
import { LightRays } from "@/components/shared/light-rays";
import { Highlight } from "@/components/shared/section-heading";
import { SectionTag } from "@/components/shared/section-tag";
import { Sparkles } from "@/components/shared/sparkles";

const W = 557;
const H = 586;
const x = (v: number) => `${(v / W) * 100}%`;
const y = (v: number) => `${(v / H) * 100}%`;

function Piece({
  src,
  left,
  top,
  w,
  h,
}: {
  src: string;
  left: number;
  top: number;
  w: number;
  h: number;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={w}
      height={h}
      className="absolute h-auto"
      style={{ left: x(left), top: y(top), width: x(w) }}
    />
  );
}

function AffiliateArtwork() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[557/586] w-full max-w-[557px] lg:ml-auto"
    >
      {/* Orange tile behind the character */}
      <div
        className="absolute rounded-3xl bg-linear-to-br from-[#ff9a52] to-[#e0560b]"
        style={{ left: x(66), top: y(81), width: x(419), height: y(419) }}
      />
      <Piece src="/images/affiliate/character.png" left={109} top={0} w={333} h={500} />
      <Piece src="/images/affiliate/panel.png" left={-16} top={304} w={264} h={264} />
      <Piece src="/images/affiliate/network.png" left={334} top={0} w={223} h={223} />
    </div>
  );
}

export function Affiliate() {
  return (
    <section
      id="affiliate"
      aria-labelledby="affiliate-title"
      className="relative isolate overflow-hidden py-16 lg:py-[44px]"
    >
      <LightRays />

      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,534fr)_minmax(0,557fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col items-start gap-2">
              <Sparkles />
              <SectionTag>Affiliate &amp; Child Panel</SectionTag>
            </div>

            <h2
              id="affiliate-title"
              className="font-heading text-2xl leading-[1.4] text-ink-strong sm:text-[28px]"
            >
              Want to Earn Money with{" "}
              <Highlight>Affiliate &amp; Child Panel</Highlight> in Bangladesh?
            </h2>

            <div className="mt-2 flex max-w-[520px] flex-col gap-2 text-sm leading-normal text-ink-body">
              <p>
                If you&apos;re interested in partnering with us and starting to
                earn through our Affiliate or Child Panel program, this is the
                perfect opportunity for you. We provide high profit margins, a
                private child panel setup, and a super easy earning system —
                even if you have no technical skills.
              </p>
              <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
            </div>
          </div>

          <CtaButton href="/sign-up" icon="lock">
            Sign Up for Free
          </CtaButton>
        </div>

        <AffiliateArtwork />
      </Container>
    </section>
  );
}