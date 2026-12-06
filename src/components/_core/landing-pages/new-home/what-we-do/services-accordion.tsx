"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const ServicesAccordion = ({
    items,
    defaultOpen = false,
}: {
    items: readonly string[];
    defaultOpen?: boolean;
}) => {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="mt-8 rounded-2xl bg-[#0C3942] px-4 py-4 min-[601px]:hidden">
            <button
                type="button"
                className="flex w-full items-center justify-between text-sm font-medium text-white"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
            >
                Services
                {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
            </button>
            {open ? (
                <ul className="mt-4 space-y-3">
                    {items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-snug text-white/85">
                            <span className="mt-[0.55em] h-px w-3 shrink-0 bg-white/45" aria-hidden />
                            {item}
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
};

export default ServicesAccordion;
