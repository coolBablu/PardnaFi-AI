import imgChatGptImageApr72026114105Am1 from "./35c036d1be301a054c2d94fa3aab3a95ed1f25f9.png";

function Frame11() {
  return (
    <div className="bg-[#f5f5f5] h-[576px] relative rounded-[10px] shrink-0 w-[530px]">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip p-[20px] relative rounded-[inherit] size-full">
        <div className="relative shrink-0 size-[597px]" data-name="ChatGPT Image Apr 7, 2026, 11_41_05 AM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageApr72026114105Am1} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.06)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex gap-[4px] items-center pl-[12px] pr-[16px] py-[6px] relative rounded-[100px] shrink-0" data-name="Component 3">
      <div aria-hidden="true" className="absolute border border-[#eaecf0] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-center uppercase whitespace-nowrap">Why Choose PardnaFi?</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[561px]">
      <Component />
      <div className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[0] not-italic relative shrink-0 text-[36px] text-black w-[665px] whitespace-pre-wrap">
        <p className="leading-[1.2] mb-0">{`Experience that grows `}</p>
        <p className="leading-[1.2]">with your scale.</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.5] min-h-px min-w-px not-italic relative">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[18px] text-black whitespace-nowrap">Fiat On-Ramp Integration</p>
      <p className="font-['Poppins:Regular',sans-serif] min-w-full relative shrink-0 text-[#545454] text-[16px] w-[min-content]">New to crypto? No problem, Buy crypto with your bank card. And start contributing instantly — no wallet setup complexity.</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#f1ffd2] content-stretch flex items-start px-[20px] py-[24px] relative rounded-[10px] shrink-0 w-[531px]">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.5] min-h-px min-w-px not-italic relative">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#011821] text-[18px] whitespace-nowrap">Group Saving Pools</p>
      <p className="font-['Poppins:Regular',sans-serif] min-w-full opacity-80 relative shrink-0 text-[#545454] text-[16px] w-[min-content]">Create or join public or private groups and contribute at regular intervals and receive pooled payouts in turn.</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative rounded-[10px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex items-start px-[20px] py-[24px] relative w-full">
        <Frame1 />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.5] min-h-px min-w-px not-italic relative">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#011821] text-[18px] whitespace-nowrap">DAO-Powered Governance</p>
      <p className="font-['Poppins:Regular',sans-serif] min-w-full opacity-80 relative shrink-0 text-[#545454] text-[16px] w-[min-content]">Enable DAO support to let members vote on payouts, disputes, and group rules. Transparent and fair decision-making for every cycle.</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative rounded-[10px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="content-stretch flex items-start px-[20px] py-[24px] relative w-full">
        <Frame2 />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[530px]">
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0">
      <Frame6 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <Frame7 />
      <Frame12 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame8 />
    </div>
  );
}

export default function Frame10() {
  return (
    <div className="content-stretch flex gap-[50px] items-center px-[150px] py-[100px] relative size-full">
      <Frame11 />
      <Frame9 />
    </div>
  );
}