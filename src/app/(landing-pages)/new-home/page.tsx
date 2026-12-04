import BusinessChallenge from "@/components/_core/landing-pages/new-home/business-challenge";
import ClientImpact from "@/components/_core/landing-pages/new-home/client-impact";
import Hero from "@/components/_core/landing-pages/new-home/hero";
import ResolveBusinessChallenge from "@/components/_core/landing-pages/new-home/resolve-business-challenge";
import Testimonial from "@/components/_core/landing-pages/new-home/testimonial";
import WhatWeDo from "@/components/_core/landing-pages/new-home/what-we-do";

const Page = () => {
  return (
    <>
      <Hero />
      <WhatWeDo />
      {/* <BusinessChallenge /> */}
      <ResolveBusinessChallenge />
      <ClientImpact />
      <Testimonial />
    </>
  );
};

export default Page;
