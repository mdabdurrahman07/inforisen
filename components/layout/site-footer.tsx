import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/shared/logo";
import { siteConfig } from "@/lib/constants/site";
import {
  contactInfo,
  footerColumns,
  footerLegalLinks,
} from "@/lib/constants/footer";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-page">
      {/* Orange flare */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,138,61,0.35),transparent_70%)]"
      />

      <Container className="pt-16 lg:pt-[120px]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Logo />
            <p className="max-w-sm text-sm leading-relaxed text-ink-body">
              {siteConfig.footerBlurb}
            </p>

            <address className="flex flex-col gap-3 text-sm not-italic text-ink-body">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                {contactInfo.address}
              </p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 transition-colors hover:text-brand"
              >
                <Mail className="size-4 shrink-0 text-brand" aria-hidden />
                {contactInfo.email}
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="mb-5 font-heading text-base font-semibold text-ink-strong">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-body transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-ink-body sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {footerLegalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Big faded wordmark */}
      <div
        aria-hidden
        className="select-none bg-linear-to-b from-white/25 to-transparent bg-clip-text text-center font-logo text-[clamp(4rem,19vw,19rem)] font-extrabold leading-[0.8] text-transparent"
      >
        {siteConfig.name}
      </div>
    </footer>
  );
}