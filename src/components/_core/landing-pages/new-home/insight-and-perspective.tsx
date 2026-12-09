import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const photo = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const FEATURED = {
    title: "How Healthcare Organisations Can Get More Value From Their Data.",
    image: photo("team at a whiteboard.png"),
    imageAlt: "Analyst working at a keyboard in a dim operations room",
    width: 588,
    height: 496,
};

const INSIGHTS = [
    {
        title: "Where AI Can Create Real Operational Value for Growing Businesses.",
        image: photo("analyst reviewing a dashboard.png"),
        imageAlt: "Analyst pointing at a dashboard of charts",
        width: 581,
        height: 211,
    },
    {
        title: "What Fintech Startups Need to Know About Cybersecurity Before Scaling.",
        image: photo("founder at a laptop.png"),
        imageAlt: "Professional looking down in a teal-lit office",
        width: 581,
        height: 185,
    },
] as const;

const InsightAndPerspective = () => {
    return (
        <section id="insights" className="bg-[#092A31] text-white" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div data-aos="fade-up">
                    <p className="text-xs tracking-[0.16em] text-[#E4C56A] uppercase">
                        Insights &amp; Perspectives
                    </p>
                    <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                        <h2 className="max-w-3xl font-display text-[1.85rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[52px]">
                            <span className="block font-display">Ideas and Insights for Businesses</span>
                            <span className="block font-display">Building What&apos;s Next.</span>
                        </h2>
                        {/* <Link
                            href="/blog"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#FFE082] px-5 py-2.5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A] lg:mt-2"
                        >
                            Explore All Insights
                            <ArrowRight className="size-4" />
                        </Link> */}
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70">
                        Explore perspectives on technology, business transformation, AI,
                        cybersecurity, data and the changing needs of modern industries.
                    </p>
                </div>

                <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-6">
                    <article data-aos="fade-up" data-aos-delay="80">
                        <Image
                            src={FEATURED.image}
                            alt={FEATURED.imageAlt}
                            width={FEATURED.width}
                            height={FEATURED.height}
                            sizes="(min-width: 1024px) 46vw, 100vw"
                            className="h-auto w-full"
                        />
                        <h3 className="mt-4 max-w-md font-display text-xl leading-snug font-medium tracking-[-0.02em] sm:text-[1.35rem]">
                            {FEATURED.title}
                        </h3>
                    </article>

                    <div className="flex flex-col gap-8 lg:gap-6">
                        {INSIGHTS.map((insight, index) => (
                            <article
                                key={insight.title}
                                data-aos="fade-up"
                                data-aos-delay={140 + index * 80}
                            >
                                <Image
                                    src={insight.image}
                                    alt={insight.imageAlt}
                                    width={insight.width}
                                    height={insight.height}
                                    sizes="(min-width: 1024px) 46vw, 100vw"
                                    className="h-auto w-full"
                                />
                                <h3 className="mt-4 max-w-md font-display text-xl leading-snug font-medium tracking-[-0.02em] sm:text-[1.35rem]">
                                    {insight.title}
                                </h3>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InsightAndPerspective;
