import Image from "next/image";
import { CountUpText, type CountPart } from "./hero/count-up";

const photo = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const STATS: { parts: readonly CountPart[]; detail: string }[] = [
    { parts: [{ value: 80, suffix: "+" }], detail: "specialist consultants" },
    { parts: [{ value: 580, suffix: "+" }], detail: "startups & SMEs advised" },
    { parts: [{ value: 6 }], detail: "countries in our network" },
    { parts: [{ value: 7, suffix: "+ yrs" }], detail: "average consultant experience" },
];

const PROJECTS: {
    badge: string;
    title: string;
    challenge: string;
    expertise: string[];
    image?: string;
    imageAlt?: string;
    placeholder?: string;
    caption?: string;
    wide?: boolean;
}[] = [
    {
        badge: "Project 01 · Healthcare",
        title: "Improving Patient Data Visibility and Reporting.",
        challenge:
            "A growing healthcare provider struggles with fragmented patient information across multiple systems. Management cannot easily access reliable operational reports, identify service bottlenecks or monitor performance.",
        expertise: ["Data Analytics", "Data Engineering", "Business Analysis"],
        image: photo("project 01.png"),
        imageAlt: "Healthcare team meeting around a conference table",
        wide: true,
    },
    {
        badge: "Project 02 · Construction",
        title: "Bringing Visibility to Project Costs and Performance.",
        challenge:
            "A construction company manages multiple projects across different locations. Project managers rely on spreadsheets and manual updates to track costs, contractor performance, materials and delivery timelines.",
        expertise: ["Data Analytics", "Business Analysis", "Project Management"],
        placeholder: "bg-linear-to-br from-[#E4CFA6] via-[#D2B07A] to-[#C6A15F]",
        caption: "Photo · construction site team",
        wide: true,
    },
    {
        badge: "Project 03 · Fintech",
        title: "Improving Fraud Detection and Transaction Monitoring.",
        challenge:
            "A fintech business processes a growing volume of transactions but struggles to identify suspicious patterns quickly. Existing monitoring processes generate too many false alerts and require significant manual investigation.",
        expertise: ["Data Science", "Machine Learning", "Data Engineering", "Cybersecurity"],
        image: photo("project 03.png"),
        imageAlt: "Analyst reviewing market charts beside a laptop",
    },
    {
        badge: "Project 04 · Health Technology",
        title: "Taking a Digital Health Product From Concept to Launch.",
        challenge:
            "A health technology startup has identified a market need but lacks the product strategy, technical capacity and delivery structure to turn its idea into a working product.",
        expertise: ["Product Management", "Business Analysis", "Software Engineering"],
        placeholder: "bg-linear-to-br from-[#1B6D78] via-[#145E6A] to-[#0E4A56]",
        caption: "Photo · product team at a whiteboard",
    },
    {
        badge: "Project 05 · Financial Services",
        title: "Strengthening Security and Compliance Readiness.",
        challenge:
            "A growing financial services business wants to work with larger enterprise clients but needs stronger security controls, documented processes and better evidence of compliance.",
        expertise: ["Cybersecurity", "GRC", "Risk Management"],
        image: photo("project 05.png"),
        imageAlt: "Reader holding a business newspaper",
    },
];

const SeeWhatIsPossible = () => {
    return (
        <section className="bg-white text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div data-aos="fade-up" className="max-w-3xl">
                        <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                            See what is possible
                        </p>
                        <h2 className="mt-4 font-display text-[1.85rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[56px]">
                            <span className="block font-display">Real Business Problems.</span>
                            <span className="block font-display">The Right Expertise.</span>
                            <span className="block font-display">Practical Solutions.</span>
                        </h2>
                    </div>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="120"
                        className="max-w-sm text-sm leading-relaxed text-[#5E6A78] lg:pt-10"
                    >
                        Our work is centred on solving the challenges businesses face every day.
                        Explore examples of the types of projects our consultants can support across
                        different industries.
                    </p>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="80"
                    className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-14 lg:grid-cols-4 lg:gap-0"
                >
                    {STATS.map((stat, index) => (
                        <div
                            key={stat.detail}
                            className={index > 0 ? "lg:border-l lg:border-[#E3E8EA] lg:px-8" : "lg:pr-8"}
                        >
                            <CountUpText
                                parts={stat.parts}
                                className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl"
                            />
                            <p className="mt-2 text-sm text-[#5E6A78]">{stat.detail}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-6">
                    {PROJECTS.map((project, index) => (
                        <article
                            key={project.badge}
                            data-aos="fade-up"
                            data-aos-delay={80 + index * 60}
                            className={`flex flex-col overflow-hidden rounded-xl bg-[#F7F3EA] ${
                                project.wide ? "sm:col-span-1 lg:col-span-3" : "lg:col-span-2"
                            }`}
                        >
                            <div
                                className={`relative overflow-hidden ${
                                    project.wide ? "aspect-[16/9]" : "aspect-[4/3]"
                                } ${project.placeholder ?? ""}`}
                            >
                                {project.image ? (
                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt ?? ""}
                                        fill
                                        sizes={
                                            project.wide
                                                ? "(min-width: 1024px) 46vw, 100vw"
                                                : "(min-width: 1024px) 30vw, 100vw"
                                        }
                                        className="object-cover"
                                    />
                                ) : null}
                                <span className="absolute top-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[10px] tracking-[0.12em] text-[#092A31] uppercase">
                                    {project.badge}
                                </span>
                                {project.caption ? (
                                    <p
                                        className={`absolute bottom-3 left-3 text-[11px] ${
                                            project.badge.includes("Construction")
                                                ? "text-[#5C4A32]/80"
                                                : "text-white/75"
                                        }`}
                                    >
                                        {project.caption}
                                    </p>
                                ) : null}
                            </div>
                            <div className="flex flex-1 flex-col px-4 pt-5 pb-4 sm:px-5 sm:pb-5">
                                <h3 className="font-display text-xl leading-snug font-semibold tracking-[-0.02em] sm:text-[1.35rem]">
                                    {project.title}
                                </h3>
                                <p className="mt-4 text-[11px] tracking-[0.14em] text-[#A68B4B] uppercase">
                                    The challenge
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-[#5E6A78]">
                                    {project.challenge}
                                </p>
                                <p className="mt-5 text-[11px] tracking-[0.14em] text-[#A68B4B] uppercase">
                                    Relevant expertise
                                </p>
                                <ul className="mt-3 flex flex-wrap gap-2.5">
                                    {project.expertise.map((item) => (
                                        <li
                                            key={item}
                                            className="rounded-full bg-[#E4EEF2] px-4 py-1.5 text-[13px] text-[#12343C]"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SeeWhatIsPossible;
