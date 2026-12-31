"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";
const PROGRAMME_HREF = "/internship";

const DETAILS = [
    "Price (GBP / CAD / USD) · to add",
    "Payment options · to add",
    "Programme inclusions · to add",
    "Next cohort date · to add",
] as const;

const MARKETS = ["United Kingdom", "Canada", "United States"] as const;

const CAREER_PATHS = [
    "AI-Powered Data Analytics",
    "Data Science and Applied AI",
    "Analytics Engineering",
    "Agile Project and Delivery Management",
    "Business Analysis and Digital Transformation",
    "Construction Project Management",
    "Security Operations and Threat Intelligence",
    "GRC and AI Governance",
    "IT Audit, Risk and Assurance",
] as const;

const fieldClassName =
    "h-12 w-full rounded-xl bg-[#F9FAFC] px-4 text-sm text-[#1F2E27] outline-none ring-[#156374]/30 placeholder:text-[#9AA3A8] focus:ring-2";

const TakeYourNextStep = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const email = String(data.get("email") ?? "").trim();
        const params = new URLSearchParams();
        if (name) params.set("name", name);
        if (email) params.set("email", email);
        const href = params.size
            ? `${CAREER_COACH_HREF}?${params.toString()}`
            : CAREER_COACH_HREF;
        window.open(href, "_blank", "noopener,noreferrer");
        setSubmitted(true);
    };

    return (
        <section
            id="take-your-next-step"
            className="scroll-mt-24 bg-[#FFF6D9] text-[#1F2E27]"
        >
            <div className="mx-auto grid w-full max-w-400 items-start gap-10 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:py-24">
                <div data-aos="fade-right" data-aos-duration="700">
                    <h2 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#1F2E27] sm:text-5xl lg:text-[52px]">
                        Make the Next
                        <br />
                        16 Weeks Count.
                    </h2>
                    <p className="mt-5 max-w-md text-sm leading-relaxed text-[#6F6B60] sm:text-[15px]">
                        Speak to a career coach about your current experience, the roles
                        you want and the right consulting path for you. Get clarity on
                        how the programme works, what you can expect and how to get
                        started.
                    </p>
                    <p className="mt-5 text-sm font-medium text-[#AE9C76]">
                        16-week Associate Consultant Programme | UK, Canada & US
                    </p>

                    <ul className="mt-6 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
                        {DETAILS.map((item) => (
                            <li
                                key={item}
                                className="flex min-h-12 items-center justify-center rounded-xl border border-dashed border-[#C9C2A8] bg-white px-3 py-3 text-center text-[13px] leading-snug text-[#8A7F6D] sm:px-4 sm:text-sm lg:whitespace-nowrap"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>

                    <Link
                        href={PROGRAMME_HREF}
                        className="mt-6 inline-flex text-sm font-medium text-[#156374] underline-offset-4 hover:underline"
                    >
                        Explore the Programme →
                    </Link>
                </div>

                <form
                    data-aos="fade-left"
                    data-aos-duration="700"
                    onSubmit={handleSubmit}
                    className="rounded-[28px] bg-white px-5 py-6 shadow-[0_18px_50px_rgba(31,46,39,0.06)] sm:px-8 sm:py-8"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-[#313B3D]">
                                Name
                            </span>
                            <input
                                required
                                name="name"
                                type="text"
                                autoComplete="name"
                                className={fieldClassName}
                            />
                        </label>
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-[#313B3D]">
                                Email
                            </span>
                            <input
                                required
                                name="email"
                                type="email"
                                autoComplete="email"
                                className={fieldClassName}
                            />
                        </label>
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-[#313B3D]">
                                Market
                            </span>
                            <span className="relative block">
                                <select
                                    required
                                    name="market"
                                    defaultValue=""
                                    className={`${fieldClassName} appearance-none pr-10`}
                                >
                                    <option value="" disabled>
                                        Select a market
                                    </option>
                                    {MARKETS.map((market) => (
                                        <option key={market} value={market}>
                                            {market}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown
                                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#1F2E27]"
                                    aria-hidden
                                />
                            </span>
                        </label>
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-[#313B3D]">
                                Preferred career path
                            </span>
                            <span className="relative block">
                                <select
                                    required
                                    name="careerPath"
                                    defaultValue=""
                                    className={`${fieldClassName} appearance-none pr-10`}
                                >
                                    <option value="" disabled>
                                        Select a career path
                                    </option>
                                    {CAREER_PATHS.map((path) => (
                                        <option key={path} value={path}>
                                            {path}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown
                                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#1F2E27]"
                                    aria-hidden
                                />
                            </span>
                        </label>
                    </div>

                    <label className="mt-4 block">
                        <span className="mb-2 block text-sm font-medium text-[#313B3D]">
                            Career objective
                        </span>
                        <textarea
                            required
                            name="objective"
                            rows={4}
                            className="min-h-28 w-full resize-y rounded-xl bg-[#F9FAFC] px-4 py-3 text-sm text-[#1F2E27] outline-none ring-[#156374]/30 placeholder:text-[#9AA3A8] focus:ring-2"
                        />
                    </label>

                    <button
                        type="submit"
                        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                    >
                        Speak to a Career Coach
                    </button>

                    {submitted ? (
                        <p className="mt-3 text-center text-sm text-[#156374]">
                            Your career coach session is opening in a new tab.
                        </p>
                    ) : null}

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <p className="flex min-h-11 items-center justify-center rounded-xl border border-dashed border-[#C9C2A8] px-3 py-2 text-center text-xs text-[#8A7F6D] sm:text-sm">
                            Privacy notice · to add
                        </p>
                        <p className="flex min-h-11 items-center justify-center rounded-xl border border-dashed border-[#C9C2A8] px-3 py-2 text-center text-xs text-[#8A7F6D] sm:text-sm">
                            Programme terms · to add
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default TakeYourNextStep;
