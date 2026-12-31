import Image from "next/image";
import Link from "next/link";
import { ArrowRightThin } from "../../home/svg";

const FEATURED = {
    image: "/images/pngs/new-home/inside-amdari/Mapping%20business%20processes.png",
    imageAlt: "Hand annotating a printed process map with notes and diagrams",
} as const;

const TILES = [
    {
        image: "/images/pngs/new-home/inside-amdari/mpd.png",
        imageAlt: "Consultant presenting project charts on a whiteboard",
        caption: "Managing project delivery",
    },
    {
        image: "/images/pngs/new-home/inside-amdari/bdp.png",
        imageAlt: "Engineer building data pipelines across a laptop and monitor",
        caption: "Building data pipelines",
    },
    {
        image: "/images/pngs/new-home/inside-amdari/dal.png",
        imageAlt: "Digital illustration of an AI-enabled humanoid interface",
        caption: "Developing AI-enabled solutions",
    },
    {
        image: "/images/pngs/new-home/inside-amdari/acr.png",
        imageAlt: "Security analyst reviewing systems in a dim operations room",
        caption: "Assessing cybersecurity risks",
    },
] as const;

const Caption = ({
    children,
    className = "",
}: {
    children: string;
    className?: string;
}) => (
    <span
        className={`absolute bottom-3 left-1/2 z-1 w-max max-w-[calc(100%-1rem)] -translate-x-1/2 rounded-full bg-white px-2.5 py-1.5 text-center text-[10px] leading-tight font-medium text-[#092A31] shadow-[0_1px_4px_rgba(9,42,49,0.08)] sm:whitespace-nowrap sm:px-3 sm:text-xs sm:leading-none ${className}`}
    >
        {children}
    </span>
);

const InsideAmdari = () => {
    return (
        <section
            id="inside-amdari"
            className="bg-[#FBF6EA] text-[#092A31]"
            style={{ scrollMarginTop: 100 }}
        >
            <div className="mx-auto grid w-full max-w-400 items-center gap-10 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:gap-12 lg:py-24 xl:gap-16">
                <div data-aos="fade-up" data-aos-offset="0">
                    <p className="text-xs tracking-[0.18em] text-[#8E7449] uppercase">
                        Inside Amdari Consulting
                    </p>
                    <h2 className="mt-4 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl lg:text-[52px]">
                        <span className="block font-display">The Thinking</span>
                        <span className="block font-display">Behind the</span>
                        <span className="block font-display">Solutions.</span>
                    </h2>
                    <p className="mt-6 max-w-md text-sm leading-relaxed text-[#5F5E5A] sm:text-[15px]">
                        Explore how we approach complex business and technology
                        challenges—from mapping business processes and managing project
                        delivery to building data pipelines, developing AI-enabled solutions
                        and assessing cybersecurity risks.
                    </p>
                    <Link
                        href="/about"
                        className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-[#156475] px-5 text-sm font-medium text-white transition-opacity hover:opacity-85"
                    >
                        Explore Inside Amdari
                        <ArrowRightThin className="h-auto w-4" />
                    </Link>
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-delay="80"
                    data-aos-duration="700"
                    className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:grid-rows-2 lg:gap-3.5"
                >
                    <figure className="relative col-span-2 aspect-[3/4] overflow-hidden rounded-[18px] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:h-full">
                        <Image
                            src={FEATURED.image}
                            alt={FEATURED.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 22vw, 100vw"
                            className="object-cover object-center"
                        />
                        <Caption className="lg:hidden">Mapping business processes</Caption>
                    </figure>

                    {TILES.map((tile) => (
                        <figure
                            key={tile.caption}
                            className="relative aspect-[256/310] overflow-hidden rounded-[18px]"
                        >
                            <Image
                                src={tile.image}
                                alt={tile.imageAlt}
                                fill
                                sizes="(min-width: 1024px) 22vw, 50vw"
                                className="object-cover"
                            />
                            <Caption>{tile.caption}</Caption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InsideAmdari;
