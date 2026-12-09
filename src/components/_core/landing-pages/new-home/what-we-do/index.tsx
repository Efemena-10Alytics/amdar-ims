import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServicesAccordion from "./services-accordion";

const EXPLORE_HREF = "/internship";

const PRACTICES = [
    {
        number: "01",
        title: ["Data & AI", "Advisory"],
        heading: "Turn Your Data Into Better Business Decisions.",
        body: "We help organisations build reliable data foundations, uncover actionable insights and apply AI to real business problems.",
        items: [
            "Data Analytics and Business Intelligence",
            "Data Science and Predictive Analytics",
            "Data Engineering and Cloud Data Infrastructure",
            "AI and Machine Learning Engineering",
            "AI Agents and Workflow Automation",
            "Data Strategy and Governance",
        ],
        cta: "Explore Data & AI Advisory",
        image: "/images/pngs/home-dec-2026/data-%26-AI.png",
        imageAlt: "Consultant reviewing analytics dashboards on a laptop",
    },
    {
        number: "02",
        title: ["Product & AI", "Delivery"],
        badge: "AI-native",
        heading: "From Business Problem to Product Delivery.",
        body: "We help organisations define, develop and deliver technology products and improve the systems and processes behind them.",
        items: [
            "Software and Product Development",
            "Product Strategy and Roadmapping",
            "Business Analysis and Requirements Engineering",
            "AI-Augmented Business Analysis",
            "Agile Project and Delivery Management",
            "Digital Transformation and Process Improvement",
        ],
        cta: "Explore Product & AI Delivery",
        image: "/images/pngs/home-dec-2026/product-%26-AI.png",
        imageAlt: "Consultant working across two monitors on a product interface",
    },
    {
        number: "03",
        title: ["Cybersecurity", "Advisory"],
        heading: "Protect Your Business and Strengthen Digital Trust.",
        body: "We help organisations identify security vulnerabilities, strengthen their security operations and establish the controls needed to operate confidently.",
        items: [
            "Security Operations Centre (SOC)",
            "Governance, Risk and Compliance (GRC)",
            "ISO 27001 and SOC 2 Readiness",
            "Ethical Hacking and Penetration Testing",
            "Application and Cloud Security",
            "Security Risk Assessment and Management",
        ],
        cta: "Explore Cybersecurity Advisory",
        image: "/images/pngs/home-dec-2026/cybersecurity-advisory.png",
        imageAlt: "Analyst monitoring security code across multiple screens",
    },
] as const;

const WhatWeDo = () => {
    return (
        <section id="what-we-do" className="bg-[#092A31] text-white" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div data-aos="fade-up" data-aos-offset="0" className="max-w-3xl">
                        <p className="text-xs tracking-[0.18em] text-[#D4C08A] uppercase">What we do</p>
                        <h2 className="mt-4 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
                            <span className="block font-display">The Expertise to Move</span>
                            <span className="block font-display">Your Business Forward.</span>
                        </h2>
                    </div>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="120"
                        data-aos-offset="0"
                        className="max-w-sm text-sm leading-relaxed text-white/70 lg:pt-10"
                    >
                        We bring together experienced consultants across three specialist practices
                        to help businesses solve technology challenges, improve operations and build
                        for the future.
                    </p>
                </div>

                <div className="mt-12 lg:mt-16">
                    {PRACTICES.map((practice, index) => (
                        <article
                            key={practice.number}
                            data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                            data-aos-duration="700"
                            className="relative grid gap-8 border-white/10 py-10 lg:grid-cols-[minmax(280px,26rem)_minmax(0,1fr)_minmax(220px,300px)] lg:items-start lg:gap-12 lg:py-14 not-first:border-t last:border-b"
                        >
                            {index > 0 ? (
                                <span className="pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden>
                                    <span
                                        className="practice-border-x absolute top-1/2 flex w-[22%] items-center"
                                        style={{ animationDelay: `${index * 0.8}s` }}
                                    >
                                        <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                        <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                    </span>
                                </span>
                            ) : null}
                            {index === PRACTICES.length - 1 ? (
                                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px" aria-hidden>
                                    <span
                                        className="practice-border-x absolute top-1/2 flex w-[22%] items-center"
                                        style={{ animationDelay: `${(index + 1) * 0.8}s` }}
                                    >
                                        <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                        <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                    </span>
                                </span>
                            ) : null}
                            <div>
                                <p className="text-sm text-[#D4C08A]">{practice.number}</p>
                                <h3 className="mt-4 font-display text-[2.15rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
                                    <span className="block font-display">{practice.title[0]}</span>
                                    <span className="block font-display">{practice.title[1]}</span>
                                    {"badge" in practice ? (
                                        <span className="mt-4 inline-flex rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium tracking-normal text-white/80">
                                            {practice.badge}
                                        </span>
                                    ) : null}
                                </h3>
                            </div>

                            <div className="max-[600px]:order-3">
                                <h4 className="max-w-md font-display text-xl leading-snug font-semibold tracking-[-0.02em] sm:text-2xl">
                                    {practice.heading}
                                </h4>
                                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
                                    {practice.body}
                                </p>
                                <ul className="mt-8 hidden gap-x-8 gap-y-6 min-[601px]:grid sm:grid-cols-2">
                                    {practice.items.map((item) => (
                                        <li key={item} className="text-sm leading-snug text-white/90">
                                            <span className="mb-2.5 block h-0.5 w-5 bg-amdari-yellow" aria-hidden />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <ServicesAccordion items={practice.items} defaultOpen={index === 0} />
                                <Link
                                    href={EXPLORE_HREF}
                                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFE082] px-5 py-2.5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A] min-[601px]:w-auto min-[601px]:justify-start"
                                >
                                    {practice.cta}
                                    <ArrowRight className="size-4" />
                                </Link>
                            </div>

                            <div className="relative aspect-4/3 overflow-hidden rounded-2xl max-[600px]:order-2 lg:aspect-3/4">
                                <Image
                                    src={practice.image}
                                    alt={practice.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 300px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes practice-border-x {
                    from { transform: translate(-120%, -50%); }
                    to { transform: translate(520%, -50%); }
                }
                .practice-border-x {
                    animation: practice-border-x 4.8s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .practice-border-x {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default WhatWeDo;
