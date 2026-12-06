"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const DISCUSS_HREF = "/contact";
const CONSULTANT_HREF = "/internship";

const dec = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const INDUSTRIES = [
    {
        label: "Healthcare & Health Technology",
        eyebrow: "Healthcare & Health Technology",
        image: dec("healthcare & tech.png"),
        imageAlt: "Medical tablet showing clinical diagrams, with pills, a thermometer and a stethoscope",
        title: "Making Healthcare Operations Smarter, More Efficient and More Secure.",
        body: "Healthcare organisations are increasingly investing in technology to improve patient experiences, operational efficiency, data management and service delivery.",
        discuss: "Discuss Your Healthcare Challenge",
        challenges: [
            "Disconnected patient records and fragmented healthcare data",
            "Inefficient appointment scheduling and patient management",
            "Difficulty analysing patient outcomes and operational performance",
            "Manual administrative processes that consume staff time",
            "Data privacy, information security and regulatory compliance risks",
            "Challenges implementing digital health products and clinical systems",
        ],
        help: [
            "Healthcare Data Analytics and Business Intelligence",
            "Health Informatics and Data Engineering",
            "Healthcare Business Analysis",
            "Digital Health Product Development",
            "Healthcare Process Automation",
            "Cybersecurity, Data Protection and GRC",
        ],
    },
    {
        label: "Construction & Infrastructure",
        eyebrow: "Construction & Infrastructure",
        image: dec("consulting and insfrastructure.png"),
        imageAlt: "Bridge under construction with cranes spanning a river",
        title: "Bringing Better Data, Technology and Control to Complex Projects.",
        body: "Construction and infrastructure businesses manage complex projects, multiple contractors, significant budgets and constantly changing operational requirements. Better technology and data can improve how these projects are delivered.",
        discuss: "Discuss Your Construction Challenge",
        challenges: [
            "Poor visibility into project progress, costs and resource utilisation",
            "Fragmented project reporting across contractors and departments",
            "Delays caused by inefficient workflows and communication",
            "Difficulty tracking procurement, inventory and supply chain activities",
            "Manual documentation and compliance processes",
            "Cybersecurity risks across connected systems and operational infrastructure",
        ],
        help: [
            "Project Data Analytics and Reporting",
            "Project Controls and Business Analysis",
            "Digital Project Management",
            "Workflow Automation",
            "Construction Technology and Software Development",
            "Cybersecurity and Risk Management",
        ],
    },
    {
        label: "Financial Services & Fintech",
        eyebrow: "Financial Services & Fintech",
        image: dec("financial services and fintech.png"),
        imageAlt: "Glass ring holding payment cards beside a security shield",
        title: "Building Smarter Financial Products and More Resilient Operations.",
        body: "Financial institutions and fintech businesses operate in highly competitive and regulated environments. They need reliable data, secure technology, efficient operations and products that respond to changing customer expectations.",
        discuss: "Discuss Your Fintech Challenge",
        challenges: [
            "Difficulty identifying fraudulent transactions and suspicious activities",
            "Fragmented financial data and inconsistent reporting",
            "Inefficient customer onboarding and verification processes",
            "Regulatory reporting and compliance challenges",
            "Legacy systems that limit product innovation",
            "Security vulnerabilities and increasing cyber threats",
            "Difficulty developing and scaling digital financial products",
        ],
        help: [
            "Financial Data Analytics and Business Intelligence",
            "Fraud Analytics and Risk Modelling",
            "Financial Systems Business Analysis",
            "AI-Powered Workflow Automation",
            "Fintech Product Development",
            "Cybersecurity, SOC and GRC",
        ],
    },
    {
        label: "Technology & SaaS",
        eyebrow: "Technology & SaaS",
        image: dec("tech and SAAS.png"),
        imageAlt: "Cloud platform connected to product and analytics panels",
        title: "Helping Technology Businesses Build, Improve and Scale Their Products.",
        discuss: "Discuss Your Technology Challenge",
        challenges: [
            "Turning product ideas into market-ready solutions",
            "Managing technical debt and development bottlenecks",
            "Improving product adoption and customer retention",
            "Building scalable data infrastructure",
            "Integrating AI into existing products and workflows",
            "Meeting enterprise security and compliance requirements",
        ],
        help: [
            "Software and Product Development",
            "AI and Machine Learning Engineering",
            "Product Strategy and Business Analysis",
            "Cloud and Data Engineering",
            "DevOps and Automation",
            "Application and Cloud Security",
        ],
    },
    {
        label: "Energy & Utilities",
        eyebrow: "Energy & Utilities",
        image: dec("energy & utilities.png"),
        imageAlt: "Solar panels and wind turbines at sunset",
        title: "Supporting the Technology Behind Essential Infrastructure.",
        discuss: "Discuss Your Energy Challenge",
        challenges: [
            "Limited visibility into operational and asset performance",
            "Inefficient maintenance planning",
            "Fragmented infrastructure and operational data",
            "Security risks across industrial and connected systems",
            "Difficulty tracking energy performance and sustainability metrics",
        ],
        help: [
            "Data Analytics and Predictive Modelling",
            "Industrial Data Engineering",
            "Business and Project Analysis",
            "Process Automation",
            "Operational Technology Cybersecurity",
            "Digital Transformation",
        ],
    },
    {
        label: "Supply Chain & Logistics",
        eyebrow: "Supply Chain & Logistics",
        image: dec("supply chain and logistics.png"),
        imageAlt: "Packages moving along warehouse conveyor lines",
        title: "Creating More Connected, Visible and Efficient Operations.",
        discuss: "Discuss Your Operations Challenge",
        challenges: [
            "Poor inventory and shipment visibility",
            "Inefficient warehouse and logistics processes",
            "Difficulty forecasting demand",
            "Disconnected supplier and operational systems",
            "Manual reporting and operational coordination",
        ],
        help: [
            "Supply Chain Analytics",
            "Data Engineering and Business Intelligence",
            "Business Process Improvement",
            "AI-Powered Forecasting",
            "Systems Integration",
            "Workflow Automation",
        ],
    },
] as const;

const BusinessChallenge = () => {
    const [active, setActive] = useState(0);
    const [sliding, setSliding] = useState(false);
    const industry = INDUSTRIES[active];

    const selectIndustry = (index: number) => {
        if (index === active) return;
        setSliding(true);
        setActive(index);
    };

    return (
        <section className="bg-[#FBF5EC] text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div data-aos="fade-up" className="max-w-5xl">
                    <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                        Business challenges. Practical solutions.
                    </p>
                    <h2 className="mt-5 font-display text-[1.75rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[48px]">
                        <span className="block font-display">Every Growing Business Has Challenges.</span>
                        <span className="block font-display">We Bring the Expertise to Solve Them.</span>
                    </h2>
                    <div className="mt-8 max-w-3xl space-y-5 text-sm leading-relaxed text-[#5E6A78] sm:text-base">
                        <p>
                            Growth creates complexity. Data becomes harder to manage, processes become
                            inefficient, products require more sophisticated development, and security risks
                            increase.
                        </p>
                        <p>
                            We connect businesses with specialists who understand these challenges and have
                            the expertise to address them.
                        </p>
                    </div>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="120"
                    role="tablist"
                    aria-label="Industries"
                    className="mt-10 flex gap-2.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {INDUSTRIES.map((item, index) => {
                        const selected = index === active;
                        return (
                            <button
                                key={item.label}
                                type="button"
                                role="tab"
                                id={`industry-tab-${index}`}
                                aria-selected={selected}
                                aria-controls="industry-panel"
                                onClick={() => selectIndustry(index)}
                                className={
                                    selected
                                        ? "inline-flex shrink-0 cursor-pointer items-center rounded-full bg-[#092A31] px-3.5 py-2 text-sm whitespace-nowrap text-white"
                                        : "inline-flex shrink-0 cursor-pointer items-center rounded-full border border-[#C5CDCE] px-3.5 py-2 text-sm whitespace-nowrap text-[#092A31] transition-colors hover:border-[#092A31]"
                                }
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-6 overflow-hidden rounded-[28px]">
                <div
                    role="tabpanel"
                    id="industry-panel"
                    aria-labelledby={`industry-tab-${active}`}
                    key={industry.label}
                    className={sliding ? "industry-panel bg-white" : "bg-white"}
                >
                    <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)_minmax(0,0.95fr)]">
                        <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden p-6 text-white sm:p-8 lg:min-h-full lg:p-9">
                            <Image
                                src={industry.image}
                                alt={industry.imageAlt}
                                fill
                                sizes="(min-width: 1024px) 420px, 100vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-[#041C22]/50" />
                            <div className="relative">
                                <p className="text-xs tracking-[0.14em] text-[#E4C56A] uppercase">
                                    {industry.eyebrow}
                                </p>
                                <h3 className="mt-4 max-w-md font-display text-[1.2rem] leading-[1.12] font-semibold tracking-[-0.03em] text-[#F3D48A] sm:text-[1.6rem]">
                                    {industry.title}
                                </h3>
                                {"body" in industry ? (
                                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
                                        {industry.body}
                                    </p>
                                ) : null}
                            </div>
                            <div className="relative mt-8 flex flex-col items-start gap-3">
                                <Link
                                    href={DISCUSS_HREF}
                                    className="inline-flex items-center gap-2 rounded-full bg-[#12343C] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#0F4652]"
                                >
                                    {industry.discuss}
                                    <ArrowRight className="size-4" />
                                </Link>
                                <Link
                                    href={CONSULTANT_HREF}
                                    className="inline-flex items-center rounded-full border border-white/80 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white hover:text-[#092A31]"
                                >
                                    Become a Consultant
                                </Link>
                            </div>
                        </div>

                        <div className="px-5 py-8 sm:px-8 lg:py-10 lg:pr-6 lg:pl-10">
                            <p className="text-xs tracking-[0.14em] text-[#8E7449] uppercase">
                                Common business challenges
                            </p>
                            <ul className="mt-5 space-y-5">
                                {industry.challenges.map((challenge) => (
                                    <li key={challenge} className="flex gap-3 text-sm leading-snug text-[#3E4C54]">
                                        <span className="mt-2 h-px w-4 shrink-0 bg-[#C4B49A]" aria-hidden />
                                        {challenge}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="px-5 pt-2 pb-8 sm:px-8 lg:py-10 lg:pr-10 lg:pl-4">
                            <p className="text-xs tracking-[0.14em] text-[#8E7449] uppercase">
                                How our consultants help
                            </p>
                            <ul className="mt-4">
                                {industry.help.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 border-b border-[#E6ECEE] py-3 text-sm leading-snug text-[#092A31] last:border-b-0"
                                    >
                                        <Check className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                </div>
            </div>
            <style>{`
                @keyframes industry-slide-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .industry-panel {
                    animation: industry-slide-right 0.55s cubic-bezier(0.22, 1, 0.36, 1);
                }
                @media (prefers-reduced-motion: reduce) {
                    .industry-panel { animation: none; }
                }
            `}</style>
        </section>
    );
};

export default BusinessChallenge;
