/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useInView(
  ref: React.RefObject<HTMLElement | null>,
  threshold = 0.12
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}

function Icon({
  size = 18,
  strokeWidth = 2.4,
  children,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export const SendIcon = () => (
  <Icon>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4z" />
  </Icon>
);

export const ListIcon = () => (
  <Icon>
    <path d="M9 6h11M9 12h11M9 18h11" />
    <path d="M4 6h.01M4 12h.01M4 18h.01" />
  </Icon>
);

export const ChatIcon = () => (
  <Icon>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z" />
  </Icon>
);

export const StarIcon = () => (
  <Icon>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </Icon>
);

export const CrossIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon strokeWidth={3} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const ChevronIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon size={12} strokeWidth={3} {...props}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

export const AlertIcon = () => (
  <Icon size={24} strokeWidth={3}>
    <path d="M12 7v6" />
    <path d="M12 17h.01" />
  </Icon>
);

export const PlayIcon = () => (
  <Icon size={26} stroke="none" fill="#fff">
    <path d="M8 5v14l11-7z" />
  </Icon>
);

const BUTTON_BASE =
  "jl-font-head relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full leading-none font-extrabold no-underline transition-[translate,box-shadow] duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] disabled:cursor-not-allowed disabled:opacity-60";

const BUTTON_VARIANTS = {
  amber:
    "bg-[#e8a020] text-[#031216] shadow-[0_0_0_4px_rgb(232_160_32/0.15),0_16px_40px_-14px_rgb(232_160_32/0.9)] hover:-translate-y-0.5 hover:shadow-[0_0_0_6px_rgb(232_160_32/0.2),0_20px_44px_-14px_rgb(232_160_32)]",
  ghost:
    "bg-transparent text-white inset-ring inset-ring-white/15 hover:text-[#5be7ff] hover:inset-ring-[#5be7ff]",
} as const;

const BUTTON_SIZES = {
  sm: "min-h-[46px] px-3.5 py-[13px] text-[12.5px] min-[361px]:px-5 min-[361px]:text-[14.5px]",
  md: "min-h-14 px-7 py-[18px] text-[16px]",
  lg: "min-h-14 px-[34px] py-5 text-[18px]",
} as const;

type ButtonProps = {
  variant?: keyof typeof BUTTON_VARIANTS;
  size?: keyof typeof BUTTON_SIZES;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({
      href?: undefined;
      ref?: React.Ref<HTMLButtonElement>;
    } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

export function Button({
  variant = "amber",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`;
  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return <a href={href} className={classes} {...anchorProps} />;
  }
  const { type = "button", ...buttonProps } =
    props as React.ButtonHTMLAttributes<HTMLButtonElement> & {
      ref?: React.Ref<HTMLButtonElement>;
    };
  return <button type={type} className={classes} {...buttonProps} />;
}

export function ArrowBadge() {
  return (
    <span className="-mr-2.5 inline-grid size-7 place-items-center rounded-full bg-[#031216] text-[15px] text-[#e8a020]">
      →
    </span>
  );
}

const COUNTUP_DURATION_MS = 1400;

export function CountUp({
  end,
  className,
}: {
  end: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.5);
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let frame = 0;
    let start: number | undefined;
    function tick(now: number) {
      start ??= now;
      const progress = Math.min((now - start) / COUNTUP_DURATION_MS, 1);
      setValue(Math.round(end * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end]);

  return (
    <div ref={ref} className={className}>
      {value.toLocaleString("en-GB")}+
    </div>
  );
}

export function Reveal({
  as = "div",
  spotlight = false,
  className = "",
  children,
}: {
  as?: "div" | "article" | "li";
  spotlight?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);

  function trackPointer(event: React.PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - box.left}px`
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - box.top}px`
    );
  }

  const classes = `transition-[opacity,translate,scale] duration-800 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
    inView
      ? ""
      : "translate-y-[30px] scale-[0.98] opacity-0 motion-reduce:translate-none motion-reduce:scale-none motion-reduce:opacity-100"
  } ${spotlight ? "jl-spotlight" : ""} ${className}`;

  if (as === "article") {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        onPointerMove={spotlight ? trackPointer : undefined}
        className={classes}
      >
        {children}
      </article>
    );
  }

  if (as === "li") {
    return (
      <li
        ref={ref as React.RefObject<HTMLLIElement>}
        onPointerMove={spotlight ? trackPointer : undefined}
        className={classes}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={spotlight ? trackPointer : undefined}
      className={classes}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  kicker,
  children,
}: {
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <span className="jl-font-mono inline-flex items-center gap-2.5 text-[12px] leading-none font-semibold tracking-[0.16em] text-[#5be7ff] uppercase">
        <i className="inline-block h-px w-[22px] bg-[#5be7ff] shadow-[0_0_8px_#5be7ff]" />
        {kicker}
      </span>
      <h2 className="mt-[18px] max-w-[960px] text-[clamp(34px,4.8vw,64px)] font-extrabold [&_em]:text-[#5be7ff] [&_em]:not-italic [&_em]:[text-shadow:0_0_30px_rgb(91_231_255/0.35)]">
        {children}
      </h2>
    </>
  );
}

export function VideoThumb({
  image,
  name,
  onPlay,
  className = "",
  imageClassName = "",
  children,
}: {
  image: string;
  name: string;
  onPlay: () => void;
  className?: string;
  imageClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play ${name}'s story`}
      className={`group relative block w-full overflow-hidden bg-black text-left after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:from-40% after:to-[#010a0c]/85 ${className}`}
    >
      <img
        src={image}
        alt=""
        className={`size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-106 ${imageClassName}`}
      />
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 z-2 grid h-[42px] w-[58px] place-items-center rounded-[14px] bg-[#ff0033] shadow-[0_10px_30px_rgb(255_0_51/0.5)] transition-transform duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110"
      >
        <PlayIcon />
      </span>
      {children}
    </button>
  );
}
