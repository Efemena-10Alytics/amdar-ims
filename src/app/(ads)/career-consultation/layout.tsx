import type { Metadata } from "next";
import { JetBrains_Mono, Montserrat, Questrial } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-jl-head",
  display: "swap",
});

const questrial = Questrial({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jl-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jl-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "Free Job Lab | Amdari",
  },
  description:
    "Join Amdari's free live Job Lab with career coaches. Get a CV that gets callbacks, more interview invites and answers that win job offers.",
  keywords:
    "UK Job Lab, UK career consultation, career coaching UK, CV revamp, UK job search, visa sponsorship jobs, tech career UK",
  openGraph: {
    title: "Free Job Lab | Amdari",
    description:
      "Join Amdari's free live Job Lab with career coaches. Get a CV that gets callbacks, more interview invites and answers that win job offers.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Job Lab | Amdari",
    description:
      "Join Amdari's free live Job Lab with career coaches. Get a CV that gets callbacks, more interview invites and answers that win job offers.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${montserrat.variable} ${questrial.variable} ${jetbrainsMono.variable}`}
    >
      {children}
    </div>
  );
}
