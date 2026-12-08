"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const CONTACT_HREF = "/contact";

const dec = (filename: string) =>
    `/images/pngs/home-dec-2026/${encodeURIComponent(filename)}`;

const SECTORS = [
    {
        title: "Financial Services & Fintech",
        detail: "Risk, fraud analytics, compliance and scalable operations.",
        image: dec("FINTECH · DATA & AI.png"),
        alt: "Analyst reviewing financial charts across a desk",
    },
    {
        title: "Healthcare & Health Tech",
        detail: "Patient flow, clinical analytics and data protection.",
        image: dec("HEALTHTECH · PRODUCT.png"),
        alt: "Healthcare team meeting around a table",
    },
    {
        title: "Technology & SaaS",
        detail: "Product delivery, data platforms and enterprise-ready security.",
        image: "/images/pngs/new-home/the-impact/project-2.png",
        alt: "Product team collaborating around a laptop",
    },
    {
        title: "Supply Chain & Logistics",
        detail: "Forecasting, visibility and operational efficiency.",
        image: dec("LOGISTICS · DATA & AI.png"),
        alt: "Warehouse team checking a shipment",
    },
    {
        title: "Energy & Utilities",
        detail: "Asset performance, maintenance planning and operational security.",
        image: dec("data-&-AI.png"),
        alt: "Operator reviewing performance dashboards on a laptop",
    },
    {
        title: "Construction & Infrastructure",
        detail: "Project controls, cost visibility and delivery workflows.",
        image: "/images/pngs/new-home/the-impact/project-3.png",
        alt: "Project team reviewing plans and charts",
    },
    {
        title: "Manufacturing",
        detail: "Production data, quality analytics and process automation.",
        image: "/images/pngs/new-home/the-impact/project-1.png",
        alt: "Operations team working through a process on a whiteboard",
    },
    {
        title: "Telecommunications",
        detail: "Network performance, service data and customer operations.",
        image: dec("cybersecurity-advisory.png"),
        alt: "Specialist monitoring live systems across multiple screens",
    },
    {
        title: "Education",
        detail: "Learner insight, campus operations and secure digital platforms.",
        image: "/images/pngs/business-testimonial/collab.jpg",
        alt: "Team working together around a meeting table",
    },
    {
        title: "Retail & E-commerce",
        detail: "Demand forecasting, customer data and conversion operations.",
        image: dec("product-&-AI.png"),
        alt: "Designer reviewing an online product catalogue",
    },
] as const;

const COPIES = [0, 1, 2] as const;
const DWELL_MS = 3400;
const SLIDE_MS = 560;

const mod = (value: number, length: number) => ((value % length) + length) % length;

const Industries = () => {
    const scrollerRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef({
        active: false,
        tracking: false,
        startX: 0,
        startY: 0,
        scrollLeft: 0,
    });
    const animRef = useRef<number | null>(null);
    const timerRef = useRef<number | null>(null);
    const movingRef = useRef(false);
    const pausedRef = useRef(false);
    const syncRef = useRef<() => void>(() => {});
    const slideRef = useRef<(direction: number) => void>(() => {});
    const snapRef = useRef<() => void>(() => {});
    const queueRef = useRef<(delay?: number) => void>(() => {});
    const [active, setActive] = useState(0);
    const [progress, setProgress] = useState(0);

    const measure = () => {
        const el = scrollerRef.current;
        const cards = el?.querySelectorAll<HTMLElement>("[data-industry-card]");
        if (!el || !cards || cards.length < SECTORS.length + 1) return null;

        const gap = Number.parseFloat(getComputedStyle(el).columnGap || "0") || 0;
        const step = cards[0].offsetWidth + gap;
        const width = cards[SECTORS.length].offsetLeft - cards[0].offsetLeft;
        if (step <= 0 || width <= 0) return null;

        return { step, width };
    };

    const wrap = (el: HTMLElement, width: number) => {
        if (el.scrollLeft < width) {
            el.scrollLeft += width;
            return width;
        }
        if (el.scrollLeft >= width * 2) {
            el.scrollLeft -= width;
            return -width;
        }
        return 0;
    };

    syncRef.current = () => {
        const el = scrollerRef.current;
        const metrics = measure();
        if (!el || !metrics) return;

        if (!movingRef.current) wrap(el, metrics.width);

        const local = el.scrollLeft - metrics.width;
        const index = mod(Math.round(local / metrics.step), SECTORS.length);
        setActive(index);
        setProgress(
            Math.round(Math.min(100, Math.max(8, ((local + el.clientWidth) / metrics.width) * 100))),
        );
    };

    const animateTo = (target: number, width: number) => {
        const el = scrollerRef.current;
        if (!el) return;
        if (animRef.current) cancelAnimationFrame(animRef.current);

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || Math.abs(el.scrollLeft - target) < 2) {
            if (Math.abs(el.scrollLeft - target) >= 2) el.scrollLeft = target;
            movingRef.current = false;
            animRef.current = null;
            wrap(el, width);
            syncRef.current();
            queueRef.current();
            return;
        }

        movingRef.current = true;
        let from = el.scrollLeft;
        let to = target;
        const started = performance.now();

        const tick = (now: number) => {
            const t = Math.min(1, (now - started) / SLIDE_MS);
            const eased = 1 - (1 - t) ** 3;
            let pos = from + (to - from) * eased;
            el.scrollLeft = pos;

            if (pos < width) {
                pos += width;
                from += width;
                to += width;
                el.scrollLeft = pos;
            } else if (pos >= width * 2) {
                pos -= width;
                from -= width;
                to -= width;
                el.scrollLeft = pos;
            }

            if (t < 1) {
                animRef.current = requestAnimationFrame(tick);
                return;
            }

            movingRef.current = false;
            animRef.current = null;
            wrap(el, width);
            syncRef.current();
            queueRef.current();
        };

        animRef.current = requestAnimationFrame(tick);
    };

    queueRef.current = (delay = DWELL_MS) => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
            const scroller = scrollerRef.current;
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const rect = scroller?.getBoundingClientRect();
            const onScreen = !!rect && rect.bottom > 0 && rect.top < window.innerHeight;
            if (
                !scroller ||
                reduce ||
                !onScreen ||
                pausedRef.current ||
                dragRef.current.active ||
                movingRef.current
            ) {
                queueRef.current(DWELL_MS);
                return;
            }
            slideRef.current(1);
        }, delay);
    };

    slideRef.current = (direction: number) => {
        const el = scrollerRef.current;
        const metrics = measure();
        if (!el || !metrics) return;
        const local = el.scrollLeft - metrics.width;
        const origin = Math.round(local / metrics.step);
        animateTo(metrics.width + (origin + direction) * metrics.step, metrics.width);
    };

    snapRef.current = () => {
        const el = scrollerRef.current;
        const metrics = measure();
        if (!el || !metrics) return;
        const local = el.scrollLeft - metrics.width;
        const nearest = Math.round(local / metrics.step);
        animateTo(metrics.width + nearest * metrics.step, metrics.width);
    };

    useEffect(() => {
        const el = scrollerRef.current;
        const metrics = measure();
        if (el && metrics) el.scrollLeft = metrics.width;

        const onScroll = () => syncRef.current();
        el?.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        syncRef.current();
        queueRef.current();

        return () => {
            el?.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (timerRef.current) window.clearTimeout(timerRef.current);
            if (animRef.current) cancelAnimationFrame(animRef.current);
        };
    }, []);

    const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        const el = scrollerRef.current;
        if (!el) return;

        if (animRef.current) cancelAnimationFrame(animRef.current);
        movingRef.current = false;
        animRef.current = null;
        dragRef.current = {
            active: false,
            tracking: true,
            startX: event.clientX,
            startY: event.clientY,
            scrollLeft: el.scrollLeft,
        };
    };

    const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!dragRef.current.tracking) return;
        const el = scrollerRef.current;
        const metrics = measure();
        if (!el || !metrics) return;

        const dx = event.clientX - dragRef.current.startX;
        const dy = event.clientY - dragRef.current.startY;
        if (!dragRef.current.active) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            if (Math.abs(dy) > Math.abs(dx)) {
                dragRef.current.tracking = false;
                return;
            }
            dragRef.current.active = true;
            el.setPointerCapture(event.pointerId);
        }

        el.scrollLeft = dragRef.current.scrollLeft - dx;
        const shifted = wrap(el, metrics.width);
        if (shifted) dragRef.current.scrollLeft += shifted;
    };

    const onPointerUp = () => {
        const wasDragging = dragRef.current.active;
        dragRef.current.active = false;
        dragRef.current.tracking = false;
        if (wasDragging) snapRef.current();
    };

    return (
        <section id="industries" className="bg-[#F7F3E8] text-[#092A31]" style={{ scrollMarginTop: 100 }}>
            <div className="mx-auto w-full max-w-400 pt-16 sm:pt-20 lg:pt-24">
                <div data-aos="fade-up" className="px-4 xl:px-16">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-xl">
                            <p className="text-xs tracking-[0.16em] text-[#8E7449] uppercase">
                                Industries
                            </p>
                            <h2 className="mt-4 font-display text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[52px]">
                                <span className="block font-display">Deep sector context,</span>
                                <span className="block font-display">not generic playbooks.</span>
                            </h2>
                        </div>
                        <div className="flex items-center gap-5 lg:pb-1">
                            <p className="max-w-60 text-sm leading-relaxed text-[#5E6A78]">
                                Our consultants have worked inside these sectors, so we start from
                                how your industry actually runs.
                            </p>
                            <div className="ml-auto flex items-center gap-2">
                                <button
                                    type="button"
                                    aria-label="Previous sector"
                                    onClick={() => slideRef.current(-1)}
                                    className="flex size-11 items-center justify-center rounded-full bg-[#12343C] text-white transition-opacity hover:opacity-85"
                                >
                                    <ArrowLeft className="size-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next sector"
                                    onClick={() => slideRef.current(1)}
                                    className="flex size-11 items-center justify-center rounded-full bg-[#12343C] text-white transition-opacity hover:opacity-85"
                                >
                                    <ArrowRight className="size-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div
                ref={scrollerRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onMouseEnter={() => {
                    pausedRef.current = true;
                }}
                onMouseLeave={() => {
                    pausedRef.current = false;
                }}
                className="industries-row mt-10 ml-[max(1rem,calc((100%-100rem)/2+1rem))] flex cursor-grab touch-pan-y gap-4 overflow-x-auto select-none active:cursor-grabbing xl:ml-[max(4rem,calc((100%-100rem)/2+4rem))]"
            >
                    {COPIES.map((copy) =>
                        SECTORS.map((sector) => (
                        <article
                            key={`${copy}-${sector.title}`}
                            data-industry-card
                            aria-hidden={copy !== 1}
                            className="relative h-100 w-67.5 shrink-0 overflow-hidden rounded-lg sm:h-107.5 sm:w-[320px]"
                        >
                            <Image
                                src={sector.image}
                                alt={sector.alt}
                                fill
                                draggable={false}
                                sizes="320px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-[#041C22]/80 via-[#041C22]/15 to-[#041C22]/40" />
                            <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                                <h3 className="font-display text-[1.55rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[1.7rem]">
                                    {sector.title}
                                </h3>
                                <div className="flex items-end justify-between gap-3">
                                    <p className="max-w-60 text-[13px] leading-snug text-white/90">
                                        {sector.detail}
                                    </p>
                                    <Link
                                        href={CONTACT_HREF}
                                        tabIndex={copy === 1 ? 0 : -1}
                                        aria-label={`Discuss ${sector.title}`}
                                        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FFE082] text-[#12343C] transition-opacity hover:opacity-85"
                                    >
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                        )),
                    )}
            </div>

            <div className="mx-auto w-full max-w-400 px-4 pt-8 pb-16 sm:pb-20 xl:px-16 lg:pb-24">
                    <div className="relative h-px bg-[#E4DFD4]">
                        <div
                            className="absolute top-1/2 left-0 h-0.75 -translate-y-1/2 bg-[#12343C]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4 text-[13px]">
                        <p className="text-[#8A9398]">
                            Drag or use the arrows to see all ten sectors
                        </p>
                        <p className="shrink-0 tracking-[0.04em]">
                            <span className="font-medium text-[#12343C]">
                                {String(active + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[#9AA3A8]">
                                {" / "}
                                {String(SECTORS.length).padStart(2, "0")}
                            </span>
                        </p>
                    </div>
            </div>
            <style>{`
                .industries-row { scrollbar-width: none; }
                .industries-row::-webkit-scrollbar { display: none; }
            `}</style>
        </section>
    );
};

export default Industries;
