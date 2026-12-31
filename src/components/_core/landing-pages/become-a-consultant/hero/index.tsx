import Image from "next/image";
import Link from "next/link";

const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";
const PROGRAMME_HREF = "/internship";

const HIGHLIGHTS = [
    "16 weeks",
    "9 career paths",
    "AI-enabled consulting",
    "Expert guidance",
    "Career support",
] as const;

const Hero = () => {
    return (
        <section className="relative -mt-20 bg-[#FCF5EB] text-[#0B2327] lg:-mt-25">
            <div className="mx-auto w-full max-w-400 px-4 pt-32 pb-10 sm:pt-36 sm:pb-14 xl:px-16 lg:pt-45">
                <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
                    <p
                        data-aos="fade-down"
                        data-aos-duration="700"
                        data-aos-offset="0"
                        className="text-[11px] font-medium tracking-[0.18em] text-[#8A7A58] uppercase sm:text-xs"
                    >
                        16-week AI-enabled Associate Consultant Programme
                    </p>

                    <h1
                        data-aos="fade-up"
                        data-aos-duration="800"
                        data-aos-delay="60"
                        data-aos-offset="0"
                        className="mt-5 max-w-5xl font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#0B2327] sm:text-5xl lg:text-[52px] lg:leading-[1.05] xl:text-[58px]"
                    >
                        You Have the Skills. Now Build the
                        <br className="hidden lg:block" /> Experience That Gets You Hired.
                    </h1>

                    <p
                        data-aos="fade-up"
                        data-aos-delay="140"
                        data-aos-offset="0"
                        className="mt-5 max-w-3xl text-base leading-relaxed text-[#9C9277] sm:text-lg"
                    >
                        Are you struggling to turn your skills and qualifications into job
                        opportunities because you lack relevant work experience?
                    </p>

                    <p
                        data-aos="fade-up"
                        data-aos-delay="200"
                        data-aos-offset="0"
                        className="mt-4 max-w-3xl text-sm leading-relaxed text-[#6B5F47] sm:text-[15px]"
                    >
                        Become an Associate Consultant with Amdari. Gain industry-relevant
                        experience, work on AI-powered business projects and receive
                        personalised career guidance to help you secure your next role.
                    </p>

                    <div
                        data-aos="fade-up"
                        data-aos-delay="260"
                        data-aos-offset="0"
                        className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
                    >
                        <a
                            href={CAREER_COACH_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                        >
                            Speak to a Career Coach
                        </a>
                        <Link
                            href={PROGRAMME_HREF}
                            className="inline-flex h-12 items-center justify-center rounded-lg border border-[#156374] bg-transparent px-6 text-sm font-medium text-[#156374] transition-colors hover:bg-[#156374]/5"
                        >
                            Explore the Programme
                        </Link>
                    </div>

                    <ul
                        data-aos="fade-up"
                        data-aos-delay="320"
                        data-aos-offset="0"
                        className="mt-8 flex flex-wrap items-center justify-center gap-y-2 text-sm font-medium text-[#33545B]"
                    >
                        {HIGHLIGHTS.map((item, index) => (
                            <li key={item} className="flex items-center">
                                {index > 0 ? (
                                    <span
                                        className="mx-3 hidden h-4 w-px bg-[#D9CBB3] sm:mx-4 sm:block"
                                        aria-hidden
                                    />
                                ) : null}
                                <span className="px-2 sm:px-0">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="180"
                    data-aos-offset="0"
                    className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 md:gap-5"
                >
                    <div className="relative aspect-4/3 overflow-hidden rounded-[22px]">
                        <Image
                            src="/images/pngs/become-a-consultant/whiteboard-session.png"
                            alt="Consultants mapping a project on a whiteboard"
                            fill
                            sizes="(min-width: 768px) 33vw, 100vw"
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="flex aspect-4/3 items-center justify-center rounded-[22px] border border-dashed border-[#D4C08A] bg-white px-6 text-center">
                        <p className="text-sm text-[#8A7A58]">Project artefact · to add</p>
                    </div>

                    <div className="relative aspect-4/3 overflow-hidden rounded-[22px]">
                        <Image
                            src="/images/pngs/become-a-consultant/team-workshop.png"
                            alt="Team workshop with a consultant presenting to colleagues"
                            fill
                            sizes="(min-width: 768px) 33vw, 100vw"
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                <p className="mt-6 text-center text-sm text-[#8A7348] sm:text-[15px]">
                    For professionals building their careers in the UK, Canada and the
                    United States.
                </p>

                <div className="mt-10 border-t border-[#E6D9C4] pt-8 sm:mt-12">
                    <p className="text-center text-sm text-[#6B7A78]">
                        Companies who have hired our Consultants
                    </p>
                    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {Array.from({ length: 6 }, (_, index) => (
                            <li
                                key={index}
                                className="flex h-[72px] items-center justify-center rounded-xl border border-dashed border-[#D4C08A] bg-white px-3 text-center text-xs text-[#8A7A58]"
                            >
                                Employer logo · to add
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Hero;
