import type { ReactNode } from "react";
export type LogoData = {
  ariaexpanded?: string;
  ariaLabel: string;
  id: string;
  label?: string;
  datalucide: string;
  icon: ReactNode;
};
/** A logo. */
export default function Logo({ d, cids }: { d: LogoData; cids: string[] }) {
  return (
    <button data-cid={cids[0]} className="w-7 h-7 flex rounded-md justify-center items-center text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer max-md:w-10 max-md:h-10" data-component="button" aria-expanded={d.ariaexpanded} aria-label={d.ariaLabel} id={d.id} title={d.label} type="button">
      <svg data-cid={cids[1]} className="w-auto h-4 block overflow-hidden max-md:h-[1.1875rem]" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide={d.datalucide}>{d.icon}</svg>
    </button>
  );
}
