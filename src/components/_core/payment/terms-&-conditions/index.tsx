"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { Check, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ALL_AGREEMENTS_ACCEPTED,
  clearPendingAgreements,
  hasSignedInUser,
  savePendingAgreements,
  useAgreeToTerms,
} from "@/features/user/use-agree-to-terms";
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
  const navListRef = useRef<HTMLUListElement | null>(null);
  const sectionRefs = useRef<Partial<Record<NavItemId, HTMLElement>>>({});
  const reachedEndRef = useRef(false);
  const [activeId, setActiveId] = useState<NavItemId>("terms-and-conditions");
  const [hasReachedBottom, setHasReachedBottom] = useState(false);
  const { submitAgreements, isAgreeing, errorMessage } = useAgreeToTerms();

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeId),
  );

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

  useEffect(() => {
    const list = navListRef.current;
    const button = list?.querySelector<HTMLButtonElement>(
      `[data-nav-id="${activeId}"]`,
    );
    if (!list || !button || list.scrollWidth <= list.clientWidth) return;

    const left =
      button.offsetLeft - list.clientWidth / 2 + button.offsetWidth / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId]);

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
    clearPendingAgreements();
    onDecline?.();
    onOpenChange(false);
  };

  const handleAgree = async () => {
    if (isAgreeing) return;

    if (!hasSignedInUser()) {
      savePendingAgreements(ALL_AGREEMENTS_ACCEPTED);
      onAgree?.();
      onOpenChange(false);
      return;
    }

    try {
      await submitAgreements(ALL_AGREEMENTS_ACCEPTED);
      onAgree?.();
      onOpenChange(false);
    } catch {
      // errorMessage is set by the hook
    }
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

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-4 p-4 sm:p-5 md:grid-cols-[200px_minmax(0,1fr)] md:grid-rows-1 md:gap-6 md:p-6 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-8 xl:p-8">
          <nav className="h-fit min-w-0 rounded-2xl bg-[#F8FAFC] p-2 xl:p-3">
            <ul
              ref={navListRef}
              className="flex gap-1 overflow-x-auto md:block md:space-y-0.5 md:overflow-visible"
            >
              {NAV_ITEMS.map((item, index) => {
                const passed = index < activeIndex;
                const selected = index === activeIndex;
                return (
                  <li key={item.id} className="shrink-0 md:shrink">
                    <button
                      type="button"
                      data-nav-id={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-2 py-2 text-left text-xs leading-4 whitespace-nowrap transition-colors md:w-full md:whitespace-normal xl:gap-3 xl:px-3 xl:py-2.5 xl:text-sm xl:leading-5 xl:whitespace-nowrap",
                        selected && "font-semibold text-[#092A31]",
                        passed && "font-medium text-[#092A31]",
                        !selected &&
                          !passed &&
                          "text-[#8B9BA3] hover:text-[#52616B]",
                      )}
                    >
                      <span className="flex size-4 shrink-0 items-center justify-center xl:size-5">
                        {passed ? (
                          <span
                            className="flex size-4 items-center justify-center rounded-full bg-[#D7EEF4] xl:size-5"
                            aria-hidden
                          >
                            <Check
                              className="size-2.5 text-primary xl:size-3"
                              strokeWidth={3}
                            />
                          </span>
                        ) : (
                          <span
                            className={cn(
                              "flex size-4 items-center justify-center rounded-full text-[10px] font-semibold leading-none xl:size-5 xl:text-[11px]",
                              selected
                                ? "bg-[#156374] text-white"
                                : "bg-[#E8EFF1] text-[#8B9BA3]",
                            )}
                            aria-hidden
                          >
                            {index + 1}
                          </span>
                        )}
                      </span>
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
            className="min-h-0 overflow-y-auto pr-2 text-[#52616B] md:pr-3 [&_h2]:text-xl [&_h3]:text-sm [&_h4]:text-[13px] [&_ol]:text-[13px] [&_ol]:leading-6 [&_p]:text-[13px] [&_p]:leading-6 [&_table]:text-[13px] xl:[&_h2]:text-2xl xl:[&_h3]:text-base xl:[&_h4]:text-[15px] xl:[&_ol]:text-[15px] xl:[&_ol]:leading-7 xl:[&_p]:text-[15px] xl:[&_p]:leading-7 xl:[&_table]:text-[15px]"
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

        {errorMessage ? (
          <p className="px-4 py-2 text-sm text-destructive" role="alert">
            {errorMessage}
          </p>
        ) : null}
        <div className="grid grid-cols-2">
          <Button
            type="button"
            variant="ghost"
            onClick={handleDecline}
            disabled={isAgreeing}
            className="h-14 rounded-none border-t border-r border-[#E4EBED] bg-[#F7F9FA] text-base font-medium text-[#7B8B92] hover:bg-[#EEF2F3] xl:h-16 xl:text-lg"
          >
            Decline
          </Button>
          <Button
            type="button"
            onClick={handleAgree}
            disabled={!hasReachedBottom || isAgreeing}
            className="h-14 rounded-none border-t border-primary bg-primary text-base font-medium text-[#F3D37A] hover:bg-primary/90 disabled:bg-primary/80 disabled:text-[#F3D37A]/45 xl:h-16 xl:text-lg"
          >
            {isAgreeing ? "Saving…" : "Agree"}
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default TermsConditionDialog;
