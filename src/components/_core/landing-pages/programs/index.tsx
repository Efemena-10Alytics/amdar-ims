"use client";

import Image from "next/image";
import Link from "next/link";
import { useCarriedCheckoutQuery } from "@/features/payment/default-promo";
import { PROGRAMME_DUMMY_IMAGE, PROGRAMMES } from "./data";

const Programmes = () => {
    const { querySuffix } = useCarriedCheckoutQuery();

    return (
        <section className="bg-white text-[#12343C]">
            <div className="mx-auto w-full max-w-400 px-4 py-12 sm:py-16 xl:px-16 lg:py-20">
                <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
                    <h1 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-[#12343C] sm:text-5xl lg:text-[52px]">
                        Choose & Explore A
                        <br />
                        Career Path
                    </h1>
                    <p className="max-w-xl text-sm leading-relaxed text-[#7A868C] sm:text-[15px] lg:justify-self-end lg:text-right">
                        Each program runs for{" "}
                        <span className="font-semibold text-[#12343C]">
                            4 months, with 5 major projects
                        </span>{" "}
                        designed from real business challenges & are portfolio worthy.
                    </p>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
                    {PROGRAMMES.map((programme) => (
                        <article
                            key={programme.code}
                            className="flex h-full flex-col rounded-[20px] bg-[#E7EEF1] p-3 sm:p-4"
                        >
                            <div className="relative aspect-[16/9] overflow-hidden rounded-[14px]">
                                <Image
                                    src={PROGRAMME_DUMMY_IMAGE}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-1 flex-col px-1 pt-4 pb-1 sm:px-2">
                                <p className="inline-flex w-fit rounded-full bg-white px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#156374] uppercase">
                                    {programme.code}
                                </p>
                                <h2 className="mt-3 font-display text-[1.15rem] leading-snug font-semibold tracking-[-0.02em] text-[#12343C] sm:text-[1.25rem]">
                                    {programme.title}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-[#5E6C72]">
                                    {programme.description}
                                </p>

                                <div className="mt-4 border-t border-[#D5E0E4] pt-4">
                                    <p className="text-[12px] font-medium text-[#C4A15A]">
                                        Key technologies:
                                    </p>
                                    <p className="mt-1 text-[13px] leading-relaxed text-[#5E6C72]">
                                        {programme.technologies}
                                    </p>
                                </div>

                                <div className="mt-3">
                                    <p className="text-[12px] font-medium text-[#C4A15A]">
                                        Industries:
                                    </p>
                                    <p className="mt-1 text-[13px] leading-relaxed text-[#5E6C72]">
                                        {programme.industries}
                                    </p>
                                </div>

                                <div className="mt-3">
                                    <p className="text-[12px] font-medium text-[#C4A15A]">
                                        Relevant career roles:
                                    </p>
                                    <p className="mt-1 text-[13px] leading-relaxed text-[#5E6C72]">
                                        {programme.roles}
                                    </p>
                                </div>

                                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                                    <p className="text-[13px] font-medium text-[#12343C]">
                                        4 months (16 weeks)
                                    </p>
                                    <Link
                                        href={`${programme.href}${querySuffix}`}
                                        className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#156374] px-5 text-sm font-medium text-white transition-colors hover:bg-[#0F5160]"
                                    >
                                        Apply Here
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programmes;
