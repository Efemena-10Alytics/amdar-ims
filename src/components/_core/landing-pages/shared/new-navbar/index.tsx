"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, LogOut } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MobileDrawer from "./mobile-drawer";
import { ConfirmLogout } from "./confirm-logout";
import { useAuthStore } from "@/store/auth-store";
import {
  useGetUserInfo,
  getAvatarUrlFromUser,
} from "@/features/auth/use-get-user-info";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { UserAvatar } from "../../internship-program/svg";
import { MoreDropdown } from "./more-dropdown";
import { AnniversaryBanner } from "@/components/_core/two-years-aniversary-offer/banner";
import {
  getSpecialOfferModalOpen,
  getSpecialOfferModalOpenServerSnapshot,
  subscribeSpecialOfferVisibility,
} from "@/components/_core/two-years-aniversary-offer/special-offer-visibility";

const linkClass = (isActive: boolean, useWhiteText: boolean) =>
  cn(
    "text-sm transition-colors relative pb-0.5",
    "after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-current after:transition-[width] after:duration-300 after:ease-out",
    isActive ? "after:w-full" : "after:w-0 hover:after:w-full",
    useWhiteText
      ? "text-white hover:text-white/90"
      : "text-primary hover:text-[#0f4d5a]",
  );

/** Keep More Program text color in sync with other top-level nav links. */
function MoreProgramOnTealNav({
  useWhiteText,
  isActive,
}: {
  useWhiteText: boolean;
  isActive: boolean;
}) {
  return (
    <MoreDropdown
      showWhiteNav={!useWhiteText}
      isActive={isActive}
      className={
        useWhiteText
          ? "[&_button]:text-white! [&_button:hover]:text-white/90!"
          : "[&_button]:text-primary! [&_button:hover]:text-[#0f4d5a]!"
      }
    />
  );
}

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [useGlassNav, setUseGlassNav] = useState(false);
  const [isNavSticky, setIsNavSticky] = useState(false);
  const [navSpacerHeight, setNavSpacerHeight] = useState(0);
  const navBarRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { data: userInfo } = useGetUserInfo();
  const avatarUrl = getAvatarUrlFromUser(userInfo ?? null);

  const isLoggedIn = user != null;
  const isHomePageRoute = pathname === "/home";
  const isAboutPageRoute = pathname === "/about";
  const isHeroNavRoute = isHomePageRoute || isAboutPageRoute;
  const shouldStickNav = isNavSticky;
  const shouldUseScrolledNavStyles = isHeroNavRoute ? shouldStickNav : true;
  const showWhiteNav = isHomePageRoute
    ? shouldStickNav
    : isHeroNavRoute
      ? useGlassNav && shouldStickNav
      : true;
  const logoImg = shouldUseScrolledNavStyles
    ? "/logo.svg"
    : isHeroNavRoute
      ? "/images/svgs/home-dec-2026/dec-logo2.svg"
      : "/logo.svg";
  const isLightHeroLogo = logoImg.endsWith("dec-logo2.svg");
  const useWhiteNavLinkText = isHeroNavRoute && !shouldUseScrolledNavStyles;
  const isInternshipProgramRoute =
    pathname === "/internship" ||
    pathname.startsWith("/payment") ||
    pathname.startsWith("/internship");
  const isAboutRoute = pathname === "/about" || pathname.startsWith("/about/");
  const isMoreProgramRoute =
    pathname.startsWith("/blog") ||
    pathname.startsWith("/testimonial") ||
    pathname.startsWith("/hackathon") ||
    pathname.startsWith("/job-board") ||
    pathname.startsWith("/talent-loop") ||
    pathname.startsWith("/contact");

  const specialOfferModalOpen = useSyncExternalStore(
    subscribeSpecialOfferVisibility,
    getSpecialOfferModalOpen,
    getSpecialOfferModalOpenServerSnapshot,
  );

  const isInternshipHubRoute = pathname === "/internship";
  const isProjectDetailsRoute =
    pathname.startsWith("/home/project") ||
    pathname.startsWith("/project-showcase/");
  const isPaymentRoute =
    pathname === "/payment" || pathname.startsWith("/payment/");
  const showAnniversaryBanner =
    pathname !== "/" &&
    !isHomePageRoute &&
    !isProjectDetailsRoute &&
    !isPaymentRoute &&
    !specialOfferModalOpen;

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const updateGlass = () => {
      // Activate nav scrolled styles immediately once user starts scrolling.
      setUseGlassNav(window.scrollY > 0);
    };
    updateGlass();
    window.addEventListener("scroll", updateGlass, { passive: true });
    window.addEventListener("resize", updateGlass);
    return () => {
      window.removeEventListener("scroll", updateGlass);
      window.removeEventListener("resize", updateGlass);
    };
  }, []);

  useEffect(() => {
    const updateStickyState = () => {
      const shouldStick = window.scrollY >= window.innerHeight;
      setIsNavSticky(shouldStick);
      if (shouldStick && navBarRef.current) {
        const nav = navBarRef.current.querySelector("nav");
        setNavSpacerHeight(
          nav?.getBoundingClientRect().height ??
            navBarRef.current.offsetHeight,
        );
      }
    };

    updateStickyState();
    window.addEventListener("scroll", updateStickyState, { passive: true });
    window.addEventListener("resize", updateStickyState);
    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
    };
  }, [pathname]);

  const navLinks: { label: string; href: string }[] = [
    { label: "Become a Consultant", href: "/internship" },
    { label: "Projects Showcase", href: "/project-showcase" },
  ];

  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <>
      <div
        ref={navBarRef}
        className={cn(
          "top-0 left-0 right-0 z-120 isolate -mt-px",
          shouldStickNav ? "fixed" : "relative",
        )}
      >
        {showAnniversaryBanner && (
          <AnniversaryBanner
            variant="home"
            showClaimButton={!isInternshipHubRoute}
          />
        )}
        <nav
          className={cn(
            "relative z-121 w-full mt-0 border-b border-t-0 shadow-sm",
            "transition-[background-color,backdrop-filter,border-b-color,box-shadow,color] duration-300 ease-out",
            showWhiteNav
              ? cn(
                  "border-gray-200 bg-white text-primary",
                  !isHomePageRoute && "backdrop-blur-xs",
                )
              : cn(
                  "border-transparent bg-transparent text-white shadow-none",
                  !isHomePageRoute && "backdrop-blur-xs",
                ),
          )}
        >
          <div
            className={cn(
              "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300",
              useGlassNav || isHomePageRoute ? "opacity-0" : "opacity-100",
            )}
            aria-hidden
          >
            <div className="absolute -left-[12%] top-1/2 size-[min(55vw,400px)] -translate-y-1/2 rounded-full bg-white/6 blur-3xl" />
            <div className="absolute right-[8%] top-0 size-[min(38vw,260px)] rounded-full bg-white/5 blur-3xl" />
            <div className="absolute right-[28%] -bottom-1/4 size-[min(42vw,220px)] rounded-full bg-cyan-200/5 blur-3xl" />
          </div>

          <div className="app-width relative z-10">
            <div className="flex h-20 lg:h-25 items-center justify-between gap-3">
              <Link
                href="/home"
                className={cn(
                  "flex shrink-0 items-center gap-2 p-2 rounded",
                  shouldUseScrolledNavStyles ? "bg-transparent" : "",
                )}
              >
                <Image
                  src={logoImg}
                  height={isLightHeroLogo ? 41 : 26}
                  width={isLightHeroLogo ? 157 : 182}
                  alt="Amdari"
                  className={isLightHeroLogo ? "h-8 w-auto" : "h-6 w-auto"}
                />
              </Link>

              <div className="hidden items-center gap-6 lg:flex xl:gap-10">
                <Link
                  href="/about"
                  className={linkClass(isAboutRoute, useWhiteNavLinkText)}
                >
                  About Us
                </Link>
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/internship"
                      ? isInternshipProgramRoute
                      : link.href !== "#" && pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={linkClass(isActive, useWhiteNavLinkText)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <MoreProgramOnTealNav
                  useWhiteText={useWhiteNavLinkText}
                  isActive={isMoreProgramRoute}
                />
              </div>

              <div className="hidden shrink-0 items-center gap-3 lg:flex">
                {isLoggedIn ? (
                  <>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link
                          href="/dashboard"
                          className={cn(
                            "flex size-11 items-center justify-center overflow-hidden rounded-full transition-colors xl:size-12",
                            shouldUseScrolledNavStyles
                              ? "bg-[#156374] hover:bg-[#156374]/80"
                              : "bg-white/15 hover:bg-white/25",
                          )}
                          aria-label="Profile"
                        >
                          {avatarUrl ? (
                            <Image
                              src={avatarUrl}
                              alt="Profile"
                              width={48}
                              height={48}
                              className="size-full object-cover"
                              unoptimized={avatarUrl.startsWith("http")}
                            />
                          ) : (
                            <UserAvatar />
                          )}
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent className="z-120">
                        <p>Go to Dashboard</p>
                      </TooltipContent>
                    </Tooltip>
                    <button
                      type="button"
                      onClick={() => setConfirmLogoutOpen(true)}
                      className="group flex h-11 w-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#B6CFD4] text-[#0f4d5a] transition-[width,color] duration-200 hover:bg-[#FAC5C5] hover:px-3 xl:h-12 xl:w-12"
                      aria-label="Log out"
                    >
                      <LogOut className="size-5 shrink-0 group-hover:hidden" />
                      <span className="hidden whitespace-nowrap text-[8px] font-semibold text-[#EF4444] group-hover:inline">
                        Logout
                      </span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/sign-in">
                      <Button
                        variant="outline"
                        className={cn(
                          "h-10 rounded-full px-8 xl:h-11 xl:px-12",
                          shouldUseScrolledNavStyles
                            ? "border-[#156374] text-[#156374] bg-white hover:bg-[#156374]/5 hover:border-[#0f4d5a] hover:text-[#0f4d5a]"
                            : "border-white bg-transparent text-white hover:bg-white/10 hover:text-white",
                        )}
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/sign-up">
                      <Button
                        className={cn(
                          "h-11 rounded-full border-0 px-8 xl:h-12 xl:px-12",
                          shouldUseScrolledNavStyles
                            ? "bg-[#156374] text-white hover:bg-amdari-yellow hover:text-primary"
                            : "bg-white text-[#0F4652] hover:bg-white/90",
                        )}
                      >
                        Get Started
                      </Button>
                    </Link>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className={cn(
                  "p-2 transition-colors lg:hidden",
                  shouldUseScrolledNavStyles
                    ? "text-[#156374] hover:text-[#0f4d5a]"
                    : "text-white hover:text-white/80",
                )}
                aria-label="Open menu"
              >
                <Menu className="size-6" />
              </button>
            </div>
          </div>
        </nav>
      </div>
      {shouldStickNav ? (
        <div style={{ height: navSpacerHeight }} aria-hidden />
      ) : null}

      <MobileDrawer
        isDrawerOpen={isDrawerOpen}
        onClose={closeDrawer}
        navLinks={[{ label: "About Us", href: "/about" }, ...navLinks]}
        isLoggedIn={isLoggedIn}
        onLogoutClick={() => {
          closeDrawer();
          setConfirmLogoutOpen(true);
        }}
      />

      <ConfirmLogout
        open={confirmLogoutOpen}
        onOpenChange={setConfirmLogoutOpen}
        onConfirm={logout}
      />
    </>
  );
};

export default Navbar;
