const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";

const BACKGROUNDS = [
    {
        number: "01",
        title: "The trained professional",
        body: "You've learned data, technology, project management or cybersecurity through a course, degree or certification and need to demonstrate practical experience.",
    },
    {
        number: "02",
        title: "The career switcher",
        body: "You bring experience from healthcare, finance, operations, administration, engineering or another field. Build on that knowledge as you transition into a relevant technology discipline.",
    },
    {
        number: "03",
        title: "The internationally experienced professional",
        body: "You've worked in another country or market. Develop examples of your work that you can explain in the context of UK, Canadian or US employers.",
    },
    {
        number: "04",
        title: "The ambitious professional",
        body: "You're already in a related role but want to take on more complex projects, develop AI-enabled capabilities or prepare for your next move.",
    },
] as const;

const Background = () => {
    return (
        <section id="background" className="scroll-mt-24 bg-[#FBF5EC] text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <h2
                    data-aos="fade-up"
                    className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl lg:text-[52px]"
                >
                    Your Background Is an Advantage.
                    <br className="hidden sm:block" /> Let&apos;s Build on It.
                </h2>

                <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
                    {BACKGROUNDS.map((item, index) => (
                        <article
                            key={item.number}
                            data-aos="fade-up"
                            data-aos-delay={index * 80}
                            className="flex h-full flex-col rounded-[20px] bg-white px-5 py-6 sm:px-6 sm:py-7"
                        >
                            <p className="text-sm font-medium tracking-[0.04em] text-[#E1B770]">
                                {item.number}
                            </p>
                            <h3 className="mt-4 font-display text-lg leading-snug font-semibold tracking-[-0.02em] text-[#28444B] sm:text-[19px]">
                                {item.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-[#7F8896]">
                                {item.body}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                    <p className="max-w-2xl text-sm leading-relaxed text-[#757C86] sm:text-[15px]">
                        Relevant training, technical foundations or professional
                        experience are expected. If you are starting from scratch, your
                        coach can help you explore Entry Point by Amdari.
                    </p>
                    <a
                        href={CAREER_COACH_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                    >
                        Speak to a Career Coach
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Background;
