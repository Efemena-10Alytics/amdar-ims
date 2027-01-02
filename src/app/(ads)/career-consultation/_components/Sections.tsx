/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  COACHES,
  EMPLOYERS,
  FAQS,
  LESSONS,
  OUTCOMES,
  PAIN_POINTS,
  STORIES,
} from "../_data/content";
import {
  RegisterCard,
  type JobLabRegistrationState,
} from "./Registration";
import {
  ArrowBadge,
  Button,
  ChatIcon,
  CountUp,
  CrossIcon,
  ListIcon,
  prefersReducedMotion,
  Reveal,
  SectionHeading,
  SendIcon,
  StarIcon,
  VideoThumb,
} from "./ui";
import type { VideoSelection } from "./VideoDialog";

const TICKER_MESSAGES = [
  "Free live Job Lab",
  "Saturdays",
  "Hosted by career coaches",
  "CV · LinkedIn · Interviews",
  "4,000+ professionals helped into tech",
];

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!ref.current) return;
        const page = document.documentElement;
        const progress =
          page.scrollTop / (page.scrollHeight - page.clientHeight || 1);
        ref.current.style.transform = `scaleX(${progress})`;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="fixed top-0 left-0 z-90 h-[3px] w-full origin-left bg-linear-to-r/srgb from-[#5be7ff] to-[#e8a020] motion-reduce:hidden"
    />
  );
}

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="jl-font-mono overflow-hidden bg-[#e8a020] text-[12.5px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-[#031216] uppercase"
    >
      <div className="jl-animate-ticker inline-flex gap-10 py-[11px] pr-10">
        {[...TICKER_MESSAGES, ...TICKER_MESSAGES].map((message, index) => (
          <span
            key={index}
            className="before:mr-10 before:align-[2px] before:text-[9px] before:content-['◆']"
          >
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { href: "#outcomes", label: "What you get" },
  { href: "#stories", label: "Stories" },
  { href: "#hosts", label: "Career coaches" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#020d10]/72 backdrop-blur-lg">
      <div className="jl-wrap flex h-[72px] items-center justify-between gap-2 min-[361px]:gap-4">
        <a href="#top" aria-label="Amdari home" className="min-w-0">
          <img
            src="/landing-pages/job-lab/logo.png"
            alt="Amdari"
            className="h-7 w-auto object-contain object-left"
          />
        </a>
        <nav className="flex shrink-0 items-center gap-7">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="jl-font-mono hidden text-[12.5px] leading-[normal] font-semibold tracking-[0.08em] text-[#9fbdc4] uppercase hover:text-[#5be7ff] min-[821px]:block"
            >
              {label}
            </a>
          ))}
          <Button href="#register" size="sm">
            Save my free seat
          </Button>
        </nav>
      </div>
    </header>
  );
}

const PIPELINE_STAGES = [
  { label: "Applied", Icon: SendIcon },
  { label: "Shortlisted", Icon: ListIcon },
  { label: "Interviewed", Icon: ChatIcon },
  { label: "Hired", Icon: StarIcon },
];

function Pipeline() {
  return (
    <div
      role="group"
      aria-label="Applied, shortlisted, interviewed, hired"
      className="jl-animate-flow relative z-2 mx-auto mt-[52px] grid max-w-[980px] grid-cols-4 px-2 before:absolute before:inset-x-[12.5%] before:top-[27px] before:h-0.5 before:bg-white/15 after:absolute after:top-[26px] after:left-[12.5%] after:h-1 after:w-3/4 after:bg-[linear-gradient(90deg,transparent,#5be7ff,#e8a020,transparent)] after:bg-size-[30%_100%] after:bg-no-repeat after:drop-shadow-[0_0_6px_#5be7ff]"
    >
      {PIPELINE_STAGES.map(({ label, Icon }) => (
        <div
          key={label}
          className="group relative flex flex-col items-center gap-3"
        >
          <span className="grid size-14 place-items-center rounded-[18px] bg-[#061a1f] text-white inset-ring inset-ring-white/15 group-last:bg-[#e8a020] group-last:text-[#031216] group-last:shadow-[0_0_30px_rgb(232_160_32/0.7)] group-last:inset-ring-0">
            <Icon />
          </span>
          <b className="jl-font-mono text-[10px] leading-[normal] font-bold tracking-normal text-[#9fbdc4] uppercase group-last:text-[#e8a020] min-[561px]:text-[12px] min-[561px]:tracking-[0.08em]">
            {label}
          </b>
        </div>
      ))}
    </div>
  );
}

const JERRY: VideoSelection = {
  id: "5by-nylIolQ",
  title: "Jerry, Data Analyst",
  provider: "youtube",
};

const TILE =
  "relative overflow-hidden rounded-[28px] bg-[#061a1f] inset-ring inset-ring-white/8";
const TILE_LABEL =
  "jl-font-mono text-[11.5px] leading-[1.3] font-semibold tracking-[0.12em] text-[#5be7ff] uppercase";
const TILE_TEXT = "mt-2 text-[15px] text-[#9fbdc4]";

export function Hero({
  formRef,
  registration,
  onPlayVideo,
}: {
  formRef: React.RefObject<HTMLDivElement | null>;
  registration: JobLabRegistrationState;
  onPlayVideo: (video: VideoSelection) => void;
}) {
  return (
    <section className="jl-bg-hero-glow overflow-hidden pt-20 pb-10 text-center">
      <div className="jl-wrap">
        <span className="jl-font-mono relative z-2 inline-flex items-center gap-2.5 rounded-full bg-white/4 py-[7px] pr-3.5 pl-[7px] text-[12.5px] leading-none font-semibold tracking-[0.06em] text-white inset-ring inset-ring-white/15">
          <b className="rounded-full bg-[#5be7ff] px-2.5 py-1.5 font-bold text-[#031216]">
            FREE
          </b>
          LIVE JOB LAB · SATURDAYS · UK AND NORTH AMERICA
        </span>

        <h1 className="relative z-2 mx-auto mt-[26px] max-w-[1120px] text-[clamp(44px,7.2vw,104px)] leading-[0.95] font-black tracking-[-0.05em]">
          Turn applications into interviews, and interviews into{" "}
          <span className="relative inline-block text-[#e8a020] after:absolute after:inset-x-0 after:bottom-[0.04em] after:h-[0.1em] after:rounded-[9px] after:bg-[#e8a020] after:opacity-35">
            job offers.
          </span>
        </h1>

        <p className="relative z-2 mx-auto mt-[26px] max-w-[760px] text-[clamp(17px,1.6vw,21px)] text-[#9fbdc4]">
          Join Amdari&apos;s free live Job Lab. Career coaches fix what&apos;s
          holding your CV back, show you how to get shortlisted, and prepare you
          to win the interview.
        </p>

        <Pipeline />

        <div className="relative z-2 mt-16 grid gap-4 text-left min-[641px]:grid-cols-2 min-[1061px]:grid-cols-[1.25fr_0.9fr_0.85fr]">
          <RegisterCard cardRef={formRef} registration={registration} />

          <Reveal
            spotlight
            className={`${TILE} flex flex-col justify-between gap-5 p-[22px] min-[561px]:p-7`}
          >
            <div className="flex">
              {[
                "/landing-pages/job-lab/coaches/efemena.jpg",
                "/landing-pages/job-lab/coaches/omowunmi.jpg",
                "/landing-pages/job-lab/coaches/blessing.jpg",
              ].map((image) => (
                <img
                  key={image}
                  src={image}
                  alt=""
                  className="-ml-[18px] size-[74px] rounded-full border-3 border-[#061a1f] object-cover object-top shadow-[0_0_0_1px_#5be7ff] first:ml-0"
                />
              ))}
            </div>
            <div>
              <span className={TILE_LABEL}>Hosted by career coaches</span>
              <h3 className="mt-2 text-[24px] leading-[1.15]">
                Efemena, Omowunmi and Blessing
              </h3>
              <p className={TILE_TEXT}>
                Career coaches who&apos;ve helped 4,000+ professionals move into
                tech.
              </p>
            </div>
          </Reveal>

          <Reveal
            spotlight
            className={`${TILE} jl-bg-stat p-[22px] min-[561px]:p-7`}
          >
            <span className={TILE_LABEL}>Proof</span>
            <CountUp
              end={1000}
              className="jl-font-head text-[clamp(48px,5.6vw,76px)] leading-none font-black tracking-[-0.05em] text-[#e8a020]"
            />
            <p className={TILE_TEXT}>
              people hired in 2026, at the NHS, UK Civil Service, Deloitte and
              more
            </p>
          </Reveal>

          <Reveal
            spotlight
            className={`${TILE} col-span-full grid min-h-[230px] items-stretch p-[22px] min-[561px]:p-0 min-[641px]:grid-cols-[200px_1fr] min-[1061px]:col-[2/4]`}
          >
            <VideoThumb
              image="/landing-pages/job-lab/stories/jerry.jpg"
              name="Jerry"
              onPlay={() => onPlayVideo(JERRY)}
              className="h-full min-h-[230px]"
              imageClassName="object-top"
            />
            <div className="flex flex-col justify-center px-7 py-[26px]">
              <span className={TILE_LABEL}>Watch · Jerry, Data Analyst</span>
              <q className="jl-font-head text-[20px] leading-[1.4] font-bold text-white [quotes:'“'_'”']">
                When I talked about my projects in interviews, they could
                relate. I got two job offers.
              </q>
              <small className="jl-font-mono mt-3 block text-[12.5px] leading-[normal] font-semibold text-[#fbe282]">
                UK Civil Service → Alberta Blue Cross, Canada
              </small>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Employers() {
  return (
    <section
      aria-label="Where Amdari consultants now work"
      className="overflow-hidden border-y border-white/8 py-[34px]"
    >
      <p className="jl-font-mono mb-[18px] text-center text-[11.5px] leading-none font-semibold tracking-[0.18em] text-[#9fbdc4]">
        AMDARI CONSULTANTS NOW WORK AT
      </p>
      <div
        aria-hidden="true"
        className="jl-animate-logos flex w-max gap-16 pr-16 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      >
        {[...EMPLOYERS, ...EMPLOYERS].map((name, index) => (
          <span
            key={index}
            className={`jl-font-head text-[28px] leading-none font-black tracking-[-0.02em] whitespace-nowrap uppercase ${
              index % 3 === 0
                ? "text-white/90"
                : "text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.45)]"
            }`}
          >
            {name}
          </span>
        ))}
      </div>
      <p className="sr-only">{EMPLOYERS.join(", ")}</p>
    </section>
  );
}

export function Outcomes() {
  return (
    <section id="outcomes" className="relative py-[120px]">
      <div className="jl-wrap grid gap-8 min-[961px]:grid-cols-[0.85fr_1.15fr] min-[961px]:gap-16">
        <div className="min-[961px]:sticky min-[961px]:top-[120px] self-start">
          <SectionHeading kicker="What you get from Job Lab">
            Everything between you and your next <em>job offer</em>, fixed live.
          </SectionHeading>
          <p className="mt-5 mb-7 max-w-[440px] text-[#9fbdc4]">
            Six things you&apos;ll leave Job Lab with, from the CV to the offer.
          </p>
          <Button href="#register">
            I need this <ArrowBadge />
          </Button>
        </div>

        <ol className="relative grid gap-4 pl-[34px] before:absolute before:inset-y-2 before:left-2.5 before:w-0.5 before:bg-linear-to-b/srgb before:from-[#5be7ff] before:to-[#e8a020] before:shadow-[0_0_10px_#5be7ff]">
          {OUTCOMES.map(({ title, text, tags }, index) => (
            <Reveal
              as="li"
              key={title}
              spotlight
              className="relative rounded-[22px] bg-[#061a1f] px-[26px] py-6 inset-ring inset-ring-white/8 before:absolute before:top-[30px] before:-left-[30px] before:size-3.5 before:rounded-full before:bg-[#020d10] before:shadow-[0_0_0_2px_#5be7ff,0_0_12px_#5be7ff] hover:shadow-[0_0_40px_-18px_rgb(91_231_255/0.8)] hover:inset-ring-[#5be7ff]/45"
            >
              <span className="jl-font-mono text-[12px] leading-[normal] font-semibold tracking-[0.1em] text-[#e8a020]">
                STEP {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 text-[23px]">{title}</h3>
              <p className="mt-2 mb-3 text-[15.5px] text-[#9fbdc4]">{text}</p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="jl-font-mono rounded-full bg-[#5be7ff]/7 px-[11px] py-[7px] text-[12px] leading-none font-medium text-[#5be7ff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PainPoints() {
  return (
    <section className="relative pt-5 pb-[120px]">
      <div className="jl-wrap">
        <SectionHeading kicker="Sound familiar?">
          You&apos;re not the problem. <em>Your job-search strategy is.</em>
        </SectionHeading>

        <div className="mt-12 grid gap-4 min-[821px]:grid-cols-2">
          {PAIN_POINTS.map((text) => (
            <Reveal
              key={text}
              className="flex items-center gap-4 rounded-[22px] bg-[#061a1f] px-6 py-[22px] inset-ring inset-ring-white/8"
            >
              <span className="grid size-10 flex-none place-items-center rounded-full bg-[rgb(255_80_80/0.12)] text-[#ff7a7a]">
                <CrossIcon />
              </span>
              <s className="jl-font-head text-[18px] leading-[1.4] font-bold text-white decoration-[rgb(255_90_90/0.7)] decoration-2">
                “{text}”
              </s>
            </Reveal>
          ))}
        </div>

        <Reveal className="jl-bg-fix mt-4 flex flex-wrap items-center justify-between gap-[22px] rounded-3xl px-[30px] py-7 inset-ring inset-ring-[#5be7ff]/35">
          <p className="flex-[1_1_440px] text-[clamp(17px,1.5vw,20px)] text-white">
            <strong>Walk away with a CV that gets callbacks,</strong> a strategy
            that gets you shortlisted, and answers that win the offer.
          </p>
          <Button href="#register">
            I want that <ArrowBadge />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

const ARROW_BTN =
  "size-[52px] rounded-full bg-[#061a1f] text-[20px] text-white inset-ring inset-ring-white/15 hover:text-[#5be7ff] hover:inset-ring-[#5be7ff]";

export function Stories({
  onPlayVideo,
}: {
  onPlayVideo: (video: VideoSelection) => void;
}) {
  const wallRef = useRef<HTMLDivElement>(null);

  function scrollWall(direction: number) {
    const wall = wallRef.current;
    if (!wall) return;
    wall.scrollBy({
      left: direction * wall.clientWidth * 0.8,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  return (
    <section id="stories" className="relative pt-10 pb-[120px]">
      <div className="jl-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionHeading kicker="Real people · real offers">
              They landed the job. <em>You&apos;re next.</em>
            </SectionHeading>
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous stories"
              className={ARROW_BTN}
              onClick={() => scrollWall(-1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next stories"
              className={ARROW_BTN}
              onClick={() => scrollWall(1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={wallRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pt-10 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STORIES.map((story) => (
            <Reveal
              as="article"
              key={story.videoId}
              spotlight
              className="relative flex shrink-0 grow-0 basis-[84%] snap-start flex-col overflow-hidden rounded-[26px] bg-[#061a1f] inset-ring inset-ring-white/8 min-[561px]:basis-80"
            >
              <VideoThumb
                image={story.image}
                name={story.name}
                onPlay={() =>
                  onPlayVideo({
                    id: story.videoId,
                    title: `${story.name}, ${story.role}`,
                    provider: story.videoProvider,
                  })
                }
                className="aspect-square"
                imageClassName="object-[center_25%]"
              >
                <span className="jl-font-mono absolute bottom-[26px] left-4 z-2 text-[12px] leading-none font-semibold text-white">
                  Watch {story.name}&apos;s story
                </span>
              </VideoThumb>
              <div className="flex flex-1 flex-col gap-3 px-5 pt-[18px] pb-[22px]">
                <div>
                  <h3 className="text-[17px] tracking-[-0.01em]">
                    {story.name} · {story.role}
                  </h3>
                  <div className="mt-[3px] text-[13px] leading-[1.35] text-[#9fbdc4]">
                    {story.context}
                  </div>
                </div>
                <div className="jl-font-head inline-flex flex-col gap-[5px] border-l-3 border-[#e8a020] py-0.5 pl-3 text-[15px] leading-tight font-extrabold text-[#fbe282]">
                  <small className="jl-font-mono text-[10.5px] leading-none font-semibold tracking-[0.12em] text-[#9fbdc4] uppercase">
                    What got {story.name} hired
                  </small>
                  {story.helpedBy}
                </div>
                <p className="text-[15px] leading-[1.55] text-[#dcebee]">
                  “{story.quote}”
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-2.5 text-[12.5px] text-[#9fbdc4]">
          Press play to hear what got each of them hired. Quotes are from
          recorded interviews, lightly edited for length. Individual outcomes;
          results vary.
        </p>
      </div>
    </section>
  );
}

export function Coaches() {
  return (
    <section id="hosts" className="relative py-[120px]">
      <div className="jl-wrap">
        <SectionHeading kicker="Your Job Lab career coaches">
          Learn from career coaches who&apos;ve helped{" "}
          <em>4,000+ professionals</em> move into tech.
        </SectionHeading>

        <div className="mt-[52px] grid gap-[18px] min-[901px]:grid-cols-3">
          {COACHES.map(({ name, title, image }) => (
            <Reveal
              as="article"
              key={name}
              spotlight
              className="group relative overflow-hidden rounded-[30px] bg-[#061a1f] inset-ring inset-ring-white/8"
            >
              <div className="relative aspect-[1/1.08] overflow-hidden after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:from-55% after:to-[#061a1f]">
                <img
                  src={image}
                  alt={`${name}, career coach`}
                  className="size-full object-cover object-top transition-transform duration-800 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105"
                />
              </div>
              <div className="relative z-2 -mt-[34px] px-[26px] pb-[26px]">
                <span className="jl-font-mono inline-block rounded-full bg-[#5be7ff] px-[11px] py-[7px] text-[11.5px] leading-none font-bold tracking-[0.1em] text-[#031216] uppercase">
                  Career coach
                </span>
                <h3 className="mt-3 text-[26px]">{name}</h3>
                <p className="mt-1.5 text-[14.5px] text-[#9fbdc4]">{title}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-[18px] grid grid-cols-2 gap-3 min-[901px]:grid-cols-4">
          {LESSONS.map((lesson, index) => (
            <Reveal
              key={lesson}
              className="rounded-[20px] bg-[#061a1f] p-5 text-[15.5px] leading-[1.4] font-bold text-white inset-ring inset-ring-white/8"
            >
              <b className="jl-font-mono mb-2 block text-[12px] leading-[normal] font-semibold text-[#e8a020]">
                {String(index + 1).padStart(2, "0")}
              </b>
              {lesson}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative pt-5 pb-[120px]">
      <div className="jl-wrap grid gap-7 min-[901px]:grid-cols-[0.8fr_1.2fr] min-[901px]:gap-14">
        <div>
          <SectionHeading kicker="Questions">Questions people ask</SectionHeading>
        </div>
        <div className="grid gap-2.5">
          {FAQS.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-[20px] bg-[#061a1f] px-6 inset-ring inset-ring-white/8 open:inset-ring-[#5be7ff]/40"
            >
              <summary className="jl-font-head flex min-h-11 list-none items-center justify-between gap-4 py-[22px] text-[17px] leading-[1.35] font-bold text-white after:flex-none after:font-mono after:text-[26px] after:leading-none after:font-normal after:text-[#5be7ff] after:transition-transform after:duration-250 after:ease-[cubic-bezier(0.2,0.8,0.2,1)] after:content-['+'] group-open:after:rotate-45 [&::-webkit-details-marker]:hidden">
                {question}
              </summary>
              <p className="mb-[22px] text-[#9fbdc4]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="jl-wrap">
      <Reveal className="jl-bg-final relative overflow-hidden rounded-[40px] bg-[#05181d] px-8 py-[90px] text-center inset-ring inset-ring-[#5be7ff]/30">
        <h2 className="mx-auto max-w-[960px] text-[clamp(40px,6vw,88px)] font-black tracking-[-0.05em]">
          Your next interview starts here.
        </h2>
        <p className="mt-[18px] mb-[34px] text-[20px] text-[#cfe5ea]">
          One free Job Lab. A clear plan to get hired.
        </p>
        <Button href="#register" size="lg">
          Save my free seat <ArrowBadge />
        </Button>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-[100px] border-t border-white/8 pt-9 pb-[110px] min-[821px]:pb-9">
      <div className="jl-wrap flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#9fbdc4]">
        <img
          src="/landing-pages/job-lab/logo.png"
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
  formRef,
  enabled,
}: {
  formRef: React.RefObject<HTMLDivElement | null>;
  enabled: boolean;
}) {
  const [formVisible, setFormVisible] = useState(true);

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setFormVisible(entry.isIntersecting)
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [formRef]);

  if (!enabled || formVisible) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-60 min-[821px]:hidden">
      <Button href="#register" className="w-full">
        Save my free seat
      </Button>
    </div>
  );
}
