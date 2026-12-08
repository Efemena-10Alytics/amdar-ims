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
    const [progress, setProgress] = useState(0);
    const finalText = renderParts(parts, 1);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setProgress(1);
            return;
        }

        let frame = 0;
        let started = false;
        let visible = false;

        const start = () => {
            const startedAt = performance.now();
            const tick = (now: number) => {
                const t = Math.min(1, (now - startedAt) / DURATION);
                setProgress(1 - (1 - t) ** 3);
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            setProgress(0);
            frame = requestAnimationFrame(tick);
        };

        const aosNode = node.closest("[data-aos]");

        const begin = () => {
            if (started || !visible) return;
            // The fade-in hides the number. Wait until that animation starts
            // so the count is visible instead of finishing in the background.
            if (aosNode && !aosNode.classList.contains("aos-animate")) return;
            started = true;
            observer.disconnect();
            classObserver?.disconnect();
            start();
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible = Boolean(entry?.isIntersecting);
                begin();
            },
            { threshold: 0.4 },
        );

        const classObserver = aosNode
            ? new MutationObserver(() => begin())
            : null;

        if (classObserver && aosNode) {
            classObserver.observe(aosNode, { attributes: true, attributeFilter: ["class"] });
        }
        observer.observe(node);

        return () => {
            observer.disconnect();
            classObserver?.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <p ref={ref} className={className} aria-label={finalText}>
            {renderParts(parts, progress)}
        </p>
    );
}
