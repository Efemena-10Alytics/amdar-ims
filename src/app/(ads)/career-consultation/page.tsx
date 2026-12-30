"use client";

import { useRef, useState } from "react";
import {
  RegistrationOverlay,
  useJobLabRegistration,
} from "./_components/Registration";
import {
  Coaches,
  Employers,
  Faq,
  FinalCta,
  Footer,
  Header,
  Hero,
  MobileCta,
  Outcomes,
  PainPoints,
  ScrollProgress,
  Stories,
  Ticker,
} from "./_components/Sections";
import VideoDialog, { type VideoSelection } from "./_components/VideoDialog";
import "./job-lab.css";

export default function CareerConsultationPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const registration = useJobLabRegistration();
  const [video, setVideo] = useState<VideoSelection | null>(null);

  return (
    <div className="jl-page">
      <ScrollProgress />
      <div inert={registration.overlayOpen || undefined}>
        <Ticker />
        <Header />
        <main id="top">
          <Hero
            formRef={formRef}
            registration={registration}
            onPlayVideo={setVideo}
          />
          <Employers />
          <Outcomes />
          <PainPoints />
          <Stories onPlayVideo={setVideo} />
          <Coaches />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <MobileCta formRef={formRef} enabled={registration.step === 1} />
      </div>
      <RegistrationOverlay registration={registration} />
      {video && <VideoDialog video={video} onClose={() => setVideo(null)} />}
    </div>
  );
}
