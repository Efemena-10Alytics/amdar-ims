import type { Metadata } from "next";
import { JetBrains_Mono, Montserrat, Questrial } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-tc-head",
  display: "swap",
});

const questrial = Questrial({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-tc-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-tc-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "Free UK Tech Career Session | Amdari",
  },
  description:
    "Join a free live session with UK tech career coaches. Pick from 10 careers UK employers are hiring for right now, and get the plan that helped 1,000+ people get hired in 2026.",
  keywords:
    "UK tech career session, UK portfolio project, visa sponsorship jobs, data analytics, business analysis, project management, cybersecurity, career switch UK",
  openGraph: {
    title: "Free UK Tech Career Session | Amdari",
    description:
      "Join a free live session with UK tech career coaches. Pick from 10 careers UK employers are hiring for right now, and get the plan that helped 1,000+ people get hired in 2026.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free UK Tech Career Session | Amdari",
    description:
      "Join a free live session with UK tech career coaches. Pick from 10 careers UK employers are hiring for right now, and get the plan that helped 1,000+ people get hired in 2026.",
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
