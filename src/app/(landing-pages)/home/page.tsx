import AboutAmdari from "@/components/_core/landing-pages/new-home/about-amdari";
import CaseStudies from "@/components/_core/landing-pages/new-home/case-studies";
import Hero from "@/components/_core/landing-pages/new-home/hero";
import Industries from "@/components/_core/landing-pages/new-home/industries";
import InsideAmdari from "@/components/_core/landing-pages/new-home/inside-amdari";
import WhatWeDo from "@/components/_core/landing-pages/new-home/what-we-do";
import WhyAmdari from "@/components/_core/landing-pages/new-home/why-amdari";

const Page = () => {
  return (
    <>
      <Hero />
      <AboutAmdari />
      <WhatWeDo />
      <Industries />
      <CaseStudies />
      <InsideAmdari />
      <WhyAmdari />
    </>
  );
};

export default Page;
