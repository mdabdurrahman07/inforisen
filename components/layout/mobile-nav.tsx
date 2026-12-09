"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CtaButton } from "@/components/shared/cta-button";
import { mainNav } from "@/lib/constants/navigation";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-ink-strong lg:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[280px] bg-background">
        <SheetHeader>
          <SheetTitle className="font-logo text-2xl font-extrabold">
            Inforisen
          </SheetTitle>
          <SheetDescription className="sr-only">
            Main navigation
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {mainNav.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-3 py-3 text-base text-ink-strong transition-colors hover:bg-white/5 hover:text-brand"
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto p-4">
          <CtaButton href="/sign-up" icon="lock" className="w-full">
            Sign Up
          </CtaButton>
        </div>
      </SheetContent>
    </Sheet>
  );
}
