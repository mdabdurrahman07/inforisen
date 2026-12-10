"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CtaButton } from "@/components/shared/cta-button";
import { mainNav } from "@/lib/constants/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="text-ink-strong lg:hidden"
            aria-label="Open menu"
          >
            <Menu />
          </Button>
        }
      />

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
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-base text-ink-strong transition-colors hover:bg-white/5 hover:text-brand"
            >
              {item.label}
            </Link>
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
