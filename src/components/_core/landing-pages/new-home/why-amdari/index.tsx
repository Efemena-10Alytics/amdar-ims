import { BarChart3, Sparkles, Target, type LucideIcon } from "lucide-react";

const NodesIcon = ({ className }: { className?: string; strokeWidth?: number }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="8" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="16.2" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

const REASONS: {
    number: string;
    title: string;
    body: string;
    icon: LucideIcon | typeof NodesIcon;
}[] = [
    {
        number: "1",
        title: "Access to Experienced Consultants",
        body: "Connect with professionals who understand the technical and business demands of your industry.",
        icon: Target,
    },
    {
        number: "2",
        title: "Multidisciplinary Expertise",
        body: "Access data, product, engineering and cybersecurity capabilities through one consulting partner.",
        icon: NodesIcon,
    },
    {
        number: "3",
        title: "Industry-Relevant Solutions",
        body: "We understand that a healthcare challenge is different from a fintech or construction challenge. Our approach considers your sector and operating environment.",
        icon: Sparkles,
    },
    {
        number: "4",
        title: "Flexible Engagement Models",
        body: "Access the expertise you need through advisory engagements, project delivery or embedded consulting.",
        icon: BarChart3,
    },
    {
        number: "5",
        title: "Business-Focused Delivery",
        body: "Our work is focused on practical solutions, measurable improvements and outcomes that matter to your organisation.",
        icon: Target,
    },
];

const Line = ({ className = "", delay = "0s" }: { className?: string; delay?: string }) => (
    <div className={`relative mx-6 h-px sm:mx-8 ${className}`} aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 overflow-hidden">
            <span
                className="why-border-x absolute top-1/2 flex w-[22%] items-center"
                style={{ animationDelay: delay }}
            >
                <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
            </span>
        </div>
    </div>
);

const Reason = ({
    number,
    title,
    body,
    icon: Icon,
}: (typeof REASONS)[number]) => (
    <article className="px-6 py-7 sm:px-8 sm:py-8">
        <p className="flex items-center gap-2 text-[#D7E38A]">
            <span className="text-xs tracking-[0.04em]">({number})</span>
            <Icon className="size-5" strokeWidth={1.6} />
        </p>
        <h3 className="mt-4 max-w-[16rem] font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-white">
            {title}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{body}</p>
    </article>
);

const WhyAmdari = () => {
    const [first, second, ...rest] = REASONS;

    return (
        <section className="bg-white">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div
                    data-aos="fade-up"
                    className="overflow-hidden rounded-[28px] bg-[#0F4652] text-white"
                >
                    <div className="grid lg:grid-cols-3">
                        <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
                            <p className="text-xs tracking-[0.16em] text-[#C9B896] uppercase">
                                Why Amdari consulting?
                            </p>
                            <h2 className="mt-5 max-w-sm font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[2.2rem]">
                                Specialist Expertise. Connected to Your Business Needs.
                            </h2>
                        </div>
                        <div className="lg:hidden">
                            <Line />
                        </div>
                        <div>
                            <Reason {...first} />
                        </div>
                        <div className="lg:hidden">
                            <Line delay="0.8s" />
                        </div>
                        <div>
                            <Reason {...second} />
                        </div>
                        <div className="col-span-full">
                            <Line className="lg:mx-10" delay="1.6s" />
                        </div>
                        {rest.map((reason, index) => (
                            <div key={reason.number}>
                                <Reason {...reason} />
                                {index < rest.length - 1 && (
                                    <Line className="lg:hidden" delay={`${(index + 3) * 0.8}s`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes why-border-x {
                    from { transform: translate(-120%, -50%); }
                    to { transform: translate(520%, -50%); }
                }
                .why-border-x {
                    animation: why-border-x 4.8s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .why-border-x {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default WhyAmdari;
