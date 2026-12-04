"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const STORIES = [
    {
        name: "Azuka, UK",
        role: "Project Management",
        quote:
            'Awesome moral boaster work experience. I\'m still undergoing my work experience session with Amdari, I must say the experience has been nothing but top notch especially the support and mentorship from our coach "Blessing E."',
        image: "/images/pngs/new-home/impact-1.png",
    },
    {
        name: "Henry, UK",
        role: "Data Analysis",
        quote:
            "My experience at AMDARI as a data science consultant has been great so far. Working on projects that are in demand and industrial based. Well coordinated. And the staff know the onus is on you if you really want to get work experience and get involve in live projects.",
    },
    {
        name: "Chinedu, USA",
        role: "Data Science",
        quote:
            "What stands out most is the culture of innovation and collaboration, there's a strong focus on building practical solutions with real-world value. It has been a great place to grow while contributing to work that makes an impact.",
        image: "/images/pngs/new-home/impact-2.png",
    },
    {
        name: "Japhet, UK",
        role: "Product design",
        quote:
            "Completing the Amdari Product Design Programme has been an excellent and rewarding experience. I had the opportunity to apply what I was learning to real design challenges, which helped me better understand the product design process",
    },
    {
        name: "Esther, UK",
        role: "Data Engineering",
        quote:
            "Had a wonderful experience with Amdari team, lots of real world projects to work on, My cordinator was very responsive to all questions and even when I needed reference for my Job, the team were all helpful.",
        image: "/images/pngs/new-home/imapact-3.png",
    },
    {
        name: "Ayotunde, US",
        role: "Data Engineer",
        quote:
            "Amdari provided me with solid hands-on experience in Data Engineering. Working on real-world scenarios and practical projects helped bridge the gap between theoretical knowledge and actual industry application.",
    },
] as const;

const FEATURED = STORIES.filter((story) => "image" in story);
const MORE = STORIES.filter((story) => !("image" in story));

const splitName = (name: string) => {
    const [person, location] = name.split(",").map((part) => part.trim());
    return { person, location };
};

const Stars = () => (
    <div className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} className="size-3.5 fill-[#E4C56A] text-[#E4C56A]" />
        ))}
    </div>
);

const Testimonial = () => {
    const [active, setActive] = useState(0);
    const story = FEATURED[active];
    const { person, location } = splitName(story.name);
    const total = String(FEATURED.length).padStart(2, "0");

    const show = (index: number) => {
        const count = FEATURED.length;
        setActive((index + count) % count);
    };

    return (
        <section className="bg-[#FBF4DC] text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 sm:py-20 xl:px-16 lg:py-24">
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] lg:gap-16">
                    <div className="relative mx-auto w-full max-w-md lg:mx-0">
                        <div
                            className="absolute top-5 right-0 bottom-0 left-7 rounded-[28px] bg-[#F3D98A]"
                            aria-hidden
                        />
                        <div className="relative mr-7 mb-7 overflow-hidden rounded-[28px]">
                            <Image
                                key={story.image}
                                src={story.image ?? ""}
                                alt={`Portrait of ${person}`}
                                width={640}
                                height={800}
                                className="aspect-4/5 w-full object-cover"
                            />
                        </div>
                        <div className="absolute bottom-10 left-3 max-w-[16rem] rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_rgba(9,42,49,0.12)]">
                            <p className="font-semibold">{person}</p>
                            <p className="mt-0.5 text-sm text-[#5E6A78]">
                                {story.role}
                                {location ? ` · ${location}` : ""}
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                            What clients say
                        </p>
                        <div className="mt-3">
                            <Stars />
                        </div>
                        <p className="mt-4 font-display text-7xl leading-none text-[#E4C56A]" aria-hidden>
                            “
                        </p>
                        <blockquote
                            key={story.name}
                            className="testimonial-quote font-display text-[1.85rem] leading-[1.12] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
                        >
                            {story.quote}
                        </blockquote>
                        <div className="mt-8 h-px bg-[#E4C56A]/70" />
                        <div className="mt-6 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                                <p className="text-[13px] tracking-[0.04em] text-[#9AA3A8]">
                                    <span className="text-[#5C6B72]">
                                        {String(active + 1).padStart(2, "0")}
                                    </span>
                                    <span className="px-1">/</span>
                                    {total}
                                </p>
                                <div className="flex items-center gap-[5px]" aria-hidden>
                                    {FEATURED.map((item, index) => (
                                        <span
                                            key={item.name}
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
                                    className="flex size-11 items-center justify-center rounded-full border border-[#092A31] text-[#092A31] transition-colors hover:bg-[#092A31] hover:text-white"
                                >
                                    <ArrowLeft className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next testimonial"
                                    onClick={() => show(active + 1)}
                                    className="flex size-11 items-center justify-center rounded-full bg-[#092A31] text-white transition-opacity hover:opacity-80"
                                >
                                    <ArrowRight className="size-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="mt-16 text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                    More from our clients
                </p>
                <div className="mt-5 grid gap-4 lg:grid-cols-3">
                    {MORE.map((item) => {
                        const author = splitName(item.name);
                        return (
                            <article
                                key={item.name}
                                className="flex flex-col rounded-[24px] bg-white p-6"
                            >
                                <Stars />
                                <p className="mt-4 text-sm leading-relaxed text-[#1C3A42]">
                                    “{item.quote}”
                                </p>
                                <div className="mt-6 flex items-center gap-3">
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E7F3F5] text-sm font-semibold text-[#156374]">
                                        {author.person.charAt(0)}
                                    </span>
                                    <p className="text-sm text-[#5E6A78]">
                                        {item.role}
                                        {author.location ? ` · ${author.location}` : ""}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
            <style>{`
                .testimonial-quote {
                    animation: testimonial-quote 0.45s ease;
                }
                @keyframes testimonial-quote {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: none; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .testimonial-quote { animation: none; }
                }
            `}</style>
        </section>
    );
};

export default Testimonial;
