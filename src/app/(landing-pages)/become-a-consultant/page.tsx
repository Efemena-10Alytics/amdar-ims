import Background from "@/components/_core/landing-pages/become-a-consultant/background";
import CareerPartners from "@/components/_core/landing-pages/become-a-consultant/careeer-partners";
import CareerPath from "@/components/_core/landing-pages/become-a-consultant/career-path";
import Hero from "@/components/_core/landing-pages/become-a-consultant/hero";
import NextCareerMove from "@/components/_core/landing-pages/become-a-consultant/next-career-move";
import SpeakToCareerCoach from "@/components/_core/landing-pages/become-a-consultant/speak-to-career-coach";
import TakeYourNextStep from "@/components/_core/landing-pages/become-a-consultant/take-your-next-step";
import Testimonials from "@/components/_core/landing-pages/become-a-consultant/testimonials";

const Page = () => {
    return (
        <>
            <Hero />
            <NextCareerMove />
            <CareerPath />
            <CareerPartners />
            <Testimonials />
            <Background />
            <TakeYourNextStep />
            <SpeakToCareerCoach />
        </>
    );
};

export default Page;
