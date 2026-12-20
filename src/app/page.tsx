import Icon from "./svgs/svg-icon";
import Icon2 from "./svgs/svg-icon2";
import Icon3 from "./svgs/svg-icon3";
import Icon4 from "./svgs/svg-icon4";
import Icon5 from "./svgs/svg-icon5";
import Icon6 from "./svgs/svg-icon6";
import MediaLink, { type MediaLinkData } from "./components/media-link";
import Logo, { type LogoData } from "./components/logo";
import Icon7 from "./svgs/svg-icon7";
import Icon8 from "./svgs/svg-icon8";
import Icon9 from "./svgs/svg-icon9";
import Illustration from "./svgs/svg-illustration";
import Icon10 from "./svgs/svg-icon10";
import MediaLink2, { type MediaLink2Data } from "./components/media-link2";
import { MediaLink_cids, Logo_cids, MediaLink2_cids } from "./_cids";
import { MediaLink_styles, MediaLink2_styles } from "./_styles";

const MediaLink_data: MediaLinkData[] = [
    { ariaLabel: "Games", label: "Games", datalucide: "gamepad-2", icon: <>
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
        <line x1="15" x2="15.01" y1="12" y2="12" />
        <line x1="18" x2="18.01" y1="10" y2="10" />
        <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </>, label2: "Games" },
    { ariaLabel: "Roblox", label: "Roblox", datalucide: "roblox", icon: <>
        <path d="M17.4 21.36 2.64 17.38 6.6 2.64 21.36 6.62Z" />
        <path d="M14.18 10.76 10.74 9.81 9.82 13.24 13.26 14.19Z" fill="currentColor" stroke="none" />
        </>, label2: "Roblox" },
    { ariaLabel: "Music", label: "Music", datalucide: "music", icon: <>
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
        <circle cx="18" cy="16" r="3" />
        <circle cx="6" cy="19" r="3" />
        </>, label2: "Music" },
    { ariaLabel: "Movies", label: "Movies", datalucide: "clapperboard", icon: <>
        <path d="m12.296 3.464 3.02 3.956" />
        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="m6.18 5.276 3.1 3.899" />
        </>, label2: "Movies" },
    { ariaLabel: "AI", label: "AI", datalucide: "cpu", icon: <>
        <path d="M12 20v2" />
        <path d="M12 2v2" />
        <path d="M17 20v2" />
        <path d="M17 2v2" />
        <path d="M2 12h2" />
        <path d="M2 17h2" />
        <path d="M2 7h2" />
        <path d="M20 12h2" />
        <path d="M20 17h2" />
        <path d="M20 7h2" />
        <path d="M7 20v2" />
        <path d="M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
        </>, label2: "AI" },
    { ariaLabel: "Chat", label: "Chat", datalucide: "message-circle", icon: <>
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        </>, label2: "Chat" },
    { ariaLabel: "VMs", label: "VMs", datalucide: "monitor", icon: <>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
        </>, label2: "VMs" },
    { ariaLabel: "Linkgen", label: "Linkgen", datalucide: "link-2", icon: <>
        <path d="M9 17H7A5 5 0 0 1 7 7h2" />
        <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
        <line x1="8" x2="16" y1="12" y2="12" />
        </>, label2: "Linkgen" },
    { ariaLabel: "Shop", label: "Shop", datalucide: "store", icon: <>
        <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
        <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
        <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
        </>, label2: "Shop" },
    { ariaLabel: "Settings", label: "Settings", datalucide: "settings", icon: <>
        <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
        <circle cx="12" cy="12" r="3" />
        </>, label2: "Settings" }
];
const Logo_data: LogoData[] = [
    { ariaexpanded: "true", ariaLabel: "Collapse sidebar", id: "f0-sidebar-toggle-btn", label: "Collapse sidebar", datalucide: "panel-left", icon: <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
        </> },
    { ariaLabel: "Back", id: "f0-nav-back-btn", datalucide: "arrow-left", icon: <>
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
        </> },
    { ariaLabel: "Forward", id: "f0-nav-forward-btn", datalucide: "arrow-right", icon: <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
        </> },
    { ariaLabel: "Refresh", id: "f0-nav-reload-btn", datalucide: "refresh-cw", icon: <>
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
        </> }
];
const MediaLink2_data: MediaLink2Data[] = [
    { datalucide: "gamepad-2", icon: <>
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
        <line x1="15" x2="15.01" y1="12" y2="12" />
        <line x1="18" x2="18.01" y1="10" y2="10" />
        <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </>, label: "Games" },
    { datalucide: "music", icon: <>
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
        <circle cx="18" cy="16" r="3" />
        <circle cx="6" cy="19" r="3" />
        </>, label: "Music" },
    { datalucide: "clapperboard", icon: <>
        <path d="m12.296 3.464 3.02 3.956" />
        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="m6.18 5.276 3.1 3.899" />
        </>, label: "Movies" },
    { datalucide: "cpu", icon: <>
        <path d="M12 20v2" />
        <path d="M12 2v2" />
        <path d="M17 20v2" />
        <path d="M17 2v2" />
        <path d="M2 12h2" />
        <path d="M2 17h2" />
        <path d="M2 7h2" />
        <path d="M20 12h2" />
        <path d="M20 17h2" />
        <path d="M20 7h2" />
        <path d="M7 20v2" />
        <path d="M7 2v2" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
        </>, label: "AI" },
    { datalucide: "message-circle", icon: <>
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        </>, label: "Chat" },
    { datalucide: "monitor", icon: <>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
        </>, label: "VMs" }
];

export default function Page() {
  return (
    <>
      <div className="box-content w-full h-200 block relative overflow-hidden max-md:h-203 md:max-lg:h-256 2xl:h-270" data-cid="n1" id="f">
        <div className="h-full min-h-screen flex flex-col justify-end items-center overflow-hidden" data-cid="n2">
          <div className="w-0 h-0 block" data-cid="n3" id="f0-root">
            <div className="w-60 h-200 border-r border-solid border-r-border flex absolute top-0 left-0 z-20 flex-col overflow-x-hidden overflow-y-auto bg-clr-0 [backdrop-filter:blur(40px)] transform-[none] max-md:w-75 max-md:h-203 max-md:z-80 max-md:invisible max-md:transform-[matrix(1,0,0,1,-300,0)] md:max-lg:h-256 2xl:h-270" data-cid="n4">
              <div className="grid pt-5 pb-2.5 px-5 gap-2 grid-rows-[56px_56px] grid-cols-3 max-md:invisible" data-cid="n5" id="f0-sidebar-shortcuts">
                <div className="h-14 flex relative rounded-lg justify-center items-center text-color-002 bg-surface cursor-pointer max-md:invisible" data-cid="n6" data-component="button" aria-label="YouTube" role="button">
                  <img className="w-6.5 h-6.5 block rounded-md overflow-clip max-md:invisible" data-cid="n7" data-component="image" alt="YouTube" src="/assets/cloned/svg/638fca8301f0.svg" />
                </div>
                <div className="h-14 flex relative rounded-lg justify-center items-center text-color-002 bg-surface cursor-pointer max-md:invisible" data-cid="n8" data-component="button" aria-label="Discord" role="button">
                  <img className="w-6.5 h-6.5 block rounded-md overflow-clip max-md:invisible" data-cid="n9" data-component="image" alt="Discord" src="/assets/cloned/svg/ad57e2010394.svg" />
                </div>
                <div className="h-14 flex relative rounded-lg justify-center items-center text-color-002 bg-surface cursor-pointer max-md:invisible" data-cid="n10" data-component="button" aria-label="Google" role="button">
                  <Icon cid={"n11"} />
                </div>
                <div className="h-14 flex relative rounded-lg justify-center items-center text-color-002 bg-surface cursor-pointer max-md:invisible" data-cid="n12" data-component="button" aria-label="Spotify" role="button">
                  <img className="w-6.5 h-6.5 block rounded-md overflow-clip max-md:invisible" data-cid="n13" data-component="image" alt="Spotify" src="/assets/cloned/svg/9af256c61a06.svg" />
                </div>
                <div className="h-14 flex relative rounded-lg justify-center items-center text-color-002 bg-surface cursor-pointer max-md:invisible" data-cid="n14" data-component="button" aria-label="Instagram" role="button">
                  <img className="w-6.5 h-6.5 block rounded-md overflow-clip max-md:invisible" data-cid="n15" data-component="image" alt="Instagram" src="/assets/cloned/svg/b066ed4fd659.svg" />
                </div>
                <button className="h-14 flex relative rounded-lg justify-center items-center text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center bg-surface cursor-pointer max-md:invisible" data-cid="n16" data-component="button" aria-label="Add shortcut" id="f0-add-shortcut-btn" type="button">
                  <Icon2 cid={"n17"} />
                </button>
              </div>
              <div className="h-px block mx-5 bg-border max-md:invisible" data-cid="n18" />
              <div className="flex pt-4 pb-2 px-5 justify-between items-center text-color-007 [font-family:Roboto,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.6875rem] font-medium leading-[0.8125rem] tracking-[0.66px] uppercase max-md:invisible" data-cid="n19">
                Tabs
                <button className="h-5 flex pr-1 pl-1.5 rounded-[5px] items-center gap-1 tracking-[0.22px] text-center normal-case cursor-pointer max-md:invisible" data-cid="n20" data-component="button" aria-label="New tab" id="f0-new-tab-btn" title="New tab" type="button">
                  New Tab
                  <Icon3 cid={"n21"} />
                </button>
              </div>
              <div className="block relative px-5 flex-1 overflow-x-hidden overflow-y-auto max-md:invisible" data-cid="n22" id="f0-sidebar-tabs">
                <div className="w-[12.4375rem] h-11 block absolute left-5 z-0 rounded-[9px] bg-color-003 pointer-events-none max-md:invisible" data-cid="n23" />
                <button className="w-full h-9 flex relative z-1 mb-1 pr-2 pl-3 rounded-[9px] items-center gap-2.5 text-color-010 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] font-medium leading-4 text-center cursor-pointer max-md:invisible" data-cid="n24" data-component="button" title="Home" type="button">
                  <Icon4 cid={"n25"} />
                  <span className="block flex-1 overflow-hidden text-left whitespace-nowrap text-nowrap max-md:invisible" data-cid="n26">
                    Home
                  </span>
                  <span className="w-5 h-5 flex rounded-[50%] justify-center items-center shrink-0 text-clr-1 max-md:invisible" data-cid="n27" data-component="button" aria-label="Close tab" role="button">
                    <Icon5 cid={"n28"} />
                  </span>
                </button>
              </div>
              <div className="w-[14.9375rem] flex p-3 flex-col shrink-0 gap-0.5 max-md:invisible" data-cid="n29">
                <div className="block max-md:invisible" data-cid="n30" id="f0-sidebar-nav-section">
                  <div className="flex pb-1.5 items-center gap-2.5 max-md:invisible" data-cid="n31">
                    <div className="h-px block min-w-0 my-1 flex-1 bg-border max-md:invisible" data-cid="n32" />
                    <button className="h-5 flex pr-1 pl-1.5 rounded-[5px] items-center shrink-0 gap-1 text-color-007 [font-family:Roboto,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.6875rem] font-medium leading-[0.8125rem] tracking-[0.22px] text-center cursor-pointer max-md:invisible" data-cid="n33" data-component="button" aria-expanded="true" aria-label="Collapse" id="f0-sidebar-nav-collapse-btn" type="button">
                      <span className="block max-md:invisible" data-cid="n34" id="f0-sidebar-nav-collapse-label">
                        Collapse
                      </span>
                      <Icon6 cid={"n35"} />
                    </button>
                  </div>
                  <div className="flex flex-col gap-0.5 max-md:invisible" data-cid="n36" id="f0-sidebar-nav-grid">
                    {MediaLink_data.map((d, i) => <MediaLink key={i} d={d} cids={MediaLink_cids[i]} styles={MediaLink_styles[i]} />)}
                  </div>
                </div>
              </div>
            </div>
            <div className="h-11 border-b border-solid border-b-border flex absolute top-0 right-0 left-60 z-20 pr-3 pl-2 items-center gap-1 bg-clr-2 [backdrop-filter:blur(40px)] max-md:h-13 max-md:left-0 max-md:z-40 max-md:pr-2 max-md:gap-0.5 max-md:bg-clr-3 max-md:[backdrop-filter:initial] after:content-[''] after:block after:fixed after:top-[46.8125rem] after:bottom-0 after:inset-x-0 after:-z-1 after:w-[23.4375rem] after:h-15.5 after:bg-clr-4 md:max-lg:after:hidden 2xl:after:hidden" data-cid="n67">
              {Logo_data.map((d, i) => <Logo key={i} d={d} cids={Logo_cids[i]} />)}
              <div className="w-116 h-[1.9375rem] border border-solid border-surface-2 flex absolute top-[21.5px] left-130 min-w-0 px-2.5 rounded-[9px] items-center gap-2 bg-clr-5 transform-[matrix(1,0,0,1,-232,-15.5)] max-md:w-[21.9375rem] max-md:h-10.5 max-md:top-190 max-md:left-3 max-md:px-3 max-md:rounded-xl max-md:transform-[none] md:max-lg:w-44 md:max-lg:left-66 md:max-lg:transform-[matrix(1,0,0,1,-88,-15.5)] 2xl:w-155 2xl:left-210 2xl:transform-[matrix(1,0,0,1,-310,-15.5)]" data-cid="n76">
                <Icon7 cid={"n77"} />
                <div className="h-full block relative min-w-0 mr-5.5 flex-1" data-cid="n78" id="f0-url-bar-input-wrap">
                  <div className="h-full flex absolute top-0 inset-x-0 pl-[6.5625rem] items-center overflow-hidden [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] leading-4 whitespace-nowrap text-nowrap pointer-events-none max-md:pl-7 max-md:leading-5 max-md:[font-size:inherit] md:max-lg:pl-0 2xl:pl-[11.4375rem]" data-cid="n79" aria-hidden="true" id="f0-url-bar-display" />
                  <input className="w-full h-[1.9375rem] inline-block overflow-clip text-clr-6 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] leading-4 text-left whitespace-nowrap indent-[105px] text-nowrap cursor-text max-md:h-10.5 max-md:leading-5 max-md:indent-7 max-md:[font-size:inherit] md:max-lg:indent-[inherit] 2xl:indent-[183px]" data-cid="n80" data-component="input" id="f0-url-input" placeholder="Search or enter website name" type="text" />
                </div>
              </div>
              <button className="w-7 h-7 flex rounded-md justify-center items-center text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer max-md:hidden" data-cid="n81" data-component="button" aria-label="Fullscreen" aria-pressed="false" id="f0-focus-btn" title="Fullscreen" type="button">
                <Icon8 cid={"n82"} />
              </button>
              <button className="h-7 flex ml-[605.9px] px-[0.6875rem] rounded-lg items-center shrink-0 text-color-008 [font-family:Inter,_sans-serif] text-xs font-semibold leading-[0.9375rem] text-center whitespace-nowrap text-nowrap bg-color-003 cursor-pointer max-md:h-8 max-md:ml-[1.4375rem] max-md:px-[0.5625rem] md:max-lg:ml-[12.5625rem] md:max-lg:px-2 2xl:ml-[1245.9px]" data-cid="n83" data-component="button" aria-label="Get Achroma Plus" type="button">
                <Icon9 cid={"n84"} />
                <span className="block mr-[3.1px] max-lg:hidden" data-cid="n85">
                  {"Get Achroma "}
                </span>
                Plus
              </button>
              <button className="h-7 flex min-w-0 max-w-29.5 ml-0.5 px-1.5 rounded-[7px] items-center gap-2 overflow-hidden text-color-003 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] leading-[0.9375rem] text-center whitespace-nowrap text-nowrap cursor-pointer max-md:h-9 max-md:max-w-[7.8125rem] max-md:px-1 max-md:leading-4 md:max-lg:max-w-26" data-cid="n86" data-component="button" aria-label="Create an account to save your settings, tabs, AI chats and game saves" id="f0-cloud-sync-btn" title="Create an account to save your settings, tabs, AI chats and game saves" type="button">
                <span className="h-[0.9375rem] block min-w-0 overflow-hidden font-semibold max-md:h-4" data-cid="n87">
                  Sign in to sync
                </span>
              </button>
            </div>
            <div className="h-[13.075rem] flex absolute top-105.5 -right-[3.1875rem] left-190 z-30 flex-col items-center gap-5.5 transform-[matrix(1,0,0,1,-285.5,-104.617)] max-md:h-[226.5px] max-md:top-[25.0625rem] max-md:right-[-187.5px] max-md:left-[187.5px] max-md:px-4 max-md:gap-4.5 max-md:transform-[matrix(1,0,0,1,-187.5,-113.258)] md:max-lg:h-[168.7px] md:max-lg:top-133.5 md:max-lg:-right-[19.1875rem] md:max-lg:left-126 md:max-lg:transform-[matrix(1,0,0,1,-285.5,-84.3672)] 2xl:h-[217.9px] 2xl:top-140.5 2xl:right-[16.8125rem] 2xl:left-270 2xl:transform-[matrix(1,0,0,1,-285.5,-108.945)]" data-cid="n88">
              <div className="contents min-w-0" data-cid="n89">
                <Illustration cid={"n90"} />
              </div>
              <div className="w-full max-w-120 border border-solid border-surface-2 flex relative py-3 px-4 rounded-2xl items-center gap-2.5 overflow-hidden bg-color-005 [backdrop-filter:blur(30px)] max-md:py-[0.8125rem] after:content-[''] after:block after:absolute after:top-10 after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-color-003 after:transform-[matrix(0,0,0,1,0,0)] after:origin-[239px_1px] max-md:after:top-11 max-md:after:origin-[170.5px_1px]" data-cid="n91">
                <Icon10 cid={"n92"} />
                <input className="w-104.5 h-[1.0625rem] block flex-1 overflow-clip text-clr-8 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-sm leading-[1.0625rem] cursor-text max-md:w-[17.5625rem] max-md:h-5 max-md:leading-5 max-md:[font-size:inherit]" data-cid="n93" data-component="input" placeholder="Search anything..." type="text" />
              </div>
              <div className="flex -mt-2.5 gap-2.5 max-md:-mt-1.5 max-md:flex-wrap max-md:justify-center max-md:gap-2" data-cid="n94">
                {MediaLink2_data.map((d, i) => <MediaLink2 key={i} d={d} cids={MediaLink2_cids[i]} styles={MediaLink2_styles[i]} />)}
              </div>
            </div>
            <div className="h-189 flex absolute top-11 right-0 left-60 z-200 justify-center items-center max-md:hidden md:max-lg:h-245 2xl:h-259 before:content-[''] before:block before:absolute before:inset-0 before:-z-1 before:bg-clr-9 max-md:before:hidden" data-cid="n107">
              <div className="w-[61.5%] h-[32.55rem] border border-solid border-border flex max-w-310 max-h-[calc(100%_-_32px)] p-5.5 rounded-xl flex-col gap-4 overflow-auto [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] leading-5 bg-foreground shadow-[var(--clr-10)_0px_18px_48px_-12px] [animation-name:modal-pop-in] [animation-duration:0.18s] [animation-timing-function:cubic-bezier(0.32,_0.72,_0,_1)] max-md:hidden md:max-lg:w-full md:max-lg:h-[29.975rem] md:max-lg:max-w-182 2xl:w-[38%] 2xl:max-w-470" data-cid="n108" aria-labelledby="f0-layout-picker-title" aria-modal="true" role="dialog">
                <div className="h-10 block max-md:hidden" data-cid="n109">
                  <h3 className="block text-color-003 text-[1.0625rem] font-semibold tracking-[-0.17px] max-md:hidden" data-cid="n110" data-component="heading" id="f0-layout-picker-title">
                    Pick a layout for your screen
                  </h3>
                  <p className="block mt-1 text-color-009 text-[0.8125rem] leading-4 max-md:hidden" data-cid="n111">
                    Compact leaves more room for tabs on smaller screens.
                  </p>
                </div>
                <div className="w-full grid gap-3 grid-rows-[360.8px] max-md:hidden md:max-lg:grid-rows-[319.6px] grid-cols-2" data-cid="n112" aria-labelledby="f0-layout-picker-title" role="radiogroup">
                  <button className="h-[22.55rem] border border-solid border-color-003 flex rounded-xl flex-col overflow-hidden text-left bg-surface shadow-[var(--color-003)_0px_0px_0px_1px_inset] cursor-pointer max-md:hidden md:max-lg:h-[19.975rem]" data-cid="n113" data-component="button" aria-checked="true" role="radio" type="button">
                    <img className="w-[18.0625rem] h-[18.6875rem] border-b border-solid border-b-border block overflow-clip aspect-[289/299] bg-foreground max-md:hidden md:max-lg:w-[14.5625rem] md:max-lg:h-[15.0625rem]" data-cid="n114" data-component="image" alt="" height="299" src="/assets/cloned/images/f840f73b6ae5.webp" srcSet="/assets/cloned/images/f840f73b6ae5.webp 1x, /assets/cloned/images/b8412479474d.webp 2x" width="289" />
                    <span className="flex pt-[0.6875rem] pb-[0.8125rem] px-[0.8125rem] flex-col gap-[0.1875rem] max-md:hidden" data-cid="n115">
                      <strong className="flex items-center gap-2 text-color-003 text-[0.8125rem] font-semibold leading-4 max-md:hidden" data-cid="n116">
                        Classic
                      </strong>
                      <span className="block text-color-009 text-xs leading-[1.0625rem] max-md:hidden" data-cid="n117">
                        Big shortcut tiles and a labelled menu.
                      </span>
                    </span>
                  </button>
                  <button className="h-[22.55rem] border border-solid border-border flex rounded-xl flex-col overflow-hidden text-left bg-surface cursor-pointer max-md:hidden md:max-lg:h-[19.975rem]" data-cid="n118" data-component="button" aria-checked="false" role="radio" type="button">
                    <img className="w-[18.0625rem] h-[18.6875rem] border-b border-solid border-b-border block overflow-clip aspect-[289/299] bg-foreground max-md:hidden md:max-lg:w-[14.5625rem] md:max-lg:h-[15.0625rem]" data-cid="n119" data-component="image" alt="" height="299" src="/assets/cloned/images/d71b92425d80.webp" srcSet="/assets/cloned/images/d71b92425d80.webp 1x, /assets/cloned/images/9470adcf9306.webp 2x" width="289" />
                    <span className="h-[3.7375rem] flex pt-[0.6875rem] pb-[0.8125rem] px-[0.8125rem] flex-col gap-[0.1875rem] max-md:hidden" data-cid="n120">
                      <strong className="flex items-center gap-2 text-color-003 text-[0.8125rem] font-semibold leading-4 max-md:hidden" data-cid="n121">
                        Compact
                      </strong>
                      <span className="block text-color-009 text-xs leading-[1.0625rem] max-md:hidden" data-cid="n122">
                        Smaller buttons, so far more tabs fit.
                      </span>
                    </span>
                  </button>
                </div>
                <div className="h-10 flex mt-0.5 justify-between items-center gap-3 max-md:hidden" data-cid="n123">
                  <span className="block text-color-009 text-xs leading-[0.9375rem] max-md:hidden" data-cid="n124">
                    You can change this in Settings.
                  </span>
                  <button className="h-10 flex px-4.5 rounded-[10px] justify-center items-center shrink-0 gap-2 text-color-008 text-[0.8125rem] font-semibold leading-4 text-center bg-color-003 cursor-pointer max-md:hidden" data-cid="n125" data-component="button" type="button">
                    Use Classic
                  </button>
                </div>
              </div>
            </div>
            <div className="w-[8.7875rem] h-4 flex absolute right-4.5 bottom-3.5 z-30 items-baseline gap-[0.3125rem] text-color-006 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] font-medium leading-4 tracking-[-0.26px] max-md:w-[8.5rem] max-md:h-[0.9375rem] max-md:right-4 max-md:bottom-18.5 max-md:text-xs max-md:leading-[0.9375rem] max-md:tracking-[-0.24px]" data-cid="n126" title="Round-trip time to the server">
              <span className="block" data-cid="n127" title="achroma-ubg/svg build commit">
                0cc5c01
              </span>
              <span className="block" data-cid="n128" aria-hidden="true">
                ·
              </span>
              <span className="block" data-cid="n129">
                v1
              </span>
              <span className="block" data-cid="n130" aria-hidden="true">
                ·
              </span>
              <span className="block" data-cid="n131">
                135 ms
              </span>
            </div>
            <a className="w-[6.05rem] h-4 block absolute bottom-3.5 left-64.5 z-30 text-color-006 [font-family:Inter,_-apple-system,_BlinkMacSystemFont,_'Segoe_UI',_sans-serif] text-[0.8125rem] font-medium leading-4 tracking-[-0.26px] cursor-pointer max-md:w-[5.575rem] max-md:h-[0.9375rem] max-md:bottom-18.5 max-md:left-4 max-md:text-xs max-md:leading-[0.9375rem] max-md:tracking-[-0.24px]" data-cid="n132" data-component="link" href="https://discord.gg/RevW4S2mE7" rel="noopener noreferrer" target="_blank" title="Join the Achroma Discord">
              Join our Discord
            </a>
            <canvas className="w-320 h-200 block absolute top-0 left-0 z-10 overflow-clip aspect-[auto_1280/800] pointer-events-none max-md:w-[23.4375rem] max-md:h-203 max-md:aspect-[auto_375/812] md:max-lg:w-192 md:max-lg:h-256 md:max-lg:aspect-[auto_768/1024] 2xl:w-480 2xl:h-270 2xl:aspect-[auto_1920/1080]" data-cid="n133" height="800" id="f0-dots" width="1280" />
            <video className="w-320 h-200 block absolute z-0 overflow-clip object-cover object-[50%_calc(100%_+_56px)] max-md:w-[23.4375rem] max-md:h-203 max-md:object-[50%_calc(100%_+_56.84px)] md:max-lg:w-192 md:max-lg:h-256 md:max-lg:object-[50%_calc(100%_+_71.68px)] 2xl:w-480 2xl:h-270 2xl:object-[50%_calc(100%_+_135.6px)]" data-cid="n134" autoPlay id="f0-bg-video" loop playsInline src="/assets/cloned/videos/fdbb1bfc4f87.mp4" />
          </div>
          {" "}
        </div>
      </div>
    </>
  );
}
