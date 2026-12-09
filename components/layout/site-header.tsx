import Link from "next/link";
import { Lock } from "lucide-react";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Logo } from "@/components/shared/logo";
import { mainNav } from "@/lib/constants/navigation";

// Fixed over the hero (as in Figma), so the hero needs top padding of its own.
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/4 backdrop-blur-md">
      <Container className="flex h-[88px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-strong transition-colors hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="/sign-up"
            className="hidden items-center gap-1.5 text-sm font-semibold text-ink-strong transition-colors hover:text-brand sm:inline-flex"
          >
            <Lock className="size-4" aria-hidden />
            Sign Up
          </Link>
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}