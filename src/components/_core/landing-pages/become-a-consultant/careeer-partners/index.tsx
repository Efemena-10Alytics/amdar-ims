import Image from "next/image";

const CAREER_COACH_HREF =
    "https://calendly.com/efemena-amdari/1-1-career-strategy-session";

const STEPS = [
    {
        number: "01",
        title: "A clear career direction from day one",
        body: "Start with a career conversation and a readiness assessment. Identify your strengths, experience gaps and target roles, then build a plan that connects your consulting discipline to your career ambitions.",
    },
    {
        number: "02",
        title: "Specialist guidance throughout your consulting experience",
        body: "Work through business challenges with access to experienced specialists, technical reviews, mentorship, live case discussions and peer accountability. Get feedback on your work, improve your deliverables and develop the judgement to solve problems more independently.",
    },
    {
        number: "03",
        title: "AI-enabled experience that reflects the modern workplace",
        body: "Learn to use modern AI tools as part of your actual workflow: analyse information, build models, design processes, plan delivery, investigate risks and review evidence. Your specialists help you validate AI outputs, protect sensitive information and remain accountable for the quality of your work.",
    },
    {
        number: "04",
        title: "A portfolio that makes your experience visible",
        body: "Build reviewed project deliverables and a consulting portfolio you can confidently discuss in an interview. Develop the ability to explain the business problem, your contribution, the tools you used and the decisions behind your recommendations. Eligible participants can receive an Associate Consultant reference or company-specific recommendation in line with programme policy.",
    },
    {
        number: "05",
        title: "A stronger professional profile and interview confidence",
        body: "Translate your project experience into a stronger CV and LinkedIn profile. Prepare for interviews through practical coaching, mock interviews and feedback, so you can communicate your capabilities with confidence rather than simply list technologies.",
    },
    {
        number: "06",
        title: "Job-search guidance and continued career support",
        body: "Work with our employability team to identify suitable opportunities, improve your application strategy, build professional connections and maintain momentum through the Job Sprint and interview preparation. As you progress, use coaching and feedback to refine your approach and prepare for the next opportunity.",
    },
] as const;

const CareerPartners = () => {
    return (
        <section id="career-partner" className="bg-white text-[#141F23]">
            <div className="mx-auto grid w-full max-w-400 gap-12 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-12 lg:py-24 xl:gap-16">
                <div data-aos="fade-right" data-aos-duration="700">
                    <h2 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#141F23] sm:text-[40px] lg:text-[36px] xl:text-[42px]">
                        Not Just Experience.
                        <br className="hidden min-[1440px]:block" /> A Career Partner That Helps
                        <br className="hidden min-[1440px]:block" /> You Move Forward.
                    </h2>
                    <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#6D6E70] sm:text-[15px]">
                        Getting a job takes more than technical knowledge. It takes
                        relevant experience, a strong professional profile, confidence in
                        interviews, an effective job-search strategy and someone to help
                        you work through the challenges along the way.
                    </p>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6D6E70] sm:text-[15px]">
                        That is what Amdari brings together. Our goal is not simply to
                        help you complete a programme. It is to help you move closer to
                        the role and offer you want.
                    </p>
                    <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[22px] sm:mt-10">
                        <Image
                            src="/images/pngs/become-a-consultant/career-partner-analysis.png"
                            alt="Consultant reviewing charts and a dashboard during analysis"
                            fill
                            sizes="(min-width: 1024px) 42vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>

                <div data-aos="fade-left" data-aos-duration="700">
                    <ol className="relative">
                        <span
                            className="absolute top-4 bottom-4 left-[15px] w-px bg-[#E6DCC8] sm:left-[17px]"
                            aria-hidden
                        />
                        {STEPS.map((step, index) => {
                            const active = index === 0;
                            return (
                                <li
                                    key={step.number}
                                    className="relative flex gap-4 pb-8 last:pb-0 sm:gap-5"
                                >
                                    <span
                                        className={`relative z-10 mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-medium sm:size-9 sm:text-xs ${
                                            active
                                                ? "bg-[#156374] text-white"
                                                : "border border-[#D4C08A] bg-white text-[#8E7449]"
                                        }`}
                                    >
                                        {step.number}
                                    </span>
                                    <div className="min-w-0 pt-0.5">
                                        <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.02em] text-[#141F23] sm:text-[22px]">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#6D6E70] sm:text-[15px]">
                                            {step.body}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="mt-8 rounded-[22px] bg-[#FBF6EA] px-6 py-6 sm:mt-10 sm:ml-14 sm:px-8 sm:py-7">
                        <p className="text-sm leading-relaxed text-[#6D6E70] sm:text-[15px]">
                            Your journey does not have to end at your final project
                            presentation. Our aim is to support your transition from
                            experience to employment, with continued career guidance in
                            line with your programme&apos;s support terms. Your career
                            coach can explain the support available after completion and
                            any optional managed application services.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed font-medium text-[#141F23] sm:text-[15px]">
                            Think of Amdari as your career partner: someone to help you
                            build the experience, prepare for the opportunities and
                            navigate the steps towards your next role.
                        </p>
                        <a
                            href={CAREER_COACH_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-[#156374] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                        >
                            Speak to a Career Coach
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareerPartners;
