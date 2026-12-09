import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BECOME_PARTNER_HREF = "/business-partners#become-a-partner";

const STEPS = [
    {
        number: "01",
        title: "Understand Your Challenge",
        body: "We start by understanding your business, the problem you are trying to solve and the outcome you want to achieve.",
        deliverables: ["Stakeholder interviews", "Data & systems audit", "Constraint report"],
        image: "/images/pngs/home-dec-2026/challenge.png",
    },
    {
        number: "02",
        title: "Match You With the Right Expertise",
        body: "We identify and connect you with consultants whose experience, technical capabilities and industry knowledge align with your requirements.",
        deliverables: ["Solution blueprint", "Roadmap & milestones", "Success metrics"],
        image: "/images/pngs/business-testimonial/meeting.jpg",
    },
    {
        number: "03",
        title: "Develop the Solution",
        body: "Our consultants work with your team to define the approach, deliverables, timelines and practical solution.",
        deliverables: ["Weekly demos", "Build & implementation", "QA & security checks"],
        image: "/images/pngs/home-dec-2026/solution.png",
    },
    {
        number: "04",
        title: "Deliver and Improve",
        body: "We support implementation, measure outcomes and help your business get lasting value from the engagement.",
        deliverables: ["Handover & docs", "Team training", "Ongoing support"],
        image: "/images/pngs/home-dec-2026/improve.png",
    },
] as const;

const ENGAGEMENTS = [
    {
        title: "Advisory Engagements",
        badge: "2-4 weeks",
        body: "Access specialist advice, assessments and strategic recommendations to help you make better business and technology decisions.",
        note: "Best when you need clarity fast",
    },
    {
        title: "Project-Based Consulting",
        badge: "Fixed scope",
        body: "Engage experienced consultants to deliver defined projects, from data solutions and product development to cybersecurity implementations.",
        note: "Best when you know what to build",
    },
    {
        title: "Embedded Consultants",
        badge: "Fractional",
        body: "Bring specialist professionals into your team to support ongoing projects, operational needs and technology delivery.",
        note: "Best when you need senior capacity",
    },
] as const;

const ResolveBusinessChallenge = () => {
    return (
        <section className="bg-[#092A31] text-white">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div data-aos="fade-up" className="max-w-3xl">
                        <p className="text-xs tracking-[0.16em] text-[#E4C56A] uppercase">
                            A clearer way to solve business challenges
                        </p>
                        <h2 className="mt-4 font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[52px]">
                            <span className="block font-display">You Bring the Challenge.</span>
                            <span className="block font-display">We Bring the Expertise.</span>
                        </h2>
                    </div>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="120"
                        className="max-w-sm text-sm leading-relaxed text-white/70 lg:pt-10"
                    >
                        We make it easier for businesses to access the specialist expertise they need
                        without the complexity of building every capability internally.
                    </p>
                </div>

                <div className="mt-10 grid gap-0 min-[601px]:mt-14 min-[601px]:gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-0">
                    {STEPS.map((step, index) => (
                        <article
                            key={step.number}
                            data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
                            data-aos-duration="700"
                            data-aos-delay={index * 80}
                            className={
                                index > 0
                                    ? "relative overflow-hidden border-b border-white/15 py-5 last:border-b-0 min-[601px]:border-b-0 min-[601px]:py-0 min-[601px]:pb-24 lg:border-l lg:border-white/10 lg:px-6 lg:pb-28"
                                    : "relative overflow-hidden border-b border-white/15 py-5 last:border-b-0 min-[601px]:border-b-0 min-[601px]:py-0 min-[601px]:pb-24 lg:px-6 lg:pb-28"
                            }
                        >
                            {index > 0 ? (
                                <span
                                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-px lg:block"
                                    aria-hidden
                                >
                                    <span
                                        className="step-border-y absolute left-1/2 flex h-2/5 flex-col items-center"
                                        style={{ animationDelay: `${index * 0.55}s` }}
                                    >
                                        <span className="w-px flex-1 bg-linear-to-b from-transparent to-[#FFE082]" />
                                        <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                    </span>
                                </span>
                            ) : null}
                            <div className="relative z-10 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 min-[601px]:block">
                                <p className="col-start-1 row-span-4 row-start-1 self-start pt-0.5 font-display text-xl leading-none font-semibold tracking-[-0.04em] text-[#E4C56A] min-[601px]:pt-0 min-[601px]:text-6xl sm:text-7xl">
                                    {step.number}
                                </p>
                                <h3 className="col-start-2 row-start-1 text-[15px] leading-snug font-semibold min-[601px]:mt-5 min-[601px]:max-w-56 min-[601px]:text-lg">
                                    {step.title}
                                </h3>
                                <p className="col-start-2 row-start-2 mt-2 text-sm leading-relaxed text-white/65 min-[601px]:mt-3">{step.body}</p>
                                <p className="col-start-2 row-start-3 mt-4 text-[11px] tracking-[0.14em] text-white/40 uppercase min-[601px]:mt-8">
                                    Deliverables · Draft
                                </p>
                                <p className="col-start-2 row-start-4 mt-2 text-sm leading-relaxed text-white/85 min-[601px]:hidden">
                                    {step.deliverables.join(" · ")}
                                </p>
                                <ul className="mt-3 hidden min-[601px]:block">
                                    {step.deliverables.map((item) => (
                                        <li
                                            key={item}
                                            className="border-b border-white/10 py-2.5 text-sm text-white/85"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {"image" in step ? (
                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[68%] min-[601px]:block" aria-hidden>
                                    <Image
                                        src={step.image}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1024px) 320px, 50vw"
                                        className={
                                            step.number === "01"
                                                ? "object-cover object-left"
                                                : "object-cover object-[center_40%]"
                                        }
                                    />
                                    <div className="absolute inset-0 bg-linear-to-b from-[#092A31] from-0% via-[#092A31]/72 via-30% to-[#092A31]/5" />
                                </div>
                            ) : null}
                        </article>
                    ))}
                </div>

                <div
                    data-aos="fade-up"
                    className="mt-14 rounded-[28px] bg-[#0E3A44] px-5 py-7 sm:px-8 lg:mt-16 lg:px-10 lg:py-9"
                >
                    <h3 className="text-xl font-semibold sm:text-2xl">How You Can Engage Us</h3>
                    <div className="mt-6 divide-y divide-white/10">
                        {ENGAGEMENTS.map((engagement, index) => (
                            <div
                                key={engagement.title}
                                className="relative grid gap-4 py-5 lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)_auto] lg:items-center lg:gap-10"
                            >
                                {index > 0 ? (
                                    <span
                                        className="pointer-events-none absolute inset-x-0 top-0 h-px"
                                        aria-hidden
                                    >
                                        <span
                                            className="step-border-x absolute top-1/2 flex w-[22%] items-center"
                                            style={{ animationDelay: `${index * 0.7}s` }}
                                        >
                                            <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#FFE082]" />
                                            <span className="size-2 shrink-0 rounded-full bg-[#FFE082] shadow-[0_0_10px_3px_rgba(255,224,130,0.85)]" />
                                        </span>
                                    </span>
                                ) : null}
                                <div>
                                    <p className="font-semibold">{engagement.title}</p>
                                    <span className="mt-2 inline-flex rounded-full bg-[#1A5560] px-2.5 py-0.5 text-[11px] text-[#D7EEEA]">
                                        {engagement.badge}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm leading-relaxed text-white/75">{engagement.body}</p>
                                    <p className="mt-1 text-xs text-white/45">{engagement.note}</p>
                                </div>
                                <Link
                                    href={BECOME_PARTNER_HREF}
                                    className="inline-flex items-center gap-1.5 text-sm text-[#E4C56A] transition-opacity hover:opacity-70"
                                >
                                    Talk to us
                                    <ArrowRight className="size-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                <Link
                    href={BECOME_PARTNER_HREF}
                    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FFE082] px-5 py-3 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A]"
                >
                    Speak to a Consultant
                    <ArrowRight className="size-4" />
                </Link>
            </div>
            <style>{`
                @keyframes step-border-x {
                    from { transform: translate(-120%, -50%); }
                    to { transform: translate(420%, -50%); }
                }
                @keyframes step-border-y {
                    0% { transform: translate(-50%, -120%); }
                    45%, 100% { transform: translate(-50%, 320%); }
                }
                .step-border-x {
                    animation: step-border-x 4.8s linear infinite;
                }
                .step-border-y {
                    animation: step-border-y 4.8s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .step-border-x,
                    .step-border-y {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
};

export default ResolveBusinessChallenge;
