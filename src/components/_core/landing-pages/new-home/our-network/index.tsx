import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BECOME_PARTNER_HREF = "/business-partners#become-a-partner";

const photoSrc = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const PLACES = [
    { label: "Canada", top: "16%", left: "40%" },
    { label: "United States", top: "40%", left: "34%" },
    { label: "Ireland", top: "26%", left: "58%" },
    { label: "United Kingdom", top: "24%", left: "64%" },
    { label: "Nigeria", top: "52%", left: "64%" },
    { label: "Kenya", top: "56%", left: "74%" },
    { label: "South Africa", top: "76%", left: "46%" },
] as const;

const PHOTOS = [
    {
        src: photoSrc("data sci..png"),
        label: "Data scientist · London",
        alt: "Data scientist working on a laptop",
        className: "z-[1] w-40 sm:w-48",
        imageClassName: "h-36 sm:h-48",
    },
    {
        src: photoSrc("process.png"),
        label: "Product lead · Toronto",
        alt: "Hands sketching a process on paper",
        className: "z-[1] w-32 sm:w-40 sm:-mr-6",
        imageClassName: "h-28 sm:h-36",
    },
    {
        src: photoSrc("security analyst.png"),
        label: "Security analyst · Lagos",
        alt: "Security analyst working across multiple monitors",
        className: "z-[2] w-40 sm:w-48",
        imageClassName: "h-36 sm:h-48",
    },
    {
        src: photoSrc("ml eng..png"),
        label: "ML engineer · Nairobi",
        alt: "Machine learning engineer at a workstation",
        className: "z-[2] w-32 sm:w-36",
        imageClassName: "h-28 sm:h-36",
    },
    {
        src: photoSrc("GRC specialist.png"),
        label: "GRC specialist · Dublin",
        alt: "GRC specialist reviewing code on a monitor",
        className: "z-[1] w-40 sm:ml-4 sm:w-48",
        imageClassName: "h-36 sm:h-48",
    },
] as const;

const ROLES = [
    "Data Analytics and Business Intelligence",
    "Data Science and Machine Learning",
    "Data Engineering",
    "Software and Cloud Engineering",
    "Business Analysis",
    "Product and Project Management",
    "Cybersecurity and SOC",
    "Governance, Risk and Compliance",
    "Ethical Hacking and Penetration Testing",
    "Application and Cloud Security",
] as const;

const OurNetwork = () => {
    return (
        <section className="bg-white text-[#092A31]">
            <div className="mx-auto w-full max-w-400 px-4 py-16 text-left sm:py-20 min-[601px]:text-center xl:px-16 lg:py-24">
                <div data-aos="fade-up" className="min-[601px]:hidden">
                    <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                        The people behind the solutions
                    </p>
                    <h2 className="mt-3 max-w-sm font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em]">
                        <span className="block font-display">The Right Expertise</span>
                        <span className="block font-display">Makes All the</span>
                        <span className="block font-display">Difference.</span>
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5E6A78]">
                        We connect organisations with experienced professionals who bring the technical
                        capabilities, industry knowledge and practical experience required to solve complex
                        business challenges.
                    </p>
                </div>
                <div data-aos="fade-up" className="hidden min-[601px]:block">
                    <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">Our network</p>
                    <h2 className="mx-auto mt-4 max-w-3xl font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[52px]">
                        <span className="block font-display">A global bench of specialists,</span>
                        <span className="block font-display">matched to your problem.</span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#5E6A78] sm:text-base">
                        Consultants from banks, hospitals, SaaS scale-ups, energy companies and
                        security operations centres, across seven countries.
                    </p>
                </div>

                <div className="relative mx-auto mt-8 w-full max-w-6xl lg:mt-4">
                    <div className="relative mx-auto w-full max-w-155">
                        <Image
                            src="/images/svgs/home-dec-2026/Globe.svg"
                            alt="Dotted map marking Amdari's consultant network"
                            width={600}
                            height={600}
                            unoptimized
                            className="h-auto w-full"
                        />
                        {PLACES.map((place) => (
                            <span
                                key={place.label}
                                className="absolute flex -translate-y-1/2 items-center gap-1.5"
                                style={{ top: place.top, left: place.left }}
                            >
                                <span className="size-2 shrink-0 rounded-full bg-[#E6B325] shadow-[0_0_0_4px_rgba(230,179,37,0.18)]" />
                                <span className="hidden rounded-full bg-white/90 px-2 py-0.5 text-[11px] whitespace-nowrap text-[#5E6A78] shadow-sm min-[601px]:inline">
                                    {place.label}
                                </span>
                            </span>
                        ))}
                    </div>

                    <div className="relative z-10 -mt-14 hidden items-center justify-center gap-3 min-[601px]:flex sm:-mt-20 sm:gap-5 lg:-mt-28">
                        {PHOTOS.map((photo) => (
                            <article
                                key={photo.label}
                                className={`relative shrink-0 ${photo.className}`}
                            >
                                <div className="relative overflow-hidden rounded-[22px] shadow-[0_14px_32px_rgba(9,42,49,0.14)]">
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={277}
                                        height={340}
                                        className={`w-full origin-center scale-[1.22] object-cover ${photo.imageClassName}`}
                                    />
                                    <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white px-2 py-0.5 text-[10px] text-[#3D4C52] shadow-sm sm:text-[11px]">
                                        {photo.label}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="-mx-4 mt-2 flex gap-3 overflow-x-auto px-4 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] min-[601px]:hidden [&::-webkit-scrollbar]:hidden">
                        {PHOTOS.map((photo) => (
                            <article key={photo.label} className="w-[10.25rem] shrink-0">
                                <div className="relative overflow-hidden rounded-[22px]">
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={277}
                                        height={340}
                                        className="aspect-[4/3] w-full object-cover"
                                    />
                                    <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white px-2 py-0.5 text-[10px] text-[#3D4C52] shadow-sm">
                                        {photo.label}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="min-[601px]:hidden">
                    <p className="mt-8 max-w-[15rem] text-xs leading-relaxed tracking-[0.14em] text-[#8E7449] uppercase">
                        Our consultant network includes specialists across
                    </p>
                    <ul className="mt-4 flex flex-col gap-2">
                        {ROLES.map((role) => (
                            <li
                                key={role}
                                className="rounded-full bg-[#F3F6F7] px-4 py-2.5 text-left text-sm text-[#3E4C54]"
                            >
                                {role}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm leading-relaxed text-[#5E6A78]">
                        Whether you need one specialist or a multidisciplinary team, we help you access
                        the right expertise for your requirements.
                    </p>
                </div>

                <p className="mt-12 hidden text-xs tracking-[0.16em] text-[#8E7449] uppercase min-[601px]:block">
                    Who you&apos;ll work with
                </p>
                <ul className="mx-auto mt-5 hidden max-w-3xl flex-wrap justify-center gap-2 min-[601px]:flex">
                    {ROLES.map((role) => (
                        <li
                            key={role}
                            className="rounded-full bg-[#F3F6F7] px-3.5 py-1.5 text-sm text-[#5E6A78]"
                        >
                            {role}
                        </li>
                    ))}
                </ul>

                <Link
                    href={BECOME_PARTNER_HREF}
                    className="mt-8 hidden items-center gap-2 rounded-xl bg-[#12343C] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85 min-[601px]:inline-flex"
                >
                    Meet the right specialist
                    <ArrowRight className="size-4" />
                </Link>
            </div>
        </section>
    );
};

export default OurNetwork;
