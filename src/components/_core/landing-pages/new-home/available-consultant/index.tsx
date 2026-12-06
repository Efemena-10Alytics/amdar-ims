import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CONTACT_HREF = "/contact";

const CONSULTANTS = [
    {
        role: "Data Scientist · London",
        panel: "bg-linear-to-b from-[#0F5562] to-[#1C7A86]",
        captionClass: "text-white/70",
    },
    {
        role: "Product Lead · Toronto",
        panel: "bg-linear-to-b from-[#E7D3A4] to-[#C6A15F]",
        captionClass: "text-[#5C4A32]/75",
    },
    {
        role: "Security Analyst · Lagos",
        panel: "bg-linear-to-b from-[#3C909C] to-[#145866]",
        captionClass: "text-white/70",
    },
    {
        role: "GRC Specialist · Dublin",
        panel: "bg-linear-to-b from-[#314656] to-[#7A93A3]",
        captionClass: "text-white/70",
    },
] as const;

const AvailableConsultant = () => {
    return (
        <section className="bg-white text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 text-center sm:py-20 xl:px-16 lg:py-24">
                <div data-aos="fade-up">
                    <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                        Available consultants
                    </p>
                    <h2 className="mt-4 font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
                        Meet Some of Our Consultants
                    </h2>
                </div>

                <div className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                    {CONSULTANTS.map((consultant, index) => (
                        <article
                            key={consultant.role}
                            data-aos="fade-up"
                            data-aos-delay={80 + index * 70}
                            className="flex flex-col overflow-hidden rounded-[24px] bg-[#F7F3EA]"
                        >
                            <div className={`relative aspect-[5/4] ${consultant.panel}`}>
                                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] text-[#12343C]">
                                    <span className="size-1.5 rounded-full bg-[#3DDC84]" aria-hidden />
                                    Available for hire
                                </span>
                                <p className={`absolute bottom-3 left-3 text-[11px] ${consultant.captionClass}`}>
                                    Photo · consultant headshot
                                </p>
                            </div>
                            <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
                                <h3 className="text-base font-semibold">[Consultant name]</h3>
                                <p className="mt-1 text-sm text-[#8E7449]">{consultant.role}</p>
                                <p className="mt-3 text-sm leading-relaxed text-[#5E6A78]">
                                    Short bio · 1–2 lines on experience, sectors and the problems they
                                    solve. DRAFT
                                </p>
                                <Link
                                    href={CONTACT_HREF}
                                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#156374] transition-opacity hover:opacity-70"
                                >
                                    Hire this consultant
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <Link
                    href={CONTACT_HREF}
                    className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#12343C] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85"
                >
                    Speak to a Consultant
                    <ArrowRight className="size-4" />
                </Link>
            </div>
        </section>
    );
};

export default AvailableConsultant;
