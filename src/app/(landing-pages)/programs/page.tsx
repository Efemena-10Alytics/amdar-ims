import type { Metadata } from "next";
import { Suspense } from "react";
import Programmes from "@/components/_core/landing-pages/programs";

const PAGE_TITLE = "Choose & Explore A Career Path";
const PAGE_DESCRIPTION =
    "Each program runs for 4 months, with 5 major projects designed from real business challenges and are portfolio worthy.";

export const metadata: Metadata = {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    openGraph: {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
    },
};

const Page = () => {
    return (
        <Suspense fallback={null}>
            <Programmes />
        </Suspense>
    );
};

export default Page;
