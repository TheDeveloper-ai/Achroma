import type { ReactNode } from "react";
import type { MediaLink2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaLink2Data = {
  datalucide: string;
  icon: ReactNode;
  label: string;
};
/** A linked media tile. */
export default function MediaLink2({ d, cids, styles }: { d: MediaLink2Data; cids: string[]; styles: MediaLink2Styles }) {
  return (
    <button data-cid={cids[0]} className={cn("h-7.5 border border-solid border-border flex px-3.5 rounded-[999px] items-center gap-2 text-color-004 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] font-medium leading-4 text-center bg-color-005 cursor-pointer max-md:h-9.5 max-md:text-[0.9375rem] max-md:leading-[1.1875rem]", styles.className)} data-component="button" type="button">
      <svg data-cid={cids[1]} className="w-auto h-4 block shrink-0 overflow-hidden" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide={d.datalucide}>{d.icon}</svg>
      {d.label}
    </button>
  );
}
