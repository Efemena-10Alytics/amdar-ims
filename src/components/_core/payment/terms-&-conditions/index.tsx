"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AutoDebitPolicy } from "./auto-debting-policy";
import { RefundPolicy } from "./refund-policy";
import { ProgramSwitchingPolicy } from "./program-switching-policy";
import { TermsAndCondition } from "./terms-and-condition";

interface TermsConditionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAgree?: () => void;
  onDecline?: () => void;
}

const NAV_ITEMS = [
  { id: "terms-and-conditions", title: "Terms and Conditions" },
  { id: "program-switching", title: "Program Switching Policy" },
  { id: "auto-debit", title: "Auto Debit Policy" },
  { id: "refund-policy", title: "Refund Policy" },
] as const;

type NavItemId = (typeof NAV_ITEMS)[number]["id"];

const SECTIONS: Record<NavItemId, ComponentType> = {
  "terms-and-conditions": TermsAndCondition,
  "program-switching": ProgramSwitchingPolicy,
  "auto-debit": AutoDebitPolicy,
  "refund-policy": RefundPolicy,
};

const BOTTOM_THRESHOLD = 24;

export function TermsConditionDialog({
  open,
  onOpenChange,
  onAgree,
  onDecline,
}: TermsConditionDialogProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Partial<Record<NavItemId, HTMLElement>>>({});
  const reachedEndRef = useRef(false);
  const [activeId, setActiveId] = useState<NavItemId>("terms-and-conditions");
  const [hasReachedBottom, setHasReachedBottom] = useState(false);

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  const syncFromScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el || el.clientHeight < 1) return;

    const contentHeight = el.firstElementChild?.scrollHeight ?? 0;
    if (contentHeight < 1) return;

    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const isScrollable = contentHeight > el.clientHeight + 1;

    if (isScrollable && distanceFromBottom <= BOTTOM_THRESHOLD) {
      reachedEndRef.current = true;
    }

    setHasReachedBottom(reachedEndRef.current || !isScrollable);

    const containerTop = el.getBoundingClientRect().top;
    let current: NavItemId = NAV_ITEMS[0].id;
    for (const item of NAV_ITEMS) {
      const section = sectionRefs.current[item.id];
      if (!section) continue;
      const top = section.getBoundingClientRect().top - containerTop;
      if (top <= 80) current = item.id;
    }
    setActiveId(current);
  }, []);

  useEffect(() => {
    if (!open) {
      reachedEndRef.current = false;
      setHasReachedBottom(false);
      setActiveId("terms-and-conditions");
      return;
    }

    const el = scrollContainerRef.current;
    if (!el) return;

    const frame = requestAnimationFrame(() => {
      el.scrollTop = 0;
      syncFromScroll();
    });

    const observer = new ResizeObserver(() => syncFromScroll());
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [open, syncFromScroll]);

  const scrollToSection = (id: NavItemId) => {
    const container = scrollContainerRef.current;
    const section = sectionRefs.current[id];
    setActiveId(id);
    if (!container || !section) return;

    const top =
      section.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop;
    container.scrollTo({ top, behavior: "smooth" });
  };

  const handleDecline = () => {
    onDecline?.();
    onOpenChange(false);
  };

  const handleAgree = () => {
    onAgree?.();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="z-[200]"
        className="z-[200] flex min-h-[80vh] max-h-[92vh] w-[96vw] max-w-6xl! flex-col gap-0 overflow-hidden rounded-2xl border-0 p-0"
      >
        <DialogTitle className="sr-only">{activeItem.title}</DialogTitle>
        <DialogDescription className="sr-only">
          Read and accept Amdari terms and conditions to continue payment.
        </DialogDescription>

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-4 p-4 sm:p-5 md:grid-cols-[320px_minmax(0,1fr)] md:grid-rows-1 md:gap-8 md:p-8">
          <nav className="h-fit rounded-2xl bg-[#F3F6F7] p-3">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const selected = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm whitespace-normal transition-colors md:whitespace-nowrap",
                        selected
                          ? "font-semibold text-[#092A31]"
                          : "text-[#8B9BA3] hover:text-[#52616B]",
                      )}
                    >
                      <span
                        className={cn(
                          "size-4 shrink-0 rounded-full border",
                          selected
                            ? "border-primary bg-primary"
                            : "border-[#C5D0D4] bg-white",
                        )}
                        aria-hidden
                      />
                      {item.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            ref={scrollContainerRef}
            onScroll={syncFromScroll}
            className="min-h-0 overflow-y-auto pr-2 text-[#52616B] md:pr-3"
          >
            <div>
              {NAV_ITEMS.map((item, index) => {
                const Section = SECTIONS[item.id];
                return (
                  <section
                    key={item.id}
                    id={item.id}
                    ref={(node) => {
                      sectionRefs.current[item.id] = node ?? undefined;
                    }}
                    className={cn(
                      index > 0 && "mt-10 border-t border-[#E4EBED] pt-10",
                    )}
                  >
                    <Section />
                  </section>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2">
          <Button
            type="button"
            variant="ghost"
            onClick={handleDecline}
            className="h-16 rounded-none border-t border-r border-[#E4EBED] bg-[#F7F9FA] text-lg font-medium text-[#7B8B92] hover:bg-[#EEF2F3]"
          >
            Decline
          </Button>
          <Button
            type="button"
            onClick={handleAgree}
            disabled={!hasReachedBottom}
            className="h-16 rounded-none border-t border-primary bg-primary text-lg font-medium text-[#F3D37A] hover:bg-primary/90 disabled:bg-primary/80 disabled:text-[#F3D37A]/45"
          >
            Agree
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default TermsConditionDialog;
