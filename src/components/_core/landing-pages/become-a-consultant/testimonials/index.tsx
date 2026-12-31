"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const FEATURED = [
    {
        name: "Azuka",
        detail: "Project Management · UK",
        quote:
            'Awesome moral boaster work experience. I\'m still undergoing my work experience session with Amdari, I must say the experience has been nothing but top notch especially the support and mentorship from our coach "Blessing E."',
    },
    {
        name: "Henry",
        detail: "Data Analysis · UK",
        quote:
            "My experience at AMDARI as a data science consultant has been great so far. Working on projects that are in demand and industrial based. Well coordinated. And the staff know the onus is on you if you really want to get work experience and get involve in live projects.",
    },
    {
        name: "Chinedu",
        detail: "Data Science · USA",
        quote:
            "What stands out most is the culture of innovation and collaboration, there's a strong focus on building practical solutions with real-world value. It has been a great place to grow while contributing to work that makes an impact.",
    },
    {
        name: "Japhet",
        detail: "Product design · UK",
        quote:
            "Completing the Amdari Product Design Programme has been an excellent and rewarding experience. I had the opportunity to apply what I was learning to real design challenges, which helped me better understand the product design process",
    },
    {
        name: "Esther",
        detail: "Data Engineering · UK",
        quote:
            "Had a wonderful experience with Amdari team, lots of real world projects to work on, My cordinator was very responsive to all questions and even when I needed reference for my Job, the team were all helpful.",
    },
    {
        name: "Ayotunde",
        detail: "Data Engineer · US",
        quote:
            "Amdari provided me with solid hands-on experience in Data Engineering. Working on real-world scenarios and practical projects helped bridge the gap between theoretical knowledge and actual industry application.",
    },
] as const;

const MORE = [
    {
        name: "Oluseun Akanni",
        detail: "Data Analyst",
        quote:
            "My experience at Amdari has been nothing short of amazing. Honestly, joining this program is one of the best decisions I have made this year. Wish I knew about AMDARI earlier than now. They are very intentional about the growth of every Intern. I highly recommend them.",
    },
    {
        name: "James A.",
        detail: "Data Analyst",
        quote:
            "I signed up with Amdari because of the reviews I saw on social media, and truly when I joined, they really lived up to expectations. The whole company is well structured, highly focused and they are really bombarding us with projects, classes and mentorship meetings. The facilitator of my cohort is really doing a great job, and I don't ever regret joining them.",
    },
    {
        name: "Precious Ijezie",
        detail: "Cybersecurity Consultant",
        quote:
            "It has been a learning and growing experience for me. My confidence is been built with every project done. The experience have been nothing short of amazing for me from handling projects alone, to report writing and to presenting my findings and giving recommendation. The mentorship sessions constantly boost my confidence to succeed in this career path.",
    },
] as const;

const initials = (name: string) =>
    name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const Stars = ({ className = "size-3.5" }: { className?: string }) => (
    <div className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
            <Star
                key={index}
                className={`${className} fill-[#E4C56A] text-[#E4C56A]`}
            />
        ))}
    </div>
);

const Testimonials = () => {
    const [active, setActive] = useState(0);
    const story = FEATURED[active];
    const total = String(FEATURED.length).padStart(2, "0");

    const show = (index: number) => {
        const count = FEATURED.length;
        setActive((index + count) % count);
    };

    return (
        <section id="testimonials" className="scroll-mt-24 bg-[#FEF1C5] text-[#141F23]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
                    <h2 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#141F23] sm:text-5xl lg:text-[48px]">
                        Hear from Professionals Who
                        <br className="hidden sm:block" /> Have Been Where You Are.
                    </h2>
                    <p className="max-w-md text-sm leading-relaxed text-[#6D6E70] sm:text-[15px] lg:justify-self-end">
                        Discover how Amdari professionals have built experience,
                        grown in confidence and taken meaningful steps towards their
                        career goals.
                    </p>
                </div>

                <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[minmax(260px,380px)_minmax(0,1fr)] lg:gap-14">
                    <div className="relative mx-auto w-full max-w-sm lg:mx-0">
                        <div
                            className="absolute top-5 right-0 bottom-0 left-6 rounded-[28px] bg-[#F3D98A]"
                            aria-hidden
                        />
                        <div className="relative mr-6 mb-6 flex aspect-4/5 flex-col justify-end overflow-hidden rounded-[28px] bg-[#156374] px-6 py-6 text-white">
                            <p className="font-display text-6xl leading-none font-semibold tracking-[-0.04em] text-white/90">
                                {initials(story.name)}
                            </p>
                            <div className="mt-6 max-w-[16.5rem] rounded-2xl bg-white px-4 py-3 text-[#141F23] shadow-[0_10px_30px_rgba(9,42,49,0.12)]">
                                <p className="text-sm font-semibold">{story.name}</p>
                                <p className="mt-0.5 text-xs text-[#6D6E70] sm:text-sm">
                                    {story.detail}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <Stars className="size-4" />
                        <p
                            className="mt-3 font-display text-6xl leading-none text-[#E0B24A]"
                            aria-hidden
                        >
                            “
                        </p>
                        <blockquote
                            key={story.name}
                            className="mt-2 max-w-2xl font-display text-[1.45rem] leading-[1.22] font-semibold tracking-[-0.03em] text-[#141F23] sm:text-[1.85rem] lg:text-[32px]"
                        >
                            {story.quote}
                        </blockquote>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                                <p className="text-[13px] tracking-[0.04em] text-[#9AA3A8]">
                                    <span className="text-[#5C6B72]">
                                        {String(active + 1).padStart(2, "0")}
                                    </span>
                                    <span className="px-1">/</span>
                                    {total}
                                </p>
                                <div className="flex items-center gap-[5px]">
                                    {FEATURED.map((item, index) => (
                                        <button
                                            key={item.name}
                                            type="button"
                                            aria-label={`Show testimonial from ${item.name}`}
                                            aria-current={index === active ? "true" : undefined}
                                            onClick={() => show(index)}
                                            className={
                                                index === active
                                                    ? "h-[3px] w-7 rounded-[1px] bg-[#12343C]"
                                                    : "h-[3px] w-3.5 rounded-[1px] bg-[#E4C56A]"
                                            }
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    aria-label="Previous testimonial"
                                    onClick={() => show(active - 1)}
                                    className="flex size-11 items-center justify-center rounded-full border border-[#12343C] text-[#12343C] transition-colors hover:bg-[#12343C] hover:text-white"
                                >
                                    <ArrowLeft className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next testimonial"
                                    onClick={() => show(active + 1)}
                                    className="flex size-11 items-center justify-center rounded-full bg-[#12343C] text-white transition-opacity hover:opacity-80"
                                >
                                    <ArrowRight className="size-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {MORE.map((item) => (
                        <article
                            key={item.name}
                            className="flex flex-col rounded-[22px] bg-white p-5 sm:p-6"
                        >
                            <Stars />
                            <p className="mt-4 text-sm leading-relaxed text-[#1C3A42]">
                                {item.quote}
                            </p>
                            <div className="mt-6 flex items-center gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E7F3F5] text-xs font-semibold text-[#156374]">
                                    {initials(item.name)}
                                </span>
                                <p className="text-sm text-[#6D6E70]">
                                    {item.name} · {item.detail}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <Link
                    href="/testimonial"
                    className="mt-8 inline-flex text-sm font-medium text-[#156374] underline underline-offset-4"
                >
                    Explore More Success Stories →
                </Link>
            </div>
        </section>
    );
};

export default Testimonials;
