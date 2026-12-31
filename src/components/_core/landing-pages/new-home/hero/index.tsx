import Image from "next/image";
import Link from "next/link";
import { CountUpText, type CountPart } from "./count-up";
import { ArrowRightThin } from "../../home/svg";

const EXPLORE_HREF = "/internship";
const DISCUSS_HREF = "/contact";

const STATS: {
    parts: readonly CountPart[];
    desktopParts?: readonly CountPart[];
    detail: string;
}[] = [
    { parts: [{ value: 70, suffix: "%" }], detail: "less monthly reporting time · Fintech" },
    {
        parts: [{ text: "SOC 2 in " }, { value: 4, suffix: " mo" }],
        desktopParts: [{ text: "SOC 2 in " }, { value: 4, suffix: " months" }],
        detail: "audit-ready · SaaS",
    },
    { parts: [{ value: 12, suffix: " weeks" }], detail: "Idea to launched MVP · HealthTech" },
    { parts: [{ value: 40, suffix: " hrs / week" }], detail: "manual work automated · Logistics" },
];

const Hero = () => {
    return (
        <section className="relative -mt-25 flex flex-col overflow-hidden text-white lg:min-h-dvh">
            <video
                src="/images/pngs/new-home/videos/hero-video.mp4"
                poster="/images/pngs/new-home/office-bg.png"
                autoPlay
                loop
                muted
                playsInline
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[#092A31]/90"
                aria-hidden
            />
            <Image
                src="/images/svgs/home-dec-2026/Glow.png"
                alt=""
                width={800}
                height={720}
                aria-hidden
                className="pointer-events-none absolute top-0 right-0 z-1 h-auto w-[min(72vw,860px)] max-w-none mix-blend-screen select-none"
            />
            <Image
                src="/images/svgs/home-dec-2026/Glow warm.svg"
                alt=""
                width={540}
                height={648}
                aria-hidden
                className="pointer-events-none absolute right-0 bottom-0 z-1 h-auto w-[min(48vw,540px)] max-w-none mix-blend-screen select-none"
            />

            <div className="relative z-10 mx-auto flex w-full max-w-400 flex-col px-4 pt-25 lg:flex-1 xl:px-16">
                <div
                    data-aos="fade-down"
                    data-aos-duration="700"
                    data-aos-offset="0"
                    className="flex flex-col gap-2 pt-4 text-xs tracking-[0.16em] text-amdari-yellow uppercase sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                    <p>Business Transformation · Data &amp; Intelligence · Cybersecurity &amp; Risk</p>
                    <p className="shrink-0">UK · US · Canada</p>
                </div>

                <div className="flex flex-col justify-start py-6 lg:flex-1 lg:justify-center lg:py-4 2xl:py-10">
                    <div>
                        <div
                            data-aos="zoom-in"
                            data-aos-duration="900"
                            data-aos-delay="80"
                            data-aos-offset="0"
                            className="relative"
                        >
                            <h1 className="font-display text-[1.7rem] leading-[1.02] font-semibold tracking-[-0.03em] text-[#FBF2E9] sm:text-[2.15rem] lg:text-[72px] lg:leading-[0.92] xl:text-[118px] 2xl:text-[118px]">
                                <span className="block font-display">
                                    Helping Startups Build,
                                </span>
                                <span className="block font-display">
                                    Prepare and Scale.
                                </span>
                            </h1>
                            <div className="mt-5 hidden items-center justify-between text-lg text-[#FFE082] lg:flex" aria-hidden>
                                <span>+</span>
                                <span>+</span>
                                <span>+</span>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                            <p
                                data-aos="fade-up"
                                data-aos-delay="200"
                                data-aos-offset="0"
                                className="order-1 max-w-xl text-sm leading-relaxed text-white lg:order-2 lg:max-w-md lg:text-[15px]"
                            >
                                Amdari helps startups across the UK, US and Canada navigate complex
                                business challenges through specialist expertise in business
                                transformation, data and intelligence, and cybersecurity and risk.
                            </p>

                            <div data-aos="fade-up" data-aos-delay="280" data-aos-offset="0" className="order-2 lg:order-1">
                                <Link
                                    href={EXPLORE_HREF}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFE082] px-5 py-3 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A] min-[601px]:hidden"
                                >
                                    Explore Our Expertise
                                    <ArrowRightThin className="h-auto w-4" />
                                </Link>
                                <div className="hidden items-center gap-2 min-[601px]:flex">
                                    <Link
                                        href={EXPLORE_HREF}
                                        className="inline-flex h-12 items-center rounded bg-[#FFE082] px-5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                                    >
                                        Explore Our Expertise
                                    </Link>
                                    <Link
                                        href={EXPLORE_HREF}
                                        aria-label="Explore Our Expertise"
                                        className="inline-flex size-12 items-center justify-center rounded bg-[#FFE082] text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                                    >
                                        <ArrowRightThin />
                                    </Link>
                                </div>
                                <Link
                                    href={DISCUSS_HREF}
                                    className="mt-4 inline-flex w-fit text-sm text-white underline underline-offset-4 transition-opacity hover:opacity-70"
                                >
                                    Discuss a Business Challenge
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative z-10">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/20" aria-hidden>
                    <span className="hero-border-x absolute top-1/2 flex w-[22%] items-center">
                        <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                        <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                    </span>
                </div>
                <div className="mx-auto grid w-full max-w-400 grid-cols-2 px-4 lg:grid-cols-4 xl:px-16">
                    {STATS.map((stat, index) => (
                        <div
                            key={stat.detail}
                            className={`relative py-5 ${index > 0 ? "lg:px-6" : "lg:pr-6"} ${
                                index % 2 === 1 ? "max-lg:pl-5" : ""
                            } ${index > 1 ? "max-lg:border-t max-lg:border-white/20" : ""}`}
                        >
                            {index > 0 ? (
                                <span
                                    className={`pointer-events-none absolute inset-y-0 left-0 w-px bg-white/20 ${
                                        index % 2 === 0 ? "hidden lg:block" : ""
                                    }`}
                                    aria-hidden
                                >
                                    <span
                                        className="hero-border-y absolute left-1/2 flex h-2/5 flex-col items-center"
                                        style={{ animationDelay: `${index * 0.55}s` }}
                                    >
                                        <span className="w-px flex-1 bg-linear-to-b from-transparent to-[#FFE082]" />
                                        <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                    </span>
                                </span>
                            ) : null}
                            <CountUpText
                                parts={stat.parts}
                                className={`text-xl font-semibold text-[#FFE082] tabular-nums lg:text-2xl ${
                                    stat.desktopParts ? "lg:hidden" : ""
                                }`}
                            />
                            {stat.desktopParts ? (
                                <CountUpText
                                    parts={stat.desktopParts}
                                    className="hidden text-xl font-semibold text-[#FFE082] tabular-nums lg:block lg:text-2xl"
                                />
                            ) : null}
                            <p
                                data-aos="fade-up"
                                data-aos-delay={120 + index * 90}
                                data-aos-offset="0"
                                className="mt-1 text-xs text-white/70 lg:text-sm"
                            >
                                {stat.detail}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes hero-border-x {
                    from { transform: translate(-120%, -50%); }
                    to { transform: translate(520%, -50%); }
                }
                @keyframes hero-border-y {
                    0% { transform: translate(-50%, -120%); }
                    45%, 100% { transform: translate(-50%, 320%); }
                }
                .hero-border-x {
                    animation: hero-border-x 4.8s linear infinite;
                }
                .hero-border-y {
                    animation: hero-border-y 4.8s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .hero-border-x,
                    .hero-border-y {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
