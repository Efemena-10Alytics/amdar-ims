import Image from "next/image";
import Link from "next/link";
import { CountUpText, type CountPart } from "./count-up";
import { ArrowRightThin } from "../../home/svg";

const JOIN_HREF = "/auth/sign-in";
const CONSULT_HREF = "/contact";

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
                    className="flex items-center justify-between pt-4 text-xs tracking-[0.16em] text-amdari-yellow uppercase sm:pt-4"
                >
                    <p>Technology &amp; Business Consulting | UK · US · Canada</p>
                    <p className="hidden lg:block">UK · US · Canada</p>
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
                            <span className="absolute -left-4 bottom-[0.15em] hidden text-lg text-[#FFE082] lg:block" aria-hidden>
                                +
                            </span>
                            <h1 className="font-display text-[1.7rem] leading-[1.02] font-semibold tracking-[-0.03em] text-[#FBF2E9] sm:text-[2rem] lg:text-[82px] lg:leading-[0.92] 2xl:text-[92px]">
                                <span className="block font-display">
                                    Senior Tech Expertise
                                    <span className="lg:hidden font-display"> for</span>
                                </span>
                                <span className="block font-display">
                                    <span className="hidden lg:inline font-display">for </span>
                                    Companies That
                                </span>
                                <span className="relative block font-display">
                                    Intend to Scale.
                                </span>
                            </h1>
                            <span className="absolute right-0 bottom-1 hidden text-lg text-[#FFE082] lg:block" aria-hidden>
                                +
                            </span>
                        </div>

                        <div className="mt-6 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                        <div data-aos="fade-up" data-aos-delay="200" data-aos-offset="0" className="order-2 min-[601px]:order-1">
                            <Link
                                href={CONSULT_HREF}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFE082] px-5 py-3 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A] min-[601px]:hidden"
                            >
                                Speak to a Consultant
                                <ArrowRightThin className="h-auto w-4" />
                            </Link>
                            <div className="hidden items-center gap-2 min-[601px]:flex">
                                <Link
                                    href={JOIN_HREF}
                                    className="inline-flex h-12 items-center rounded bg-[#FFE082] px-5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                                >
                                    Join the consulting team
                                </Link>
                                <Link
                                    href={JOIN_HREF}
                                    aria-label="Join the consulting team"
                                    className="inline-flex size-12 items-center justify-center rounded bg-[#FFE082] text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                                >
                                    <ArrowRightThin />
                                </Link>
                            </div>
                            <Link
                                href="/internship"
                                className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-white/80 px-5 py-3 text-sm text-white transition-colors hover:bg-white hover:text-[#092A31] min-[601px]:hidden"
                            >
                                Explore What We Do
                            </Link>
                            <Link
                                href="/internship"
                                className="mt-4 hidden w-fit text-sm text-white/90 transition-opacity hover:opacity-70 min-[601px]:block"
                            >
                                Explore What We Do
                            </Link>
                        </div>

                        <div className="order-1 max-w-2xl space-y-4 text-sm leading-relaxed text-white/80 min-[601px]:order-2 lg:text-[15px]">
                            <p
                                data-aos="fade-up"
                                data-aos-delay="160"
                                data-aos-offset="0"
                                className="text-white"
                            >
                                The right expertise. The right solution. Real business impact.
                            </p>
                            <p data-aos="fade-up" data-aos-delay="280" data-aos-offset="0">
                                We connect startups, SMEs and growing organisations across the UK, US and
                                Canada with experienced technology and business consultants who solve complex
                                challenges, improve operations and help businesses grow.
                            </p>
                            <p data-aos="fade-up" data-aos-delay="400" data-aos-offset="0">
                                From data and AI to product development and cybersecurity, we bring the right
                                expertise to the problems that matter to your business.
                            </p>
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
