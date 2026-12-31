import Link from "next/link";

const PATH_HREF = "/internship#choose-career-path";

const GAPS = [
    "You know the tools but struggle to explain how you would use them in a real business environment.",
    "You're applying for roles but your CV is not translating your skills into interviews.",
    "You have international experience, but employers in your new market do not fully understand its relevance.",
    "You're working outside your preferred field and want to return to a career that reflects your capabilities.",
    "You want to move into a more senior or specialist role, but need stronger evidence of delivery, collaboration and business impact.",
] as const;

const NextCareerMove = () => {
    return (
        <section className="bg-white text-[#141F23]">
            <div className="mx-auto grid w-full max-w-400 gap-12 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-2 lg:items-start lg:gap-16 lg:py-24">
                <div data-aos="fade-right" data-aos-duration="700">
                    <h2 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#141F23] sm:text-5xl lg:text-[52px]">
                        Your Next Career Move
                        <br className="hidden sm:block" /> Needs More Than
                        <br className="hidden sm:block" /> Another Certificate.
                    </h2>
                    <p className="mt-6 max-w-md text-sm leading-relaxed text-[#6D6E70] sm:text-[15px]">
                        You may have completed a bootcamp, earned certifications or spent
                        years building a career in another industry. Yet the same question
                        keeps coming up: what relevant experience can you demonstrate?
                    </p>
                </div>

                <div data-aos="fade-left" data-aos-duration="700">
                    <ul className="border-t border-[#E8E8EA]">
                        {GAPS.map((gap) => (
                            <li
                                key={gap}
                                className="flex gap-4 border-b border-[#E8E8EA] py-5"
                            >
                                <span
                                    className="mt-0.5 shrink-0 text-lg leading-none text-[#C0B389]"
                                    aria-hidden
                                >
                                    ×
                                </span>
                                <p className="text-sm leading-relaxed text-[#1D2625] sm:text-[15px]">
                                    {gap}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 rounded-[22px] bg-[#FAF1D2] px-6 py-6 sm:px-8 sm:py-7">
                        <p className="text-sm leading-relaxed text-[#5C5648] sm:text-[15px]">
                            The Associate Consultant Programme is designed to help you bridge
                            that gap. Not by starting your education again, but by applying
                            what you know to meaningful business problems, using AI
                            effectively and receiving guidance on how to present your
                            experience to employers.
                        </p>
                        <Link
                            href={PATH_HREF}
                            className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                        >
                            Find My Consulting Path
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NextCareerMove;
