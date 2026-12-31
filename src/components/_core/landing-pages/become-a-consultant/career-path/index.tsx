"use client";

import { useState } from "react";
import Link from "next/link";

const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";
const ALL_PATHS_HREF = "/internship#choose-career-path";

type CareerPath = {
    id: string;
    name: string;
    summary: string;
    coreTools: string;
    aiTools: string;
    project: string;
    href: string;
};

type CareerGroup = {
    label: string;
    paths: CareerPath[];
};

const GROUPS: CareerGroup[] = [
    {
        label: "Data & AI Advisory",
        paths: [
            {
                id: "data-analytics",
                name: "AI-Powered Data Analytics",
                summary:
                    "Turn business data into clear decisions. Build experience in data cleaning, KPI design, interactive dashboards, reporting, analysis and presenting recommendations to stakeholders.",
                coreTools: "SQL, Excel, Power BI, Python, Tableau, Microsoft Fabric.",
                aiTools:
                    "Julius AI for exploratory analysis and visualisations; Copilot in Power BI for report creation; ChatGPT for analytical reasoning and SQL support.",
                project: "Patient Flow & Appointment Intelligence",
                href: "/internship/data-analytics-work-experience-internship-uk-canada",
            },
            {
                id: "data-science",
                name: "Data Science and Applied AI",
                summary:
                    "Build predictive solutions for real operating problems. Work through data preparation, modelling, evaluation and the business case for putting a model into use.",
                coreTools: "Python, SQL, pandas, scikit-learn, Power BI.",
                aiTools:
                    "ChatGPT for experiment design and interpretation; Copilot for notebook support; Julius AI for exploratory analysis.",
                project: "Cement Demand Forecasting",
                href: "/internship/data-science-work-experience-internship-uk-canada",
            },
            {
                id: "analytics-engineering",
                name: "Analytics Engineering",
                summary:
                    "Design the data foundations teams rely on. Practise pipeline design, data modelling, quality checks and making trusted datasets available for reporting.",
                coreTools: "SQL, Python, dbt, Microsoft Fabric, cloud data platforms.",
                aiTools:
                    "ChatGPT for SQL and pipeline support; Copilot for documentation and transformation logic.",
                project: "Trusted Reporting Data Model",
                href: "/internship/data-engineering-work-experience-internship-uk-canada",
            },
        ],
    },
    {
        label: "Product & Delivery",
        paths: [
            {
                id: "agile-delivery",
                name: "Agile Project and Delivery Management",
                summary:
                    "Lead delivery from brief to outcome. Build experience in planning, stakeholder coordination, risk tracking and keeping a cross-functional team moving.",
                coreTools: "Jira, Confluence, Microsoft Project, Excel, Miro.",
                aiTools:
                    "ChatGPT for planning notes and risk logs; Copilot for status reporting and meeting summaries.",
                project: "Customer Retention Delivery Programme",
                href: "/internship/project-management-work-experience-internship-uk-canada",
            },
            {
                id: "business-analysis",
                name: "Business Analysis and Digital Transformation",
                summary:
                    "Turn an operational problem into a clear change plan. Practise discovery, process mapping, requirements and recommendations stakeholders can act on.",
                coreTools: "Miro, Excel, Jira, Visio, Power BI.",
                aiTools:
                    "ChatGPT for interview synthesis and requirements drafting; Copilot for process documentation.",
                project: "Housing Repair Service Improvement",
                href: "/internship/business-analysis-work-experience-internship-uk-canada",
            },
            {
                id: "construction-pm",
                name: "Construction Project Management",
                summary:
                    "Manage delivery in a built-environment setting. Build experience in scheduling, cost control, site coordination and reporting progress against the plan.",
                coreTools: "Microsoft Project, Excel, Primavera, Power BI.",
                aiTools:
                    "ChatGPT for schedule risk reviews; Copilot for progress reports and stakeholder updates.",
                project: "Multi-Site Delivery Control",
                href: "/internship/project-management-work-experience-internship-uk-canada",
            },
        ],
    },
    {
        label: "Cybersecurity, Governance & Assurance",
        paths: [
            {
                id: "security-operations",
                name: "Security Operations and Threat Intelligence",
                summary:
                    "Investigate and respond to security events. Build experience in alert triage, incident analysis, threat context and clear reporting for technical and business audiences.",
                coreTools: "SIEM platforms, Wireshark, ticketing tools, threat intelligence feeds.",
                aiTools:
                    "ChatGPT for investigation notes and report structure; Copilot for summarising alert evidence.",
                project: "Phishing Investigation and Response",
                href: "/internship/soc-analyst-penetration-testing-work-experience-internship-uk-canada",
            },
            {
                id: "grc",
                name: "GRC and AI Governance",
                summary:
                    "Help an organisation manage risk, controls and accountability. Practise policy review, control mapping, compliance evidence and governance recommendations.",
                coreTools: "Risk registers, control frameworks, Excel, policy templates.",
                aiTools:
                    "ChatGPT for control mapping and policy review; Copilot for evidence summaries and governance notes.",
                project: "Security Governance and Compliance Recovery",
                href: "/internship/governance-risk-compliance-grc-work-experience-internship-uk-canada",
            },
            {
                id: "it-audit",
                name: "IT Audit, Risk and Assurance",
                summary:
                    "Assess whether systems and controls are working as intended. Build experience in audit planning, evidence gathering, findings and practical recommendations.",
                coreTools: "Audit workpapers, Excel, control matrices, reporting templates.",
                aiTools:
                    "ChatGPT for test design and finding write-ups; Copilot for evidence organisation and report drafting.",
                project: "IT Control Assurance Review",
                href: "/internship/governance-risk-compliance-grc-work-experience-internship-uk-canada",
            },
        ],
    },
];

const ALL_PATHS = GROUPS.flatMap((group) => group.paths);

const CareerPath = () => {
    const [activeId, setActiveId] = useState(ALL_PATHS[0].id);
    const active = ALL_PATHS.find((path) => path.id === activeId) ?? ALL_PATHS[0];

    return (
        <section id="career-paths" className="scroll-mt-24 bg-[#FEF1C5] text-[#202715]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <h2
                    data-aos="fade-up"
                    className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#12343C] sm:text-5xl lg:text-[52px]"
                >
                    Nine Career Paths. One Standard
                    <br className="hidden sm:block" /> of Professional Experience.
                </h2>

                <div className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-12">
                    <p className="text-sm leading-relaxed text-[#586764] sm:text-[15px]">
                        Choose a discipline that matches your skills and career ambitions.
                        Work on industry-aligned projects, use both established and emerging
                        AI tools, and develop the experience you need to compete for relevant
                        roles.
                    </p>
                    <p className="text-sm leading-relaxed text-[#586764] sm:text-[15px]">
                        Every path combines technical expertise, business understanding,
                        AI-enabled delivery and career guidance. Later in the programme,
                        collaborate with other disciplines as part of a consulting team.
                    </p>
                </div>

                <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(240px,320px)_minmax(0,1fr)] lg:items-start lg:gap-10">
                    <div className="flex flex-col gap-7">
                        {GROUPS.map((group) => (
                            <div key={group.label}>
                                <p className="text-[11px] font-medium tracking-[0.16em] text-[#7E6D42] uppercase">
                                    {group.label}
                                </p>
                                <ul className="mt-3">
                                    {group.paths.map((path) => {
                                        const selected = path.id === active.id;
                                        return (
                                            <li key={path.id}>
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveId(path.id)}
                                                    aria-pressed={selected}
                                                    className={`flex w-full items-start gap-3 py-2 text-left text-sm leading-snug transition-colors sm:text-[15px] ${
                                                        selected
                                                            ? "font-semibold text-[#12343C]"
                                                            : "text-[#6B7280] hover:text-[#12343C]"
                                                    }`}
                                                >
                                                    <span
                                                        className={`mt-1 h-5 w-0.5 shrink-0 rounded-full ${
                                                            selected ? "bg-[#156374]" : "bg-transparent"
                                                        }`}
                                                        aria-hidden
                                                    />
                                                    <span className="flex-1">{path.name}</span>
                                                    {selected ? (
                                                        <span className="text-[#156374]" aria-hidden>
                                                            →
                                                        </span>
                                                    ) : null}
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <article className="rounded-[24px] bg-[#156374] px-6 py-7 text-white sm:px-8 sm:py-8 lg:px-10 lg:py-10">
                        <h3 className="font-display text-[1.7rem] leading-tight font-semibold tracking-[-0.03em] sm:text-4xl">
                            {active.name}
                        </h3>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-[15px]">
                            {active.summary}
                        </p>

                        <div className="mt-6">
                            <p className="text-sm font-medium text-[#E7C56A]">Core tools:</p>
                            <p className="mt-1 text-sm leading-relaxed text-white/90">
                                {active.coreTools}
                            </p>
                        </div>

                        <div className="mt-3 rounded-2xl bg-[#0C3F4C] px-5 py-4">
                            <p className="text-sm font-medium text-[#E7C56A]">AI tools:</p>
                            <p className="mt-1 text-sm leading-relaxed text-white/90">
                                {active.aiTools}
                            </p>
                        </div>

                        <Link
                            href={active.href}
                            className="mt-3 flex items-center gap-3 rounded-2xl bg-[#0A3340] px-4 py-3 text-sm text-white transition-colors hover:bg-[#082C37]"
                        >
                            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-medium">
                                01
                            </span>
                            <span className="flex-1">{active.project}</span>
                            <span aria-hidden>→</span>
                        </Link>

                        <Link
                            href={active.href}
                            className="mt-5 inline-flex text-sm font-medium text-[#E7C56A] underline-offset-4 hover:underline"
                        >
                            Explore This Career Path →
                        </Link>
                    </article>
                </div>

                <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <a
                        href={CAREER_COACH_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                    >
                        Speak to a Career Coach About My Path
                    </a>
                    <Link
                        href={ALL_PATHS_HREF}
                        className="text-sm font-medium text-[#156374] underline-offset-4 hover:underline"
                    >
                        Explore all career paths →
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CareerPath;
