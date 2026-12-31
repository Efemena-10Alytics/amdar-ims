import Image from "next/image";
import Link from "next/link";

const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";
const PROGRAMME_HREF = "/internship";

const SpeakToCareerCoach = () => {
    return (
        <section
            id="speak-to-career-coach"
            className="scroll-mt-24 bg-[#FBF5EC] text-white"
        >
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div
                    data-aos="fade-up"
                    className="overflow-hidden rounded-[28px] bg-[#092A31] px-6 py-8 sm:px-10 sm:py-10 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:items-center lg:gap-10 lg:px-12 lg:py-12"
                >
                    <div>
                        <h2 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[48px]">
                            Your Next Career Move
                            <br className="hidden sm:block" /> Starts with a Conversation.
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#8EA8AE] sm:text-[15px]">
                            Build the experience employers want to see, develop the
                            AI-enabled expertise modern businesses need and get the career
                            guidance to take your next step with confidence.
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <a
                                href={CAREER_COACH_HREF}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FFE082] px-6 text-sm font-medium text-[#092A31] transition-colors hover:bg-[#F6D56A]"
                            >
                                Speak to a Career Coach
                            </a>
                            <Link
                                href={PROGRAMME_HREF}
                                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/70 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
                            >
                                Explore the Programme
                            </Link>
                        </div>

                        <p className="mt-6 text-sm font-medium text-[#FFE082] sm:text-[15px]">
                            One career goal. The right experience. Support to move forward.
                        </p>
                    </div>

                    <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-[20px] lg:mt-0 lg:aspect-[5/4]">
                        <Image
                            src="/images/pngs/become-a-consultant/team-workshop.png"
                            alt="Consultant presenting to a team around a meeting table"
                            fill
                            sizes="(min-width: 1024px) 42vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpeakToCareerCoach;
