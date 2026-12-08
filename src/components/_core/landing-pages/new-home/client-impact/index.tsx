import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUpText, type CountPart } from "../hero/count-up";

const CASE_STUDIES_HREF = "/project-showcase";

const imageSrc = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const STATS: { parts: readonly CountPart[]; detail: string }[] = [
    { parts: [{ value: 80, suffix: "+" }], detail: "specialist consultants" },
    { parts: [{ value: 580, suffix: "+" }], detail: "startups & SMEs advised" },
    { parts: [{ value: 6 }], detail: "countries in our network" },
    { parts: [{ value: 7, suffix: "+ yrs" }], detail: "average consultant experience" },
];

const CASES: {
    badge: string;
    parts: readonly CountPart[];
    detail: string;
    image: string;
    imageAlt: string;
}[] = [
    {
        badge: "Fintech · Data & AI",
        parts: [{ value: 70, suffix: "%" }],
        detail: "less time on monthly reporting",
        image: imageSrc("FINTECH · DATA & AI.png"),
        imageAlt: "Analyst reviewing financial charts on a desktop monitor",
    },
    {
        badge: "SaaS · Cybersecurity",
        parts: [{ text: "SOC 2" }],
        detail: "audit-ready in 4 months, with AI-automated evidence",
        image: imageSrc("SAAS · CYBERSECURITY.png"),
        imageAlt: "Team reviewing security documents together",
    },
    {
        badge: "Healthtech · Product",
        parts: [{ value: 12, suffix: " weeks" }],
        detail: "from idea to launched MVP",
        image: imageSrc("HEALTHTECH · PRODUCT.png"),
        imageAlt: "Product team in discussion around a table",
    },
    {
        badge: "Logistics · Data & AI",
        parts: [{ value: 40, suffix: " hrs/wk" }],
        detail: "of manual work automated",
        image: imageSrc("LOGISTICS · DATA & AI.png"),
        imageAlt: "Warehouse operator scanning a package",
    },
];

const ClientImpact = () => {
    return (
        <section className="bg-white text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div data-aos="fade-up" className="max-w-3xl">
                        <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                            Client impact
                        </p>
                        <h2 className="mt-4 font-display text-[1.85rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[60px]">
                            <span className="block font-display">Real problems.</span>
                            <span className="block font-display">Measurable outcomes.</span>
                        </h2>
                    </div>
                    <Link
                        href={CASE_STUDIES_HREF}
                        data-aos="fade-up"
                        data-aos-delay="120"
                        className="inline-flex items-center gap-1.5 text-sm text-[#156374] underline transition-opacity hover:opacity-70"
                    >
                        View all case studies
                        <ArrowRight className="size-4" />
                    </Link>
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

                <div
                    data-aos="fade-up"
                    data-aos-delay="160"
                    className="mt-10 grid overflow-hidden rounded-[28px] sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
                >
                    {CASES.map((item) => (
                        <article key={item.badge} className="group relative min-h-110">
                            <Image
                                src={item.image}
                                alt={item.imageAlt}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                                className="absolute inset-0 bg-linear-to-t from-[#041C22] via-[#092A31]/55 to-[#092A31]/20"
                                aria-hidden
                            />
                            <div className="relative flex h-full min-h-110 flex-col justify-between p-5 sm:p-6">
                                <span className="w-fit rounded-full border border-white/30 bg-black/25 px-3 py-1 text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                                    {item.badge}
                                </span>
                                <div>
                                    <CountUpText
                                        parts={item.parts}
                                        className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
                                    />
                                    <p className="mt-1 max-w-[16rem] text-sm leading-snug text-white/80">
                                        {item.detail}
                                    </p>
                                    <Link
                                        href={CASE_STUDIES_HREF}
                                        className="mt-4 inline-flex items-center gap-1.5 text-sm text-white transition-opacity hover:opacity-70"
                                    >
                                        Read the case study
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClientImpact;
