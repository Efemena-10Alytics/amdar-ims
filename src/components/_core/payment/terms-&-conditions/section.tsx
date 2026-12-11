import type { ReactNode } from "react";

export function Part({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-4 text-base font-bold text-[#092A31]">{children}</h3>
  );
}

export function Clause({ children }: { children: ReactNode }) {
  return (
    <h4 className="pt-2 text-[15px] font-semibold text-[#092A31]">
      {children}
    </h4>
  );
}

export function Copy({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-7">{children}</p>;
}
