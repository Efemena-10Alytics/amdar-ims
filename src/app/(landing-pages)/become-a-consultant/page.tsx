import CareerPartners from "@/components/_core/landing-pages/become-a-consultant/careeer-partners";
import CareerPath from "@/components/_core/landing-pages/become-a-consultant/career-path";
import Hero from "@/components/_core/landing-pages/become-a-consultant/hero";
import NextCareerMove from "@/components/_core/landing-pages/become-a-consultant/next-career-move";
import Testimonials from "@/components/_core/landing-pages/become-a-consultant/testimonials";

const Page = () => {
    return (
        <>
            <Hero />
            <NextCareerMove />
            <CareerPath />
            <CareerPartners />
            <Testimonials />
        </>
    );
};

export default Page;
