import stepImage from "figma:asset/c17946e631c282a26fbf964c6367168b80cc2229.png";

export function SustainableSuccessSection() {
  return (
    <section 
      className="flex flex-col items-center justify-center px-6 py-16 md:py-24 lg:px-8 w-full bg-[#f4f5f6]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="w-full max-w-[1140px] flex flex-col items-center gap-12 md:gap-16">
        {/* Header Area */}
        <div className="flex flex-col items-center text-center gap-6 max-w-[800px]">
          {/* Badge */}
          <div className="bg-white border border-[#eaecf0] px-4 py-1.5 rounded-full shadow-sm">
            <span className="text-[12px] font-medium uppercase tracking-wider text-[#1a1a1a]">
              Top Performing Groups
            </span>
          </div>
          
          {/* Title */}
          <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-semibold leading-[1.2] text-[#011821] m-0">
            Group transparency and member trust are the keys to sustainable success
          </h2>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full text-left">
          {/* Card 1 */}
          <div className="flex flex-col items-start w-full">
            {/* Image Placeholder */}
            <div className="w-full aspect-square bg-[#b3b3b3] rounded-[16px] mb-8 shadow-inner overflow-hidden">
              <img src={stepImage} alt="Set Up Your Group" className="w-full h-full object-cover" />
            </div>
            
            <div className="bg-[#efffd6] px-3 py-1 rounded-md mb-4">
              <span className="text-[14px] font-medium text-[#1a1a1a]">Step 1</span>
            </div>
            
            <h3 className="text-[20px] font-semibold text-[#011821] mb-3">
              Set Up Your Group
            </h3>
            
            <p className="text-[16px] text-[#545454] leading-[1.6] m-0">
              Choose a group name, set its visibility (public/private), and define the contribution amount and frequency. Decide whether your group supports DAO governance for collective decision-making.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-start w-full">
            {/* Image Placeholder */}
            <div className="w-full aspect-square bg-[#b3b3b3] rounded-[16px] mb-8 shadow-inner overflow-hidden">
              <img src={stepImage} alt="Invite Members" className="w-full h-full object-cover" />
            </div>
            
            <div className="bg-[#efffd6] px-3 py-1 rounded-md mb-4">
              <span className="text-[14px] font-medium text-[#1a1a1a]">Step 2</span>
            </div>
            
            <h3 className="text-[20px] font-semibold text-[#011821] mb-3">
              Invite Members
            </h3>
            
            <p className="text-[16px] text-[#545454] leading-[1.6] m-0">
              Share your invite link or onboard users. Ensure all members understand the rules and agree to the terms of contribution and payout.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-start w-full">
            {/* Image Placeholder */}
            <div className="w-full aspect-square bg-[#b3b3b3] rounded-[16px] mb-8 shadow-inner overflow-hidden">
              <img src={stepImage} alt="Start Contribution Cycles" className="w-full h-full object-cover" />
            </div>
            
            <div className="bg-[#efffd6] px-3 py-1 rounded-md mb-4">
              <span className="text-[14px] font-medium text-[#1a1a1a]">Step 3</span>
            </div>
            
            <h3 className="text-[20px] font-semibold text-[#011821] mb-3">
              Start Contribution Cycles
            </h3>
            
            <p className="text-[16px] text-[#545454] leading-[1.6] m-0">
              Start the first contribution round. As cycles progress, you assign payouts (or let members vote if DAO is enabled) — and your rotating savings business begins.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}