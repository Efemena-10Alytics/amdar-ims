"use client";

import { useEffect, useRef, useState } from "react";

export type CountPart = { text: string } | { value: number; suffix?: string };

const DURATION = 1600;

function renderParts(parts: readonly CountPart[], progress: number) {
    return parts
        .map((part) =>
            "text" in part ? part.text : `${Math.round(part.value * progress)}${part.suffix ?? ""}`,
        )
        .join("");
}

export function CountUpText({
    parts,
    className,
}: {
    parts: readonly CountPart[];
    className?: string;
}) {
    const ref = useRef<HTMLParagraphElement>(null);
    const [progress, setProgress] = useState(1);
    const finalText = renderParts(parts, 1);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;

        const start = () => {
            const started = performance.now();
            const tick = (now: number) => {
                const t = Math.min(1, (now - started) / DURATION);
                setProgress(1 - (1 - t) ** 3);
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            setProgress(0);
            frame = requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                observer.disconnect();
                start();
            },
            { threshold: 0.5 },
        );
        observer.observe(node);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <p ref={ref} className={className} aria-label={finalText}>
            {renderParts(parts, progress)}
        </p>
    );
}
