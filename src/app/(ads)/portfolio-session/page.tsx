"use client";

import { useEffect, useRef, useState } from "react";
import {
  RegisterCard,
  RegistrationOverlay,
  useTechCareerRegistration,
} from "./_components/Registration";
import {
  Careers,
  Coaches,
  Faq,
  FinalCta,
  Footer,
  Header,
  Hero,
  Logos,
  MobileCta,
  Pains,
  ScrollProgress,
  Stats,
  Stories,
} from "./_components/Sections";
import {
  prefersReducedMotion,
  VideoPlayer,
  type VideoState,
} from "./_components/ui";
import type { VideoProvider } from "./_data/content";
import "./tech-career.css";

export default function PortfolioSessionPage() {
  const registration = useTechCareerRegistration();
  const { overlayOpen, cardView, setAnswer } = registration;
  const [video, setVideo] = useState<VideoState>({
    id: "",
    name: "",
    provider: "youtube",
    open: false,
  });
  const cardRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", overlayOpen);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [overlayOpen]);

  function chooseCareer(zohoCareer: string) {
    setAnswer("career", zohoCareer);
    const reduced = prefersReducedMotion();
    cardRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
    setTimeout(
      () => {
        const input = nameRef.current;
        if (input && !input.value) input.focus({ preventScroll: true });
      },
      reduced ? 0 : 600
    );
  }

  function playVideo(id: string, name: string, provider: VideoProvider) {
    setVideo({ id, name, provider, open: true });
  }

  return (
    <div className="tc-page">
      <ScrollProgress />
      <Header inert={overlayOpen} />
      <main id="top" inert={overlayOpen || undefined}>
        <Hero>
          <RegisterCard
            registration={registration}
            cardRef={cardRef}
            nameRef={nameRef}
          />
        </Hero>
        <Logos />
        <Stats />
        <Careers onChoose={chooseCareer} />
        <Pains />
        <Stories onPlay={playVideo} />
        <Coaches />
        <Faq />
        <FinalCta />
      </main>
      <Footer inert={overlayOpen} />
      <RegistrationOverlay registration={registration} />
      <MobileCta
        cardRef={cardRef}
        enabled={cardView === "form"}
        inert={overlayOpen}
      />
      <VideoPlayer
        video={video}
        onClose={() => setVideo((current) => ({ ...current, open: false }))}
      />
    </div>
  );
}
