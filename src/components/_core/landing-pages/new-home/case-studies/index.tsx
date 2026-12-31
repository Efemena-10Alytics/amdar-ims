import Image from "next/image";
import Link from "next/link";
import { ArrowRightThin } from "../../home/svg";

const CASE_STUDIES = [
    {
        number: "01",
        id: "bottom-line-impact",
        title: "Unlocking $4.5 Million in Bottom-Line Impact",
        body: "How a technology-focused engagement explored AI and data-driven opportunities to improve productivity, streamline operations and unlock business value.",
        image: "/images/pngs/new-home/case-studies/01.png",
        imageAlt: "Analyst reviewing charts on a monitor while taking notes",
    },
    {
        number: "02",
        id: "avoidable-discharges",
        title: "Reducing Avoidable Hospital Discharge Delays by 18%",
        body: "How healthcare operations analysis and patient-flow insights helped address discharge bottlenecks and improve service efficiency.",
        image: "/images/pngs/new-home/case-studies/02.png",
        imageAlt: "Healthcare professional reviewing notes on a tablet",
    },
    {
        number: "03",
        id: "carbon-footprint",
        title: "Turning Carbon Accounting Into a Commercial Opportunity",
        body: "How carbon-footprint analysis and sustainability insights connected environmental performance with potential business value.",
        image: "/images/pngs/new-home/case-studies/03.png",
        imageAlt: "Operations team in safety gear reviewing an industrial site",
    },
    {
        number: "04",
        id: "cyber-threats",
        title: "Responding to Cyber Threats 62% Faster",
        body: "How security telemetry consolidation and automated alert triage helped improve threat-response efficiency.",
        image: "/images/pngs/new-home/case-studies/04.png",
        imageAlt: "Security analyst monitoring code and dashboards across two screens",
    },
] as const;

const CaseStudies = () => {
    return (
        <section id="case-studies" className="bg-white text-[#092A31]" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
                    <div data-aos="fade-up" data-aos-offset="0">
                        <p className="text-xs tracking-[0.18em] text-[#8E7449] uppercase">Case Studies</p>
                        <h2 className="mt-4 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl lg:text-[52px]">
                            <span className="block font-display">Real Problems.</span>
                            <span className="block font-display">Meaningful Work.</span>
                            <span className="block font-display">Measurable Impact.</span>
                        </h2>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="80" data-aos-offset="0" className="lg:pt-8">
                        <p className="max-w-md text-sm leading-relaxed text-[#6B7280] sm:text-[15px]">
                            Explore how Amdari applies business analysis, data, technology and
                            cybersecurity expertise to complex challenges across industries. Our case
                            studies examine the problem, the approach, the work delivered and the
                            reported outcomes, demonstrating how structured thinking and practical
                            execution can make a difference.
                        </p>
                        <Link
                            href="/home/project/bottom-line-impact"
                            className="mt-6 inline-flex items-center gap-2 text-sm text-[#1F5C63] transition-opacity hover:opacity-70"
                        >
                            Explore Our Case Studies
                            <ArrowRightThin className="h-auto w-4" />
                        </Link>
                    </div>
                </div>

                <div className="mt-12 grid gap-5 sm:gap-6 lg:mt-16 lg:grid-cols-2">
                    {CASE_STUDIES.map((study, index) => (
                        <Link
                            key={study.id}
                            href={`/home/project/${study.id}`}
                            data-aos="fade-up"
                            data-aos-delay={index * 60}
                            data-aos-duration="700"
                            className="group overflow-hidden rounded-[22px] bg-[#FBF6EA] transition-transform hover:-translate-y-0.5"
                        >
                            <div className="relative aspect-[640/260] overflow-hidden">
                                <Image
                                    src={study.image}
                                    alt={study.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 46vw, 100vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                                <span className="absolute top-4 left-4 flex size-8 items-center justify-center rounded-full bg-white text-[11px] font-medium text-[#092A31] shadow-[0_1px_4px_rgba(9,42,49,0.08)]">
                                    {study.number}
                                </span>
                            </div>
                            <div className="px-5 py-5 sm:px-6 sm:py-6">
                                <h3 className="max-w-[500px] font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-[#092A31] sm:text-[1.35rem]">
                                    {study.title}
                                </h3>
                                <p className="mt-3 max-w-[34rem] text-sm leading-relaxed text-[#6B7280]">
                                    {study.body}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
