import Image from "next/image";

const AboutAmdari = () => {
    return (
        <section id="about-amdari" className="bg-[#FBF6EA] text-[#092A31]" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto grid w-full max-w-400 items-center gap-10 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
                <div data-aos="fade-right" data-aos-duration="700" className="relative">
                    <div className="relative overflow-hidden rounded-[28px]">
                        <Image
                            src="/images/pngs/new-home/about-photos.png"
                            alt="Consultant presenting charts and research on a whiteboard"
                            width={560}
                            height={620}
                            sizes="(min-width: 1024px) 46vw, 100vw"
                            className="h-auto w-full object-cover"
                        />
                    </div>
                    <aside className="absolute right-3 bottom-4 max-w-[16.5rem] rounded-[22px] bg-[#092A31] px-5 py-5 text-white sm:right-4 sm:bottom-6 sm:max-w-[18.5rem] sm:px-6 sm:py-6 lg:-right-8 lg:max-w-[20rem]">
                        <p className="font-display text-lg leading-snug font-semibold tracking-[-0.02em] sm:text-xl">
                            Our goal is simple: help ambitious businesses solve meaningful problems and
                            build for what comes next.
                        </p>
                    </aside>
                </div>

                <div data-aos="fade-left" data-aos-duration="700" className="lg:pl-4">
                    <p className="text-xs tracking-[0.18em] text-[#B0893E] uppercase">About Amdari</p>
                    <h2 className="mt-4 max-w-md font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl lg:text-[52px]">
                        Expertise for the Business You&apos;re Building.
                    </h2>
                    <div className="mt-8 max-w-xl space-y-5 text-sm leading-relaxed text-[#5C675F] sm:text-[15px]">
                        <p>
                            Startups face complex decisions at every stage of growth: how to improve
                            operations, where to invest, how to use data effectively, how to deliver
                            critical projects and how to manage emerging risks.
                        </p>
                        <p>
                            Amdari brings together business, data and cybersecurity expertise to help
                            startups address these challenges with clarity and confidence.
                        </p>
                        <p>
                            We focus on understanding the problem, identifying the right approach and
                            delivering practical solutions aligned with your business objectives.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutAmdari;
