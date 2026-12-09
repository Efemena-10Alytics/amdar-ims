"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BillingIcon,
  BlogIcon,
  DashboardFilledIcon,
  InternshipProgramIcon,
  JobReadinessIcon,
  LearnIcon,
  PortfolioIcon,
} from "../svg";
import { ReferralsSidebarIcon } from "../referrals/icons";
import { cn } from "@/lib/utils";
import { NavMain } from "./nav-main";
import { SidebarCollapseToggle } from "./sidebar-collapse-toggle";
import { SidebarSupportFooter } from "./sidebar-footer";

const navMain = [
  { title: "Dashboard", url: "/dashboard", icon: DashboardFilledIcon },
  { title: "Internship program", url: "/dashboard/internship-program", icon: InternshipProgramIcon },
  // { title: "Project vault", url: "/dashboard-projects/dashboard-project-paths/filter", icon: ProjectVaultIcon },
  // { title: "Interview prep", url: "/dashboard/portfolio", icon: InterviewPrepIcon },
  { title: "Job Readiness", url: "/dashboard/job-readiness", icon: JobReadinessIcon },
  { title: "Portfolio", url: "/dashboard/portfolio", icon: PortfolioIcon },
  // { title: "Hackathons", url: "/live-hackathon", icon: HackathonIcon },
  { title: "Learn", url: "/learn", icon: LearnIcon },
  { title: "Blog", url: "/dashboard/blog", icon: BlogIcon },
  { title: "Billings", url: "/dashboard/billing", icon: BillingIcon },
  { title: "Referrals", url: "/dashboard/referrals", icon: ReferralsSidebarIcon },
];

export function AppSidebar({
  className,
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const { isMobile, setOpenMobile } = useSidebar();

  const closeMobileDrawer = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" className={cn("z-40", className)} {...props}>
      <SidebarHeader className="px-3 py-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3">
        <Link
          href="/home"
          onClick={closeMobileDrawer}
          className="flex h-16 items-center group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:justify-center"
        >
          <Image
            src="/favicon.svg"
            height={28}
            width={28}
            alt="AMDARI"
            className="hidden size-7 group-data-[collapsible=icon]:block"
          />
          <Image
            src="/images/svgs/home-dec-2026/logo-dark.svg"
            height={70}
            width={173}
            alt="AMDARI"
            className="h-16 w-auto max-w-full group-data-[collapsible=icon]:hidden"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarSupportFooter />
      <SidebarCollapseToggle />
    </Sidebar>
  );
}
