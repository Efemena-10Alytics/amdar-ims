import BusinessChallenge from "@/components/_core/landing-pages/new-home/business-challenge";
import ClientImpact from "@/components/_core/landing-pages/new-home/client-impact";
import Hero from "@/components/_core/landing-pages/new-home/hero";
import Industries from "@/components/_core/landing-pages/new-home/industries";
import OurNetwork from "@/components/_core/landing-pages/new-home/our-network";
import ResolveBusinessChallenge from "@/components/_core/landing-pages/new-home/resolve-business-challenge";
import Testimonial from "@/components/_core/landing-pages/new-home/testimonial";
import WhatWeDo from "@/components/_core/landing-pages/new-home/what-we-do";
import WhyAmdari from "@/components/_core/landing-pages/new-home/why-amdari";

const Page = () => {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <BusinessChallenge />
      <ResolveBusinessChallenge />
      <ClientImpact />
      <Testimonial />
      <OurNetwork />
      <Industries />
      <WhyAmdari />
    </>
  );
};

export default Page;
