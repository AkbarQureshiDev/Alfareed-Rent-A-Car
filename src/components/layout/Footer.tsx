"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import {
  footerCompanyLinks,
  footerLocationLinks,
  footerServiceLinks,
  policyLinks,
} from "@/data";
import { brand } from "@/lib/brand";

type FooterLinkItem = { label: string; href: string };

function FooterColumn({ title, links }: { title: string; links: FooterLinkItem[] }) {
  const pathname = usePathname();

  return (
    <div>
      <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`group inline-flex items-center gap-1.5 text-sm transition-colors duration-200 ${
                  isActive ? "font-medium text-white" : "text-white/70 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className="-translate-x-1 text-[11px] text-white/70 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.84c0-2.37 1.4-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.9h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .55.04.81.1V9.01a6.28 6.28 0 0 0-.81-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.72a8.2 8.2 0 0 0 4.77 1.52V6.81a4.85 4.85 0 0 1-1.01-.12Z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.17 2.56 7.75 6.22 9.22-.08-.72-.16-1.84.03-2.63.17-.72 1.1-4.64 1.1-4.64s-.28-.56-.28-1.4c0-1.31.76-2.29 1.71-2.29.8 0 1.2.61 1.2 1.33 0 .81-.52 2.02-.79 3.14-.22.94.48 1.71 1.41 1.71 1.69 0 2.99-1.78 2.99-4.35 0-2.27-1.63-3.86-3.97-3.86-2.7 0-4.29 2.03-4.29 4.12 0 .82.31 1.69.71 2.17a.29.29 0 0 1 .07.27c-.07.3-.23.94-.26 1.07-.04.17-.14.21-.32.13-1.2-.56-1.95-2.3-1.95-3.71 0-3.01 2.19-5.78 6.31-5.78 3.31 0 5.89 2.36 5.89 5.52 0 3.29-2.08 5.95-4.96 5.95-.97 0-1.88-.5-2.19-1.1l-.6 2.27c-.22.84-.8 1.89-1.19 2.53A10 10 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
    </svg>
  );
}

const socialLinks = [
  { label: "Instagram", href: brand.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: brand.social.facebook, Icon: FacebookIcon },
  { label: "TikTok", href: brand.social.tiktok, Icon: TikTokIcon },
  { label: "X", href: brand.social.twitter, Icon: TwitterIcon },
  { label: "Pinterest", href: brand.social.pinterest, Icon: PinterestIcon },
].filter((item) => Boolean(item.href));

export function Footer() {
  return (
    <footer className="font-[family-name:var(--font-poppins)] border-t border-white/10 bg-[#0A0A0A] text-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-5">
            <Logo className="h-8 w-auto max-w-[140px]" />

            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              Chauffeur-driven car rental across Islamabad, Rawalpindi, and Pakistan for executive
              trips, airport transfers, weddings, and northern tours.
            </p>

            {/* Visible NAP block for local trust & Google Business consistency */}
            <address className="not-italic space-y-1.5 text-xs leading-relaxed text-white/70">
              <p className="font-semibold text-white">{brand.name}</p>
              <p>{brand.location.label}</p>
              <p>{brand.location.address}, Pakistan</p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5">
                <a
                  href={`tel:${brand.phoneE164}`}
                  className="font-medium text-white transition hover:text-[#FFE500]"
                >
                  {brand.phone}
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={`mailto:${brand.email}`}
                  className="transition hover:text-white"
                >
                  {brand.email}
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={brand.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 transition hover:text-[#FFE500]"
                >
                  Google Maps
                </a>
              </p>
            </address>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title="Explore" links={footerServiceLinks} />
            <FooterColumn title="Company" links={footerCompanyLinks} />
            <FooterColumn title="Locations" links={footerLocationLinks} />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-white/10 pt-7 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-left">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} AL FAREED. All rights reserved.
          </p>

          <div className="flex flex-nowrap items-center justify-center gap-x-3 sm:gap-x-5">
            {policyLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[11px] text-white/50 transition-colors hover:text-white sm:text-xs"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <p className="text-xs text-white/50">
            Designed &amp; developed by{" "}
            <span className="font-semibold text-white">OptizerX</span>
          </p>
        </div>
      </div>
    </footer>
  );
}