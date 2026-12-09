"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { ArrowRightThin } from "@/components/_core/landing-pages/home/svg";
import { ConfirmLogout } from "@/components/_core/landing-pages/shared/new-navbar/confirm-logout";
import {
  getAvatarUrlFromUser,
  useGetUserInfo,
} from "@/features/auth/use-get-user-info";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { AccountActions } from "./account-actions";
import { MoreDropdown } from "./more-dropdown";

const NAV_LINKS = [
  { label: "What We Do", href: "#what-we-do" },
  { label: "Industries", href: "#industries" },
  { label: "Our Projects", href: "/project-showcase" },
  { label: "Partner With Us", href: "/business-partners" },
  { label: "Insights", href: "#insights" },
] as const;

const MORE_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonial" },
  { label: "Job board", href: "/job-board" },
  { label: "Chat with us", href: "/contact" },
  { label: "Faqs", href: "/faqs" },
] as const;

const JOIN_HREF = "/auth/sign-in";
const CONSULT_HREF = "/contact";

const MOBILE_LINKS = [
  ...NAV_LINKS,
  { label: "About Us", href: "/about" },
] as const;

const BAR_BACKGROUND =
  "linear-gradient(90deg, #08191C 0%, #0A1B1E 24%, #0C1E22 42%, #0E2C34 60%, #10404B 78%, #114D5A 100%)";

function isCurrent(pathname: string, href: string) {
  if (href.startsWith("#")) return false;
  if (href === "/home") return pathname === "/home";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function scrollToSection(href: string) {
  const id = href.slice(1);
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", href);
}

const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { data: userInfo } = useGetUserInfo();
  const avatarUrl = getAvatarUrlFromUser(userInfo ?? user);
  const isLoggedIn = user != null;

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
              src="/images/svgs/home-dec-2026/logo-white.svg"
              alt="Amdari"
              width={173}
              height={70}
              priority
              className="h-16 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm lg:text-base text-white transition-opacity hover:opacity-80"
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                onClick={
                  link.href.startsWith("#")
                    ? (event) => {
                        event.preventDefault();
                        scrollToSection(link.href);
                      }
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}

            <MoreDropdown
              isActive={moreActive}
              className="[&_button]:text-sm [&_button]:lg:text-base [&_button]:text-white! [&_button:hover]:text-white/90! [&_button]:after:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <AccountActions
                avatarUrl={avatarUrl}
                onLogout={() => setConfirmLogoutOpen(true)}
              />
            ) : (
              <Link
                href={JOIN_HREF}
                className="hidden h-12 items-center rounded-full bg-white px-4 text-sm font-medium text-[#156374] transition-colors hover:bg-white/90 xl:px-5 lg:inline-flex"
              >
                Join the consulting team
              </Link>
            )}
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

      <div
        className={cn(
          "fixed inset-0 z-[140] lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          aria-label="Close menu"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => setMobileOpen(false)}
        />
        <div
          role="dialog"
          aria-modal={mobileOpen}
          aria-label="Mobile menu"
          inert={!mobileOpen}
          className={cn(
            "absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-[#0F4A56] px-5 pt-6 pb-8 text-white shadow-2xl transition-transform duration-300 ease-out min-[601px]:w-[22.5rem]",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/new-home"
              aria-label="Amdari home"
              onClick={() => setMobileOpen(false)}
            >
              <Image
                src="/images/svgs/home-dec-2026/logo-white.svg"
                alt="Amdari"
                width={173}
                height={70}
                className="h-14 w-auto"
              />
            </Link>
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/60"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X className="size-4" />
            </button>
          </div>

          <nav className="mt-8">
            {MOBILE_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center justify-between border-b border-white/15 py-4 text-lg"
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                onClick={
                  link.href.startsWith("#")
                    ? (event) => {
                        event.preventDefault();
                        document.body.style.overflow = "";
                        setMobileOpen(false);
                        scrollToSection(link.href);
                      }
                    : () => setMobileOpen(false)
                }
              >
                {link.label}
                <ArrowRightThin className="h-auto w-4 shrink-0 text-[#FFE082]" />
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            <p className="text-[11px] tracking-[0.18em] text-white/70 uppercase">
              UK · US · Canada
            </p>
            <Link
              href={CONSULT_HREF}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFE082] px-5 py-3 text-sm font-medium text-[#12343C]"
            >
              Speak to a Consultant
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <ConfirmLogout
        open={confirmLogoutOpen}
        onOpenChange={setConfirmLogoutOpen}
        onConfirm={logout}
      />
    </header>
  );
};

export default Navbar;
