"use client";

import { useState } from "react";
import { useCarriedCheckoutQuery } from "@/features/payment/default-promo";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getApiOrigin } from "@/lib/site-url";
import Image from "next/image";
import Overview from "./overview";
import InternsProject from "./interns-project";
import { CalendarSvg, LocationSvg, TrensFillDvg, UserFillSVG } from "../../svg";
import Gain from "./gain";
import CareerOpporturnity from "./career-opporturnity";
import ProgramStructure from "./program-structure";
import Faq from "./faq";
import Link from "next/link";
import type { InternshipProgram } from "@/types/internship-program";
import IWDPayment from "../../../shared/iwd-banner/iwd-payment";

const TOOLS_ICON_BASE = `${getApiOrigin()}/tools/`;

interface LeftProps {
  program?: InternshipProgram;
}

const Left = ({ program }: LeftProps) => {
  const [activeTab, setActiveTab] = useState("Overview");
  const { promoCode, querySuffix } = useCarriedCheckoutQuery();

  console.log("program:", program);

  const tabs = [
    "Overview",
    "What you'll gain",
    "Career Opportunity",
    "Program Structure",
    "Faqs",
    "Projects showcase",
  ];

  const tools =
    program?.tools?.map((t) => ({
      id: t.id,
      name: t.name,
      icon: t.icon ? TOOLS_ICON_BASE + t.icon : "",
    })) ?? [];

  return (
    <div className="pb-12">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-semibold text-[#092A31] mb-4">
          {program?.title}
        </h1>
        <p className="text-gray-600 text-base lg:text-lg mb-6 leading-relaxed">
          {program?.description}
        </p>

        {/* Key Details */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5">
              <CalendarSvg />
              <span className="text-sm text-[#64748B]">
                {program?.duration}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5">
              <UserFillSVG />
              <span className="text-sm text-[#64748B] capitalize">
                {program?.role}
              </span>
            </div>
          </div>
          <div className="grid gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5">
              <LocationSvg />
              <span className="text-sm text-[#64748B] capitalize">
                {program?.type}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5">
              <TrensFillDvg />
              <span className="text-sm text-[#64748B] capitalize">
                {program?.level ? program.level : "Beginner - Intermediate"}
              </span>
            </div>
          </div>
        </div>

        {/* Software Tools */}
        {tools.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200"
              >
                {tool.icon ? (
                  <Image
                    src={tool.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="object-contain"
                  />
                ) : null}
                <span className="text-sm text-[#092A31] font-medium">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pricing and Apply Bar */}
      <IWDPayment
        applyHref={`/payment/${program?.slug}${querySuffix}`}
        promoCode={promoCode}
        className="mb-8"
      />

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto gap-4 mb-8 border-b border-gray-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "text-base font-medium transition-colors pb-2 whitespace-nowrap",
              activeTab === tab
                ? "text-[#156374] border-b-2 border-[#156374]"
                : "text-[#B6CFD4] hover:text-[#092A31]",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Section */}
      {activeTab === "Overview" && <Overview overview={program?.overview} />}
      {activeTab === "Projects showcase" && (
        <InternsProject projects={program?.projects ?? []} />
      )}
      {activeTab === "What you'll gain" && <Gain gain={program?.gain} />}
      {activeTab === "Career Opportunity" && (
        <CareerOpporturnity
          careerOpporturnity={program?.career_opportunities}
        />
      )}
      {activeTab === "Program Structure" && <ProgramStructure />}
      {activeTab === "Faqs" && <Faq faqs={program?.faqs || []} />}

      {/* Bottom CTA Banner */}
      <div className="mt-16 bg-[#156374] rounded-xl p-8 lg:p-12">
        <h2 className="text-3xl lg:text-4xl xl:text-5xl font-semibold text-white mb-4">
          Land Your First Job In Tech
        </h2>
        <p className="text-gray-300 text-base lg:text-lg mb-8 leading-relaxed">
          Don't let the lack of real world experience hold you back. Join Amdari
          today and take a decisive step toward a successful career in tech.
        </p>
        <Link href={`/payment/${program?.slug}${querySuffix}`}>
          <Button
            className={cn(
              "bg-amdari-yellow text-[#092A31] hover:bg-amdari-yellow/90 rounded-full px-8 py-6 text-base font-medium",
              "inline-flex items-center gap-2",
            )}
          >
            Apply for next cohort
            <div className="flex h-5 w-5 rounded-full justify-center items-center bg-[#092A31]">
              <ArrowRight className="w-3 h-3" color="#FFE082" />
            </div>
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Left;
