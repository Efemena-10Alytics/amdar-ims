import { Sparkles, Target, type LucideIcon } from "lucide-react";

const NodesIcon = ({ className }: { className?: string; strokeWidth?: number }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="6.4" r="2.85" stroke="currentColor" strokeWidth="1.55" />
        <circle cx="6.5" cy="16.6" r="2.85" stroke="currentColor" strokeWidth="1.55" />
        <circle cx="17.5" cy="16.6" r="2.85" stroke="currentColor" strokeWidth="1.55" />
    </svg>
);

const ChartIcon = ({ className }: { className?: string; strokeWidth?: number }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M3.6 19.5h16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7.1 19.5v-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M11.7 19.5v-6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M16.3 19.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path
            d="M5.2 12.4c2.8-.8 5.4-2.8 7.8-6.1 1-1.4 2.2-2.5 3.6-3.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
        />
        <path
            d="M13.6 2.8h5v4.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const REASONS: {
    number: string;
    title: string;
    body: string;
    bodyClassName?: string;
    icon: LucideIcon | typeof NodesIcon;
}[] = [
    {
        number: "1",
        title: "Multidisciplinary Expertise",
        body: "Business transformation, data intelligence and cybersecurity under one consulting brand.",
        icon: Target,
    },
    {
        number: "2",
        title: "Practical Problem-Solving",
        body: "Solutions shaped around real business needs and operational realities.",
        icon: NodesIcon,
    },
    {
        number: "3",
        title: "Technology-Enabled Thinking",
        body: "Applying data, AI and technology where they can create meaningful business value.",
        icon: Sparkles,
    },
    {
        number: "4",
        title: "Structured Execution",
        body: "Clear scope, defined deliverables and agreed measures of success.",
        icon: ChartIcon,
    },
    {
        number: "5",
        title: "Startup-Focused",
        body: "Understanding the demands, constraints and ambitions of growing businesses.",
        bodyClassName: "max-w-[20.5rem]",
        icon: Target,
    },
    {
        number: "6",
        title: "Cross-Market Perspective",
        body: "Supporting startups across the UK, US and Canada.",
        icon: NodesIcon,
    },
];

const Line = () => (
    <div className="mx-6 h-px bg-[#2C5E68] sm:mx-10 lg:mx-14" aria-hidden />
);

const Reason = ({
    number,
    title,
    body,
    bodyClassName = "max-w-[18rem]",
    icon: Icon,
}: (typeof REASONS)[number]) => (
    <article className="px-6 py-9 sm:px-10 lg:px-0 lg:py-12">
        <p className="flex items-center gap-2.5 text-[#D4C08A]">
            <span className="text-xs tracking-[0.04em]">({number})</span>
            <Icon className="size-6" strokeWidth={1.6} />
        </p>
        <h3 className="mt-5 max-w-[17rem] text-[1.15rem] leading-snug font-medium tracking-[-0.02em] text-white sm:text-xl">
            {title}
        </h3>
        <p className={`mt-3 text-sm leading-relaxed text-[#A9BFC4] ${bodyClassName}`}>{body}</p>
    </article>
);

const WhyAmdari = () => {
    const firstRow = REASONS.slice(0, 3);
    const secondRow = REASONS.slice(3);

    return (
        <section className="bg-white">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div
                    data-aos="fade-up"
                    className="overflow-hidden rounded-[24px] bg-[#0F4652] text-white"
                >
                    <div className="px-6 pt-10 pb-10 sm:px-10 sm:pt-12 sm:pb-12 lg:px-14 lg:pt-14 lg:pb-14">
                        <p className="text-[11px] tracking-[0.18em] text-[#D4C08A] uppercase">
                            Why Amdari?
                        </p>
                        <h2 className="mt-4 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[2.15rem] lg:text-[2.5rem]">
                            <span className="block font-display">Specialist Expertise.</span>
                            <span className="block font-display">A Business-First Approach.</span>
                        </h2>
                    </div>

                    <Line />

                    <div className="grid lg:grid-cols-3 lg:gap-x-12 lg:px-14">
                        {firstRow.map((reason, index) => (
                            <div key={reason.number}>
                                <Reason {...reason} />
                                {index < firstRow.length - 1 && (
                                    <div className="lg:hidden">
                                        <Line />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <Line />

                    <div className="grid pb-2 lg:grid-cols-3 lg:gap-x-12 lg:px-14 lg:pb-4">
                        {secondRow.map((reason, index) => (
                            <div key={reason.number}>
                                <Reason {...reason} />
                                {index < secondRow.length - 1 && (
                                    <div className="lg:hidden">
                                        <Line />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyAmdari;
