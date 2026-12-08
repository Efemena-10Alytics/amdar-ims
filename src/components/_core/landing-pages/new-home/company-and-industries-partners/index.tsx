import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const CONTACT_HREF = "/contact";
const BECOME_PARTNER_HREF = "/business-partners#become-a-partner";

const STEPS = [
    {
        number: "01",
        title: "Identify a Business Challenge",
        body: "Your organisation shares a relevant business problem, operational gap or opportunity that could benefit from additional technical and analytical input.",
    },
    {
        number: "02",
        title: "Define the Project",
        body: "Together, we establish the project scope, expected deliverables, relevant skills and appropriate boundaries for the work.",
    },
    {
        number: "03",
        title: "Match With the Right Talent",
        body: "Amdari identifies suitable interns across Data, Cybersecurity, Business Analysis, Product Management and other relevant disciplines.",
    },
    {
        number: "04",
        title: "Collaborate on Solutions",
        body: "Interns work on the agreed business challenge under structured guidance, mentorship and appropriate supervision.",
    },
    {
        number: "05",
        title: "Review the Outcome",
        body: "Your organisation has the opportunity to review the work, provide feedback and explore the value of the solutions developed.",
    },
] as const;

const REASONS = [
    "Gain additional perspectives on business and operational challenges",
    "Explore innovative approaches to business problems",
    "Build relationships with a growing network of technology professionals",
    "Contribute to developing globally competitive technology professionals",
    "Engage with emerging talent across relevant technical disciplines",
    "Support practical industry learning and workforce development",
] as const;

const INDUSTRIES = [
    "Healthcare",
    "Fintech",
    "Construction & Infrastructure",
    "Technology",
    "Energy",
    "Supply Chain",
    "Professional Services",
] as const;

const CompanyAndIndustriesPartners = () => {
    return (
        <section className="bg-[#146F7C] text-white">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div data-aos="fade-up" className="max-w-3xl">
                    <p className="text-xs tracking-[0.16em] text-[#E4C56A] uppercase">
                        For organisations and industry partners
                    </p>
                    <h2 className="mt-4 font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[52px]">
                        Have a Business Challenge? Let&apos;s Put the Right Talent to Work on It.
                    </h2>
                    <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-white/80 sm:text-base">
                        <p>
                            Businesses need innovative solutions. Amdari provides tech professionals to
                            apply their skills to real industry challenges.
                        </p>
                        <p>
                            Whether you are a startup, healthcare organisation, fintech company,
                            construction business or established enterprise, your organisation can partner
                            with us to turn real business challenges into valuable learning and innovation
                            opportunities.
                        </p>
                    </div>
                </div>

                <div className="mt-14">
                    <p className="text-xs tracking-[0.16em] text-[#E4C56A] uppercase">
                        How the partnership works
                    </p>
                    <div className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                        {STEPS.map((step, index) => (
                            <article
                                key={step.number}
                                data-aos="fade-up"
                                data-aos-delay={60 + index * 50}
                                className="relative border-t border-[#E6C56A]/70 pt-4"
                            >
                                {index % 2 === 0 ? (
                                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden>
                                        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 overflow-hidden">
                                            <span
                                                className="partner-border-x absolute top-1/2 flex w-[22%] items-center"
                                                style={{ animationDelay: `${(index / 2) * 0.7}s` }}
                                            >
                                                <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                                <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                            </span>
                                        </span>
                                    </span>
                                ) : null}
                                <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#E8C97A]">
                                    {step.number}
                                </p>
                                <h3 className="mt-3 max-w-[12rem] text-base leading-snug font-semibold">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-white/75">{step.body}</p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.8fr)]">
                    <div
                        data-aos="fade-up"
                        className="rounded-[24px] bg-[#0C5560] px-5 py-6 sm:px-7 sm:py-7"
                    >
                        <p className="text-xs tracking-[0.14em] text-[#E4C56A] uppercase">
                            Why partner with Amdari?
                        </p>
                        <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                            {REASONS.map((reason) => (
                                <li key={reason} className="flex gap-2.5 text-sm leading-snug text-white/90">
                                    <Check className="mt-0.5 size-4 shrink-0 text-[#E8C97A]" aria-hidden />
                                    {reason}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div
                        data-aos="fade-up"
                        data-aos-delay="80"
                        className="rounded-[24px] bg-[#0C5560] px-5 py-6 sm:px-7 sm:py-7"
                    >
                        <p className="text-xs tracking-[0.14em] text-[#E4C56A] uppercase">
                            Partner industries
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {INDUSTRIES.map((industry) => (
                                <li
                                    key={industry}
                                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white"
                                >
                                    {industry}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                            href={BECOME_PARTNER_HREF}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFE082] px-5 py-2.5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                        >
                            Become an Industry Partner
                            <ArrowRight className="size-4" />
                        </Link>
                        <Link
                            href={CONTACT_HREF}
                            className="inline-flex items-center justify-center rounded-full border border-white/80 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white hover:text-[#12343C]"
                        >
                            Submit a Business Challenge
                        </Link>
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed text-white/75 lg:text-right">
                        Your business challenge could become the next opportunity to develop talent and
                        create meaningful impact.
                    </p>
                </div>
            </div>
            <style>{`
                @keyframes partner-border-x {
                    from { transform: translate(-120%, -50%); }
                    to { transform: translate(520%, -50%); }
                }
                .partner-border-x {
                    animation: partner-border-x 4.8s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .partner-border-x {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default CompanyAndIndustriesPartners;
