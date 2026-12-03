"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MoreDropdown } from "./more-dropdown";

const NAV_LINKS = [
  { label: "What We Do", href: "/about" },
  { label: "Industries", href: "/home" },
  { label: "Our Projects", href: "/project-showcase" },
  { label: "Partner With Us", href: "/business-partners" },
  { label: "Insights", href: "/blog" },
] as const;

const MORE_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonial" },
  { label: "Job board", href: "/job-board" },
  { label: "Chat with us", href: "/contact" },
  { label: "Faqs", href: "/faqs" },
] as const;

const JOIN_HREF = "/internship";

const BAR_BACKGROUND =
  "linear-gradient(90deg, #08191C 0%, #0A1B1E 24%, #0C1E22 42%, #0E2C34 60%, #10404B 78%, #114D5A 100%)";

function isCurrent(pathname: string, href: string) {
  if (href === "/home") return pathname === "/home";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const moreActive = MORE_LINKS.some((link) => isCurrent(pathname, link.href));

  return (
    <header className="sticky top-0 z-120">
      <nav
        className={cn("border-b border-white/15", scrolled && "backdrop-blur-md")}
        style={{ background: scrolled ? BAR_BACKGROUND : "transparent" }}
      >
        <div className="mx-auto flex h-[100px] w-full max-w-400 items-center justify-between gap-3 lg:gap-10 px-4 xl:px-16">
          <Link href="/new-home" className="shrink-0" aria-label="Amdari home">
            <Image
              src="/logo-white.svg"
              alt="Amdari"
              width={157}
              height={29}
              priority
              className="h-6 w-auto"
            />
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-between lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm lg:text-base text-white transition-opacity hover:opacity-80"
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}

            <MoreDropdown
              isActive={moreActive}
              className="[&_button]:text-white! [&_button:hover]:text-white/90! [&_button]:after:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={JOIN_HREF}
              className="hidden h-12 items-center rounded-full bg-white px-4 text-sm font-medium text-[#156374] transition-colors hover:bg-white/90 xl:px-5 lg:inline-flex"
            >
              Join the consulting team
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center text-white lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="fixed inset-0 top-[100px] z-120 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="relative max-h-[calc(100dvh-100px)] overflow-y-auto px-5 py-4 text-white"
            style={{ background: "linear-gradient(180deg, #0A1B1E 0%, #114D5A 100%)" }}
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="border-b border-white/10 py-3 text-sm"
                  aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <p className="pt-4 pb-1 text-xs tracking-wide text-white/60 uppercase">More</p>
              {MORE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2.5 text-sm"
                  aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={JOIN_HREF}
                className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-[#0F4652]"
              >
                Join the consulting team
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
