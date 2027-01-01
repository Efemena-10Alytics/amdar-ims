/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  COACHES,
  EMPLOYERS,
  FAQS,
  STORIES,
  UNITS,
  type VideoProvider,
} from "../_data/content";
import {
  CARD_GRID,
  CountUp,
  EYEBROW,
  GLOW,
  HEADING,
  HELPED,
  HELPED_LABEL,
  LEAD,
  prefersReducedMotion,
  Reveal,
  SECTION,
  SECTION_ALT,
  tcButton,
  VideoThumb,
  WRAP,
} from "./ui";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    function update() {
      frame = 0;
      if (!ref.current) return;
      const page = document.documentElement;
      const progress =
        page.scrollTop / (page.scrollHeight - page.clientHeight || 1);
      ref.current.style.transform = `scaleX(${progress})`;
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 z-80 h-0.5 w-full origin-left [transform:scaleX(0)] bg-[linear-gradient(90deg,#33A6C2,#E8A020)] motion-reduce:hidden"
      aria-hidden="true"
      ref={ref}
    />
  );
}

const NAV_LINK =
  "hidden rounded-[10px] px-3.5 py-2.5 text-[14.5px] text-[#a9c6cd] transition-colors duration-200 hover:bg-white/6 hover:text-white min-[761px]:block";

export function Header({ inert }: { inert?: boolean }) {
  return (
    <header
      className="sticky top-3 z-50 mx-auto mt-3 max-w-[1240px] px-4"
      inert={inert || undefined}
    >
      <div className="relative z-2 mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-[18px] bg-[rgba(3,23,28,.6)] pr-2.5 pl-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,.09),0_20px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-[18px] backdrop-saturate-160 min-[761px]:pl-[22px]">
        <a href="#top" aria-label="Amdari home">
          <img
            src="/landing-pages/tech-career/logo.png"
            alt="Amdari"
            className="h-7 w-auto"
          />
        </a>
        <nav className="flex items-center gap-1.5">
          <a className={NAV_LINK} href="#careers">
            Careers
          </a>
          <a className={NAV_LINK} href="#stories">
            Success stories
          </a>
          <a className={NAV_LINK} href="#coaches">
            Career coaches
          </a>
          <a className={tcButton("amber", "sm")} href="#register">
            Save my free seat
          </a>
        </nav>
      </div>
    </header>
  );
}

const HERO_WINS = [
  "The tech role that fits you",
  "The tools employers expect",
  "What's stopping you, and how to fix it",
];

const HERO_FACES = [
  "/landing-pages/tech-career/stories/martha.jpg",
  "/landing-pages/tech-career/stories/chinenye.jpg",
  "/landing-pages/tech-career/stories/pedro.jpg",
  "/landing-pages/tech-career/stories/abike.jpg",
  "/landing-pages/tech-career/stories/lanre.jpg",
];

export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <section className="tc-hero-backdrop relative -mt-[76px] overflow-hidden pt-[150px] pb-[110px]">
      <span
        className={`${GLOW} -top-[260px] -left-[200px] bg-[radial-gradient(circle,#1B7F99,transparent_65%)] opacity-75`}
        aria-hidden="true"
      />
      <span
        className={`${GLOW} -right-40 -bottom-80 bg-[radial-gradient(circle,#C98A12,transparent_65%)] opacity-38 [animation-duration:22s]`}
        aria-hidden="true"
      />
      <div
        className={`${WRAP} grid grid-cols-1 items-start gap-[60px] min-[981px]:grid-cols-[1.1fr_.9fr]`}
      >
        <div>
          <span className="tc-font-mono inline-flex items-center gap-2.5 rounded-full border border-[#7fe3f5]/25 bg-[#7fe3f5]/6 py-[9px] pr-4 pl-3 text-[12px]/none font-semibold tracking-[.1em] text-[#7fe3f5] backdrop-blur-sm">
            <span
              className="tc-animate-live size-[9px] shrink-0 rounded-full bg-[#FF4D4D] shadow-[0_0_0_0_rgba(255,77,77,.7),0_0_10px_#FF4D4D]"
              aria-hidden="true"
            />
            FREE LIVE SESSION · WITH UK TECH CAREER COACHES
          </span>
          <h1 className="mt-[22px] text-[clamp(34px,max(6.6vw,min(11.8vw,46px)),92px)] leading-[.98] font-black tracking-[-.045em] text-white">
            Land a tech job in the UK,{" "}
            <em className="tc-animate-sheen bg-[linear-gradient(95deg,#FFD27A_0%,#E8A020_40%,#FBE282_70%,#E8A020_100%)] bg-[length:200%_auto] bg-clip-text text-transparent not-italic">
              even without UK experience.
            </em>
          </h1>
          <p className={LEAD}>
            Join a free live session with UK tech career coaches. Pick from 10
            careers UK employers are hiring for right now, and get the plan that
            helped 1,000+ people get hired in 2026.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {HERO_WINS.map((win) => (
              <li
                key={win}
                className="flex items-center gap-[9px] rounded-xl bg-white/[.045] px-[15px] py-[11px] text-[14.5px] font-bold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)] backdrop-blur-sm"
              >
                <svg
                  className="flex-none"
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E8A020"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {win}
              </li>
            ))}
          </ul>
          <div className="mt-[34px] flex flex-wrap items-center gap-4">
            <div className="flex">
              {HERO_FACES.map((face) => (
                <img
                  key={face}
                  src={face}
                  alt=""
                  className="-ml-3 size-11 rounded-full border-2 border-[#03171c] object-cover shadow-[0_0_0_1px_rgba(232,160,32,.6)] first:ml-0"
                />
              ))}
            </div>
            <p className="text-[14.5px] leading-[1.45] text-[#a9c6cd]">
              <strong className="text-white">
                1,000+ people hired in 2026
              </strong>
              <br />
              at the NHS, UK Civil Service, Deloitte and more
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={`${tcButton("ghost")} mt-1`} href="#stories">
              <svg aria-hidden="true" width="22" height="16" viewBox="0 0 28 20">
                <rect width="28" height="20" rx="6" fill="#FF0033" />
                <path d="M11 6l7 4-7 4z" fill="#fff" />
              </svg>
              Watch real stories
            </a>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Logos() {
  return (
    <section
      className="group relative overflow-hidden border-y border-white/9 bg-[rgba(2,14,18,.6)] py-[30px]"
      aria-label="Where Amdari consultants now work"
    >
      <p className="tc-font-mono mb-[18px] text-center text-[11.5px]/none font-semibold tracking-[.18em] text-[#a9c6cd]">
        AMDARI CONSULTANTS NOW WORK AT
      </p>
      <div
        className="tc-animate-marquee flex w-max gap-14 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] group-hover:[animation-play-state:paused]"
        aria-hidden="true"
      >
        {[...EMPLOYERS, ...EMPLOYERS].map((employer, index) => (
          <span
            key={index}
            className="tc-font-head text-[22px]/none font-extrabold tracking-[-.02em] whitespace-nowrap text-white/72 transition-colors duration-200 after:ml-14 after:inline-block after:size-1.5 after:rounded-full after:bg-[#e8a020] after:align-middle after:shadow-[0_0_10px_#E8A020] hover:text-white"
          >
            {employer}
          </span>
        ))}
      </div>
      <p className="sr-only">{EMPLOYERS.join(", ")}</p>
    </section>
  );
}

const STATS = [
  { count: 1000, label: "people hired in 2026" },
  { count: 4000, label: "professionals helped into tech roles" },
  { count: 170, label: "industry experts across our units" },
  { count: 40, label: "business partners in the UK, US and Canada" },
];

export function Stats() {
  return (
    <section className={`${SECTION} pb-0`}>
      <div
        className={`${WRAP} grid grid-cols-2 gap-3.5 min-[901px]:grid-cols-4`}
      >
        {STATS.map(({ count, label }) => (
          <Reveal
            key={label}
            className="tc-glass overflow-hidden rounded-3xl p-5 before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,rgba(232,160,32,.8),transparent)] min-[561px]:px-[26px] min-[561px]:py-7"
            spot
          >
            <CountUp end={count} />
            <span className="mt-3 block text-[14.5px] leading-[1.45] text-[#a9c6cd]">
              {label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Careers({
  onChoose,
}: {
  onChoose: (zohoCareer: string) => void;
}) {
  return (
    <section className={SECTION_ALT} id="careers">
      <div className={WRAP}>
        <span className={EYEBROW}>10 careers UK employers are hiring for</span>
        <Reveal as="h2" className={HEADING}>
          Pick the job you want. We&apos;ll show you how to land it.
        </Reveal>
        <div className={`${CARD_GRID} mt-11`}>
          {UNITS.flatMap((unit) =>
            unit.programmes.map(
              ({ title, job, zohoCareer, tools, hiringIn }) => (
                <Reveal
                  as="article"
                  key={title}
                  className="tc-glass flex flex-col gap-3 overflow-hidden rounded-3xl p-6 hover:shadow-[inset_0_0_0_1px_rgba(232,160,32,.5),0_30px_60px_-30px_rgba(0,0,0,.8),0_0_50px_-25px_rgba(232,160,32,.6)]"
                  spot
                >
                  <span className="tc-font-mono text-[11px]/[1.3] font-semibold tracking-[.1em] text-[#7fe3f5] uppercase">
                    {unit.name}
                  </span>
                  <h3 className="text-[25px] font-extrabold text-white">
                    {job}
                  </h3>
                  <p className="tc-font-mono text-[13.5px] leading-[normal] font-bold text-[#fbe282]">
                    {title}
                  </p>
                  <p className="text-[13.5px] text-[#a9c6cd]">
                    Hiring now in{" "}
                    <b className="font-bold text-white">{hiringIn}</b>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {tools.map((tool) => (
                      <span
                        key={tool}
                        className="tc-font-mono rounded-lg bg-[#7fe3f5]/6 px-[9px] py-[7px] text-[12px]/none font-medium text-[#CDE6EB] shadow-[inset_0_0_0_1px_rgba(127,227,245,.18)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="tc-font-head mt-auto min-h-[46px] cursor-pointer self-stretch rounded-xl bg-[linear-gradient(180deg,#F4B23A,#E39A14)] px-[18px] py-3.5 text-[14px]/none font-extrabold text-[#031216] transition-[filter,translate] duration-200 hover:-translate-y-px hover:brightness-108"
                    onClick={() => onChoose(zohoCareer)}
                  >
                    I want this job →
                  </button>
                </Reveal>
              )
            )
          )}
        </div>
      </div>
    </section>
  );
}

const PAINS = [
  "“You've done the course, but every job wants experience.”",
  "“You've sent hundreds of applications and heard nothing back.”",
  "“You're in care, retail or a warehouse job, and you know you can do more.”",
  "“You need a role that can sponsor you, and time is running out.”",
];

export function Pains() {
  return (
    <section className={SECTION}>
      <div className={WRAP}>
        <span className={EYEBROW}>Sound familiar?</span>
        <Reveal as="h2" className={HEADING}>
          You&apos;re not the problem. Your lack of experience is.
        </Reveal>
        <div className="mt-[46px] grid grid-cols-1 gap-3.5 min-[561px]:grid-cols-2 min-[1001px]:grid-cols-4">
          {PAINS.map((pain) => (
            <Reveal
              key={pain}
              className="tc-glass grid content-start gap-[18px] overflow-hidden rounded-3xl p-[26px]"
              spot
            >
              <span className="grid size-[42px] place-items-center rounded-xl bg-[rgba(255,77,77,.1)] shadow-[inset_0_0_0_1px_rgba(255,107,107,.35)]">
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF6B6B"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </span>
              <p className="tc-font-head text-[18px]/[1.42] font-bold tracking-[-.01em] text-white">
                {pain}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal
          className="relative mt-[18px] flex flex-wrap items-center gap-[22px] overflow-hidden rounded-3xl bg-[linear-gradient(110deg,rgba(232,160,32,.16),rgba(51,166,194,.12))] px-[30px] py-7 shadow-[inset_0_0_0_1px_rgba(232,160,32,.4)] backdrop-blur-[10px]"
          spot
        >
          <p className="flex-[1_1_420px] text-[clamp(17px,1.5vw,20px)] text-white">
            <strong>Walk away with UK work experience</strong> on real projects,
            a CV that gets callbacks, and a team that works your job search
            until you&apos;re hired.
          </p>
          <a className={tcButton("amber")} href="#register">
            I want that. Save my seat
          </a>
        </Reveal>
      </div>
    </section>
  );
}

const STORY_TAG =
  "inline-flex items-center gap-1.5 rounded-[10px] bg-white/6 px-3 py-2 text-[13.5px] font-bold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]";

export function Stories({
  onPlay,
}: {
  onPlay: (id: string, title: string, provider: VideoProvider) => void;
}) {
  return (
    <section className={SECTION} id="stories">
      <div className={WRAP}>
        <span className={EYEBROW}>Real people · real offers</span>
        <Reveal as="h2" className={HEADING}>
          They landed the job. You&apos;re next.
        </Reveal>
        <p className={LEAD}>
          Press play and hear what got each of them hired.
        </p>

        <Reveal
          className="tc-glass mt-[46px] grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[32px] p-[22px] before:pointer-events-none before:absolute before:-top-[200px] before:-right-[150px] before:size-[500px] before:rounded-full before:bg-[radial-gradient(circle,rgba(232,160,32,.25),transparent_65%)] min-[881px]:grid-cols-[400px_1fr]"
          spot
        >
          <VideoThumb
            videoId="5by-nylIolQ"
            videoProvider="youtube"
            name="Jerry"
            role="Data Analyst"
            image="/landing-pages/tech-career/stories/jerry.jpg"
            size="large"
            onPlay={onPlay}
          />
          <div>
            <blockquote className="tc-font-head relative text-[clamp(21px,2.3vw,30px)]/[1.35] font-bold tracking-[-.02em] text-white">
              “When I talked about my projects in interviews, they could relate.
              They were impressed with how I communicated my findings and my
              Power BI skills. I got two job offers.”
            </blockquote>
            <div className={`${HELPED} mt-[22px]`}>
              <small className={HELPED_LABEL}>What got Jerry hired</small>
              Projects interviewers could relate to
            </div>
            <div className="relative mt-[22px] flex flex-wrap items-center gap-2.5">
              <span className={STORY_TAG}>Jerry · Data Analyst</span>
              <span className={STORY_TAG}>
                UK Civil Service → Alberta Blue Cross, Canada
              </span>
            </div>
            <p className="mt-3.5 text-[#a9c6cd]">
              Two job offers, within 2 months of relocating.
            </p>
          </div>
        </Reveal>

        <div className={`${CARD_GRID} mt-3.5`}>
          {STORIES.map((story) => (
            <Reveal
              as="article"
              key={story.videoId}
              className="tc-glass flex flex-col overflow-hidden rounded-3xl hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,.2),0_30px_60px_-30px_rgba(0,0,0,.8)]"
              spot
            >
              <VideoThumb
                videoId={story.videoId}
                videoProvider={story.videoProvider}
                name={story.name}
                role={story.role}
                image={story.image}
                onPlay={onPlay}
              />
              <div className="flex flex-1 flex-col gap-3 px-5 pt-[18px] pb-[22px]">
                <div>
                  <h3 className="text-[17px] font-extrabold tracking-[-.01em] text-white">
                    {`${story.name} · ${story.role}`}
                  </h3>
                  <div className="mt-[3px] text-[13px] leading-[1.35] text-[#a9c6cd]">
                    {story.context}
                  </div>
                </div>
                <div className={HELPED}>
                  <small
                    className={HELPED_LABEL}
                  >{`What got ${story.name} hired`}</small>
                  {story.helped}
                </div>
                <p className="text-[15px] leading-[1.55] text-[#dcebee]">
                  {`“${story.quote}”`}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-[22px] text-[12.5px] text-[#a9c6cd]">
          Quotes are from consultants&apos; recorded interviews with Amdari,
          lightly edited for length. Individual outcomes; results vary.
        </p>

        <div className="mt-10 text-center">
          <a className={tcButton("amber")} href="#register">
            Your story could be next. Save my seat
          </a>
        </div>
      </div>
    </section>
  );
}

const TAKEAWAYS = [
  "The role that fits your background",
  "The tools to learn first",
  "Why you're not getting interviews",
  "Your next step to getting hired",
];

export function Coaches() {
  return (
    <section className={SECTION_ALT} id="coaches">
      <div className={WRAP}>
        <div className="grid grid-cols-1 items-start gap-7 min-[921px]:grid-cols-2 min-[921px]:gap-[60px]">
          <div>
            <span className={EYEBROW}>Your UK tech career coaches</span>
            <Reveal as="h2" className={HEADING}>
              Learn from the coaches who helped 1,000+ people land UK jobs in
              2026.
            </Reveal>
          </div>
          <div>
            <p className="tc-font-head mt-1.5 mb-3.5 text-[15px] leading-[normal] font-extrabold text-[#fbe282]">
              You&apos;ll leave the session knowing:
            </p>
            <ol className="grid gap-2.5">
              {TAKEAWAYS.map((takeaway, index) => (
                <Reveal
                  as="li"
                  key={takeaway}
                  className="tc-glass flex items-center gap-4 rounded-2xl px-[18px] py-3.5"
                >
                  <b className="tc-font-mono grid size-9 flex-none place-items-center rounded-[10px] bg-[#7fe3f5]/10 text-[15px] leading-[normal] font-semibold text-[#7fe3f5] shadow-[inset_0_0_0_1px_rgba(127,227,245,.4)]">
                    {index + 1}
                  </b>
                  <p className="text-[16.5px] leading-[1.45] text-white">
                    {takeaway}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-[52px] grid grid-cols-3 gap-3 min-[601px]:grid-cols-4 min-[601px]:gap-4 min-[1001px]:grid-cols-6">
          {COACHES.map(({ name, field, image }) => (
            <Reveal key={image} className="group text-center">
              <img
                src={image}
                alt={`${name}, UK tech career coach for ${field}`}
                className="aspect-square w-full rounded-[22px] bg-[linear-gradient(140deg,#E8A020,rgba(51,166,194,.4),#7FE3F5)] object-cover object-top p-[3px] transition-[translate,rotate,filter] duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-1 group-hover:-rotate-1 group-hover:saturate-115"
              />
              <b className="tc-font-head mt-3 block text-[15px]/[1.2] font-extrabold text-white">
                {name}
              </b>
              <span className="tc-font-mono mt-1 block text-[11.5px]/[1.35] font-medium text-[#7fe3f5]">
                {`${field} coach`}
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a className={tcButton("amber")} href="#register">
            Meet them live. Save my seat
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={SECTION_ALT} id="faq">
      <div className={WRAP}>
        <div className="text-center">
          <span className={EYEBROW}>Questions</span>
          <h2 className={`${HEADING} mx-auto`}>Questions people ask</h2>
        </div>
        <div className="mx-auto mt-[46px] grid max-w-[860px] gap-2.5">
          {FAQS.map(({ question, answer }) => (
            <details
              key={question}
              className="tc-glass group rounded-[18px] px-6 transition-shadow duration-250 open:shadow-[inset_0_0_0_1px_rgba(127,227,245,.35)]"
            >
              <summary className="tc-font-head flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-[17px]/[1.35] font-bold text-white after:grid after:size-8 after:flex-none after:place-items-center after:rounded-[10px] after:bg-[#e8a020]/12 after:text-[22px] after:text-[#e8a020] after:transition-transform after:duration-250 after:ease-[cubic-bezier(0.2,0.8,0.2,1)] after:content-['+'] group-open:after:rotate-45 [&::-webkit-details-marker]:hidden">
                {question}
              </summary>
              <p className="mb-[22px] text-[#a9c6cd]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-[150px] text-center before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_60%_60%_at_50%_60%,rgba(27,127,153,.45),transparent_70%),radial-gradient(ellipse_30%_30%_at_50%_70%,rgba(232,160,32,.25),transparent_70%)]">
      <div className={WRAP}>
        <h2 className="relative mx-auto max-w-[980px] text-[clamp(34px,max(6.4vw,min(10.8vw,42px)),92px)] font-black tracking-[-.045em] text-white">
          Your UK tech job <span className="text-[#e8a020]">starts here.</span>
        </h2>
        <p className="relative mt-5 mb-9 text-[20px] text-[#a9c6cd]">
          One free session. A clear plan to get hired.
        </p>
        <a className={tcButton("amber", "lg")} href="#register">
          Save my free seat <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export function Footer({ inert }: { inert?: boolean }) {
  return (
    <footer
      className="relative z-2 border-t border-white/9 pt-[30px] pb-[110px] min-[761px]:pb-[30px]"
      inert={inert || undefined}
    >
      <div
        className={`${WRAP} flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#a9c6cd]`}
      >
        <img
          src="/landing-pages/tech-career/logo.png"
          alt="Amdari"
          className="h-[22px] w-auto"
        />
        <span>
          growth@amdari.io · +44 7480 559224 ·{" "}
          <a href="https://www.amdari.io" className="text-[#fbe282] underline">
            www.amdari.io
          </a>
        </span>
      </div>
    </footer>
  );
}

export function MobileCta({
  cardRef,
  enabled,
  inert,
}: {
  cardRef: React.RefObject<HTMLDivElement | null>;
  enabled: boolean;
  inert?: boolean;
}) {
  const [cardVisible, setCardVisible] = useState(true);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      if (last) setCardVisible(last.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [cardRef]);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-60 ${enabled && !cardVisible ? "min-[761px]:hidden" : "hidden"}`}
      inert={inert || undefined}
    >
      <a className={`${tcButton("amber")} w-full`} href="#register">
        Save my free seat
      </a>
    </div>
  );
}
