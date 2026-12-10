import Image from "next/image";
import { cn } from "@/lib/utils";

const W = 730;
const H = 754;

const pct = (value: number, total: number) => `${(value / total) * 100}%`;
const box = (x: number, y: number, w: number) => ({
  left: pct(x, W),
  top: pct(y, H),
  width: pct(w, W),
});

type LayerProps = {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number; // intrinsic height, used for the aspect ratio only
  priority?: boolean;
  className?: string;
};

function Layer({ src, x, y, w, h, priority, className }: LayerProps) {
  return (
    <Image
      src={src}
      alt=""
      width={w}
      height={h}
      priority={priority}
      sizes="(min-width: 1024px) 730px, 100vw"
      className={cn("absolute h-auto", className)}
      style={box(x, y, w)}
    />
  );
}

const socials = [
  { name: "Facebook", src: "/images/hero/social-facebook.png" },
  { name: "Instagram", src: "/images/hero/social-instagram.png" },
  { name: "LinkedIn", src: "/images/hero/social-linkedin.png" },
  { name: "Spotify", src: "/images/hero/social-spotify.png" },
  { name: "Telegram", src: "/images/hero/social-telegram.png" },
  { name: "TikTok", src: "/images/hero/social-tiktok.png" },
] as const;

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-[730/754] w-full max-w-[730px]"
      aria-hidden
    >
      <Layer src="/images/hero/orb.png" x={164} y={197} w={517} h={517} priority />
      <Layer src="/images/hero/board.png" x={0} y={468} w={323} h={248} />
      <Layer src="/images/hero/character.png" x={182} y={0} w={510} h={601} priority />
      <Layer src="/images/hero/chart.png" x={292} y={211} w={503} h={503} />

      {/* Logo card */}
      <div
        className="glass absolute flex items-center justify-center rounded-2xl border border-white/15"
        style={{ ...box(272, 578, 321), height: pct(72, H) }}
      >
        <span className="font-logo text-lg font-extrabold text-ink-strong lg:text-2xl">
          Inforisen
        </span>
      </div>

      {/* Social bar */}
      <div
        className="glass absolute flex items-center justify-between rounded-3xl border border-white/15 px-[5.5%]"
        style={{ ...box(152, 626, 542), height: pct(128, H) }}
      >
        {socials.map((s) => (
          <Image
            key={s.name}
            src={s.src}
            alt=""
            width={80}
            height={80}
            className="h-auto w-[14.8%]"
          />
        ))}
      </div>
    </div>
  );
}