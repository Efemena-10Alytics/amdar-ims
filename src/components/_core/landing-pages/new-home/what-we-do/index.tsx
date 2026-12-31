import Image from "next/image";

const PRACTICES = [
    {
        number: "01",
        title: ["Business", "Transformation"],
        body: "We help startups improve business processes, manage projects, strengthen operations and translate strategic priorities into effective execution.",
        items: [
            "Business Analysis",
            "Project Management",
            "IT Support",
            "Business Process Improvement",
            "Digital Transformation",
            "Change Management",
        ],
        image: "/images/pngs/home-dec-2026/product-%26-AI.png",
        imageAlt: "Consultant working on a product interface across two monitors",
    },
    {
        number: "02",
        title: ["Data &", "Intelligence"],
        body: "We help startups use data and emerging technologies to make informed decisions, improve performance and build intelligent solutions.",
        items: [
            "Data Analytics & Business Intelligence",
            "Data Science & Predictive Modelling",
            "Data Engineering & Infrastructure",
            "Artificial Intelligence & Machine Learning",
            "Data Strategy & Management",
            "AI-Enabled Business Solutions",
        ],
        image: "/images/pngs/home-dec-2026/data-%26-AI.png",
        imageAlt: "Consultant reviewing analytics dashboards on a laptop",
    },
    {
        number: "03",
        title: ["Cybersecurity", "& Risk"],
        body: "We help startups identify vulnerabilities, manage cyber risks and strengthen the security of their systems, applications and data.",
        items: [
            "Governance, Risk & Compliance (GRC)",
            "Security Operations Centre (SOC)",
            "Penetration Testing",
            "Vulnerability Assessment",
            "Security Risk Management",
            "Cybersecurity Governance & Controls",
        ],
        image: "/images/pngs/home-dec-2026/cybersecurity-advisory.png",
        imageAlt: "Analyst monitoring security systems across multiple screens",
    },
] as const;

const WhatWeDo = () => {
    return (
        <section id="what-we-do" className="bg-[#092A31] text-white" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div data-aos="fade-up" data-aos-offset="0">
                    <p className="text-xs tracking-[0.18em] text-[#D4C08A] uppercase">
                        Our Advisory Services
                    </p>
                    <h2 className="mt-4 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
                        <span className="block font-display">Our Advisory</span>
                        <span className="block font-display">Services.</span>
                    </h2>
                </div>

                <div className="mt-12 lg:mt-16">
                    {PRACTICES.map((practice, index) => (
                        <article
                            key={practice.number}
                            data-aos="fade-up"
                            data-aos-duration="700"
                            className="relative grid gap-8 border-t border-white/10 py-10 lg:grid-cols-[minmax(200px,260px)_minmax(0,1fr)_minmax(200px,260px)] lg:items-start lg:gap-8 lg:py-12 xl:grid-cols-[320px_minmax(0,1fr)_330px] xl:gap-x-10 xl:py-16"
                        >
                            <span className="pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden>
                                <span
                                    className="practice-border-x absolute top-1/2 flex w-[22%] items-center"
                                    style={{ animationDelay: `${index * 0.8}s` }}
                                >
                                    <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                    <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                </span>
                            </span>
                            <div>
                                <p className="text-sm text-[#D4C08A]">{practice.number}</p>
                                <h3 className="mt-3 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[2.35rem]">
                                    <span className="block font-display">{practice.title[0]}</span>
                                    <span className="block font-display">{practice.title[1]}</span>
                                </h3>
                            </div>

                            <div>
                                <p className="max-w-[404px] text-sm leading-relaxed text-white/60">
                                    {practice.body}
                                </p>
                                <ul className="mt-8 grid w-full max-w-[588px] gap-x-8 gap-y-5 sm:grid-cols-2">
                                    {practice.items.map((item) => (
                                        <li
                                            key={item}
                                            className="flex gap-3 text-sm leading-snug font-medium text-white"
                                        >
                                            <span
                                                className="mt-[0.55em] h-px w-3.5 shrink-0 bg-white/45"
                                                aria-hidden
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl lg:justify-self-end">
                                <Image
                                    src={practice.image}
                                    alt={practice.imageAlt}
                                    fill
                                    sizes="(min-width: 1280px) 330px, (min-width: 1024px) 260px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                        </article>
                    ))}
                    <div className="relative border-t border-white/10" aria-hidden>
                        <span className="pointer-events-none absolute inset-x-0 top-0 h-px">
                            <span
                                className="practice-border-x absolute top-1/2 flex w-[22%] items-center"
                                style={{ animationDelay: `${PRACTICES.length * 0.8}s` }}
                            >
                                <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                            </span>
                        </span>
                    </div>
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
