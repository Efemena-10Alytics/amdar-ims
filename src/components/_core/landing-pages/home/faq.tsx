"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Aos from "aos";

const Faq = () => {
  const [openItems, setOpenItems] = useState<number[]>([1]);
  React.useEffect(() => {
    Aos.init({ once: true, duration: 600 });
    const timer = window.setTimeout(() => Aos.refresh(), 100);
    return () => window.clearTimeout(timer);
  }, []);

  const faqs = [
    {
      id: 1,
      question: "What is Amdari and what do you offer?",
      answer:
        "Amdari is a workforce development platform focused on bridging the gap between learning and real-world experience. We provide hands-on programs, career mentorship, CV revamps, interview preparation, and tools to help you secure your dream tech role.",
    },
    {
      id: 2,
      question: "Who is Amdari for?",
      answer:
        "Amdari is for early-career professionals, recent graduates, career switchers, and individuals looking to gain practical experience and stand out in the tech job market.",
    },
    {
      id: 3,
      question: "How does the Amdari consulting program work?",
      answer:
        "Our consulting programs provide experience by placing participants in real-world projects with partner organizations for 6 months. You'll receive mentorship, skill development, and portfolio building tools.",
    },
    {
      id: 4,
      question:
        "Do I need prior experience to join Amdari's consulting programs?",
      answer:
        "While foundational knowledge in your chosen career path is helpful, our programs are designed to help participants gain practical experience regardless of their starting point.",
    },
    {
      id: 5,
      question: "What fields does Amdari offer consulting in?",
      answer:
        "We currently offer consulting programs in fields like Data Analytics, Data Science, Cybersecurity, Data Engineering, Project Management, Business Analysis, HR Analytics, and Financial Analytics.",
    },
    {
      id: 6,
      question: "Is Amdari's consulting program remote or on-site?",
      answer:
        "Our programs are remote, allowing you to gain real-world experience from anywhere in the world.",
    },
  ];

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="bg-white text-[#092A31]">
      <div className="mx-auto grid w-full max-w-400 items-start gap-10 px-4 py-16 sm:py-20 xl:px-16 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 lg:py-24 xl:gap-24">
        <div data-aos="fade-up" data-aos-offset="0">
          <p className="text-xs tracking-[0.18em] text-[#8E7449] uppercase">FAQ</p>
          <h2 className="mt-4 max-w-md font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[#092A31] sm:text-5xl lg:text-[52px]">
            <span className="block font-display">Frequently Asked</span>
            <span className="block font-display">Questions.</span>
          </h2>
        </div>

        <div data-aos="fade-up" data-aos-delay="80" data-aos-offset="0">
          {faqs.map((faq) => {
            const isOpen = openItems.includes(faq.id);
            return (
              <div key={faq.id} className="border-b border-[#E6E8EA]">
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[15px] leading-snug font-medium text-[#092A31] sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                      isOpen
                        ? "bg-[#092A31] text-white"
                        : "bg-[#FBF6EA] text-[#092A31]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="size-3.5" strokeWidth={2} />
                    ) : (
                      <Plus className="size-3.5" strokeWidth={2} />
                    )}
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-5 text-sm leading-relaxed text-[#6B7280]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
