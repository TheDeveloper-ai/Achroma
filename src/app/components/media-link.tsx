import type { ReactNode } from "react";
import type { MediaLinkStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaLinkData = {
  ariaLabel: string;
  label: string;
  datalucide: string;
  icon: ReactNode;
  label2: string;
};
/** A linked media tile. */
export default function MediaLink({ d, cids, styles }: { d: MediaLinkData; cids: string[]; styles: MediaLinkStyles }) {
  return (
    <button data-cid={cids[0]} className={cn("h-8.5 flex px-2.5 rounded-[9px] items-center gap-2.5 text-color-001 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] font-medium leading-4 text-center cursor-pointer max-md:invisible", styles.className)} data-component="button" aria-label={d.ariaLabel} title={d.label} type="button">
      <svg data-cid={cids[1]} className="w-auto h-4 block shrink-0 overflow-hidden max-md:invisible" data-component="icon" aria-hidden="true" fill="none" height="24" stroke="currentColor" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide={d.datalucide}>{d.icon}</svg>
      <span data-cid={cids[2]} className="block max-md:invisible">
        {d.label2}
      </span>
    </button>
  );
}
