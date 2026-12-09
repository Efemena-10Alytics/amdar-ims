"use client";

import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { UserAvatar } from "@/components/_core/landing-pages/internship-program/svg";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AccountActions({
  avatarUrl,
  onLogout,
}: {
  avatarUrl: string | null;
  onLogout: () => void;
}) {
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            href="/dashboard"
            className="flex size-11 items-center justify-center overflow-hidden rounded-full bg-white/15 transition-colors hover:bg-white/25 xl:size-12"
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
        onClick={onLogout}
        className="group flex size-11 items-center justify-center overflow-hidden rounded-full bg-[#B6CFD4] text-[#0f4d5a] transition-[width,color] duration-200 hover:bg-[#FAC5C5] hover:px-3 xl:size-12"
        aria-label="Log out"
      >
        <LogOut className="size-5 shrink-0 group-hover:hidden" />
        <span className="hidden whitespace-nowrap text-[8px] font-semibold text-[#EF4444] group-hover:inline">
          Logout
        </span>
      </button>
    </>
  );
}
