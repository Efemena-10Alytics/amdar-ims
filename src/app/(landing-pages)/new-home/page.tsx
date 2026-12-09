// import AvailableConsultant from "@/components/_core/landing-pages/new-home/available-consultant";
import CompanyAndIndustriesPartners from "@/components/_core/landing-pages/new-home/company-and-industries-partners";
import BusinessChallenge from "@/components/_core/landing-pages/new-home/business-challenge";
import ClientImpact from "@/components/_core/landing-pages/new-home/client-impact";
import Hero from "@/components/_core/landing-pages/new-home/hero";
import Industries from "@/components/_core/landing-pages/new-home/industries";
import InsightAndPerspective from "@/components/_core/landing-pages/new-home/insight-and-perspective";
import OurNetwork from "@/components/_core/landing-pages/new-home/our-network";
import ResolveBusinessChallenge from "@/components/_core/landing-pages/new-home/resolve-business-challenge";
import SeeWhatIsPossible from "@/components/_core/landing-pages/new-home/see-what-is-posible";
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
      <SeeWhatIsPossible />
      <ClientImpact />
      <Testimonial />
      <OurNetwork />
      {/* <AvailableConsultant /> */}
      <CompanyAndIndustriesPartners />
      <Industries />
      <WhyAmdari />
      <InsightAndPerspective />
    </>
  );
};

export default Page;
