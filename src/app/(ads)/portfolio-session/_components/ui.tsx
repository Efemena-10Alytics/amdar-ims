/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { VideoProvider } from "../_data/content";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const WRAP = "relative z-2 mx-auto max-w-[1240px] px-6";
export const SECTION = "relative py-[120px]";
export const SECTION_ALT = `${SECTION} bg-[linear-gradient(180deg,transparent,rgba(6,33,40,.7)_18%,rgba(6,33,40,.7)_82%,transparent)]`;
export const EYEBROW =
  "tc-font-mono inline-flex items-center gap-2.5 text-[12.5px]/none font-semibold tracking-[.14em] text-[#7fe3f5] uppercase before:size-2 before:shrink-0 before:rounded-[2px] before:bg-[#e8a020] before:shadow-[0_0_14px_#E8A020]";
export const HEADING =
  "mt-[18px] max-w-[900px] bg-[linear-gradient(180deg,#fff_30%,#B7D7DE)] bg-clip-text text-[clamp(34px,4.6vw,60px)] font-extrabold text-transparent";
export const LEAD =
  "mt-5 max-w-[700px] text-[clamp(17px,1.5vw,20px)] text-[#a9c6cd]";
export const CARD_GRID =
  "grid grid-cols-[repeat(auto-fill,minmax(min(272px,100%),1fr))] gap-3.5";
export const GLOW =
  "tc-animate-drift pointer-events-none absolute size-[720px] rounded-full blur-[110px]";

export const FORM_CARD =
  "tc-card-ring relative isolate scroll-mt-[100px] rounded-[26px] bg-[linear-gradient(180deg,rgba(10,44,52,.86),rgba(4,26,31,.92))] text-[#eaf4f6] shadow-[0_50px_100px_-40px_rgba(0,0,0,.8),0_0_80px_-30px_rgba(51,166,194,.45)] scheme-dark backdrop-blur-[20px]";
export const FORM_TITLE = "text-[30px] font-black text-white";
export const FORM = "grid grid-cols-1 gap-4";
export const FIELD = "grid grid-cols-1 gap-2";
export const LABEL = "text-[14px] font-bold text-[#dcebee]";
export const INPUT =
  "w-full rounded-xl bg-white/5 px-[15px] py-3.5 text-[16px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] transition-[box-shadow,background-color] duration-200 placeholder:text-[#7FA1A9] hover:bg-white/7 focus:bg-[#7fe3f5]/6 focus:shadow-[inset_0_0_0_1.5px_#33a6c2,0_0_0_5px_rgba(51,166,194,0.18)] focus:outline-none";
export const ERROR = "text-[14px] font-bold text-[#FF9C8F]";
export const FINE_PRINT = "mt-3.5 text-center text-[13px] text-[#a9c6cd]";

export const HELPED =
  "tc-font-head relative inline-flex flex-col gap-[5px] rounded-xl bg-[#e8a020]/10 px-3.5 py-2.5 text-[15px]/tight font-extrabold text-[#fbe282] shadow-[inset_0_0_0_1px_rgba(232,160,32,.45)]";
export const HELPED_LABEL =
  "tc-font-mono text-[10.5px]/none font-semibold tracking-[.12em] text-[#a9c6cd] uppercase";

const BUTTON_BASE =
  "tc-font-head relative isolate inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden font-extrabold tracking-[-.01em] no-underline transition-[translate,box-shadow] duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:flex-none";

const BUTTON_VARIANTS = {
  amber:
    "bg-[linear-gradient(180deg,#F4B23A,#E39A14)] text-[#031216] shadow-[inset_0_0_0_1px_rgba(255,220,140,.5),0_12px_34px_-10px_rgba(232,160,32,.75),0_0_60px_-20px_rgba(232,160,32,.6)] after:absolute after:inset-0 after:-z-1 after:-translate-x-[120%] after:bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.55)_50%,transparent_70%)] after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5 hover:after:translate-x-[120%]",
  ghost:
    "bg-white/[.045] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-[10px] hover:bg-white/9",
} as const;

const BUTTON_SIZES = {
  sm: "min-h-11 rounded-xl px-[18px] py-3 text-[14.5px]/none",
  md: "min-h-14 rounded-[14px] px-7 py-[18px] text-[16.5px]/none",
  lg: "min-h-14 rounded-[14px] px-9 py-5 text-[19px]/none",
} as const;

export function tcButton(
  variant: keyof typeof BUTTON_VARIANTS,
  size: keyof typeof BUTTON_SIZES = "md"
) {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]}`;
}

export function Reveal({
  as = "div",
  className = "",
  spot = false,
  children,
}: {
  as?: "div" | "h2" | "article" | "li";
  className?: string;
  spot?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function trackPointer(event: React.PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  }

  const classes = [
    className,
    spot && "tc-spot",
    "transition-[opacity,translate,filter] duration-800 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
    !visible &&
      "translate-y-7 opacity-0 blur-[6px] motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:blur-none",
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "h2") {
    return (
      <h2
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className={classes}
        onPointerMove={spot ? trackPointer : undefined}
      >
        {children}
      </h2>
    );
  }
  if (as === "article") {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        className={classes}
        onPointerMove={spot ? trackPointer : undefined}
      >
        {children}
      </article>
    );
  }
  if (as === "li") {
    return (
      <li
        ref={ref as React.RefObject<HTMLLIElement>}
        className={classes}
        onPointerMove={spot ? trackPointer : undefined}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={classes}
      onPointerMove={spot ? trackPointer : undefined}
    >
      {children}
    </div>
  );
}

const COUNT_DURATION = 1400;

export function CountUp({ end }: { end: number }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let start: number | null = null;
    function tick(time: number) {
      start ??= time;
      const progress = Math.min((time - start) / COUNT_DURATION, 1);
      setValue(Math.round(end * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <b
      ref={ref}
      className="tc-font-head block bg-[linear-gradient(180deg,#FFE29A,#E8A020)] bg-clip-text text-[min(34px,calc(14vw_-_20px))]/none font-black tracking-[-.04em] text-transparent min-[561px]:text-[clamp(38px,4.2vw,58px)]/none"
    >{`${value.toLocaleString("en-GB")}+`}</b>
  );
}

const THUMB_SIZES = {
  large: {
    thumb: "aspect-4/5 rounded-[20px]",
    image: "object-top",
    play: "bottom-5 left-5 h-14 w-[82px] rounded-2xl",
    icon: "30",
    caption: "bottom-10 left-[116px] text-[13.5px]/none",
  },
  small: {
    thumb: "aspect-4/3",
    image: "object-[center_25%]",
    play: "bottom-3.5 left-3.5 h-[42px] w-[60px] rounded-xl",
    icon: "26",
    caption: "bottom-[26px] left-[86px] text-[12.5px]/none",
  },
} as const;

export function VideoThumb({
  videoId,
  videoProvider,
  name,
  role,
  image,
  size = "small",
  onPlay,
}: {
  videoId: string;
  videoProvider: VideoProvider;
  name: string;
  role: string;
  image: string;
  size?: keyof typeof THUMB_SIZES;
  onPlay: (id: string, title: string, provider: VideoProvider) => void;
}) {
  const title = `${name}, ${role}`;
  const styles = THUMB_SIZES[size];

  return (
    <button
      className={`${styles.thumb} group relative block w-full cursor-pointer overflow-hidden bg-black text-left after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_40%,rgba(2,14,18,.85))]`}
      type="button"
      aria-label={`Play ${name}'s story`}
      onClick={() => onPlay(videoId, title, videoProvider)}
    >
      <img
        src={image}
        alt=""
        className={`${styles.image} size-full object-cover transition-[scale,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-106 group-hover:saturate-110`}
      />
      <span
        className={`${styles.play} tc-animate-halo absolute z-2 grid place-items-center bg-[#ff0033] shadow-[0_10px_30px_rgba(255,0,51,.4)] transition-transform duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110 before:absolute before:-inset-1.5 before:rounded-2xl before:border before:border-[rgba(255,0,51,.6)]`}
        aria-hidden="true"
      >
        <svg width={styles.icon} height={styles.icon} viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" fill="#fff" />
        </svg>
      </span>
      <span
        className={`${styles.caption} tc-font-mono absolute z-2 font-semibold tracking-[.02em] text-white`}
      >
        {`Watch ${name}'s story`}
      </span>
    </button>
  );
}

export interface VideoState {
  id: string;
  name: string;
  provider: VideoProvider;
  open: boolean;
}

export function VideoPlayer({
  video,
  onClose,
}: {
  video: VideoState;
  onClose: () => void;
}) {
  const { id, name, provider, open } = video;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const src = id
    ? open
      ? provider === "youtube"
        ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`
        : `https://drive.google.com/file/d/${id}/preview`
      : "about:blank"
    : undefined;

  const externalHref = id
    ? provider === "youtube"
      ? `https://www.youtube.com/watch?v=${id}`
      : `https://drive.google.com/file/d/${id}/view`
    : "#";

  return (
    <dialog
      className="m-auto w-full max-w-[min(980px,94vw)] bg-transparent backdrop:bg-[rgba(2,14,18,.85)] backdrop:backdrop-blur-[10px]"
      aria-label="Success story video"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative mt-[58px]">
        <button
          className="absolute -top-[54px] right-0 size-11 cursor-pointer rounded-xl bg-white/10 text-[20px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
          type="button"
          aria-label="Close video"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="overflow-hidden rounded-3xl bg-black shadow-[0_0_0_1px_rgba(255,255,255,.16),0_40px_90px_rgba(0,0,0,.7)]">
          <div className="relative aspect-video bg-black">
            <iframe
              className="absolute inset-0 size-full"
              title="Success story video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              src={src}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#04181D] px-[18px] py-3.5 text-white">
            <b className="tc-font-head">{name}</b>
            <a
              className="text-[14px] text-[#fbe282] underline"
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Video not playing? Open it here
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
