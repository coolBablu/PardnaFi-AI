import { Users, Ticket, Shield, TrendingUp } from "lucide-react";
import groupImage from 'figma:asset/c17946e631c282a26fbf964c6367168b80cc2229.png';

const groups = [
  {
    title: "Lagos Traders Circle",
    subtitle: "Save Together, Grow Together, Prosper Together,",
    members: "24",
    pool: "€120,000",
    risk: "Medium",
    returns: "1-2%",
    image: groupImage
  },
  {
    title: "Women Founders Hub",
    subtitle: "Empowering Women To Build, Grow,",
    members: "18",
    pool: "€85,500",
    risk: "Low",
    returns: "1-2%",
    image: groupImage
  },
  {
    title: "SME Growth Syndicate",
    subtitle: "Fueling SMEs With Collective Strength",
    members: "30",
    pool: "€2,10,000",
    risk: "High",
    returns: "1-2%",
    image: groupImage
  },
];

export function TopPerformingGroupsSection() {
  return (
    <section 
      className="flex flex-col items-center justify-center px-6 py-16 md:py-24 lg:px-8 w-full bg-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="w-full max-w-[1140px] flex flex-col items-center">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-6 max-w-[800px] mb-12 md:mb-16">
          {/* Badge */}
          <div className="bg-white border border-[#eaecf0] px-4 py-1.5 rounded-full shadow-sm">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#1a1a1a]">
              Top Performing Groups
            </span>
          </div>
          
          {/* Title */}
          <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-bold leading-[1.2] text-[#011821] m-0">
            Join High Trust Savings Groups With<br className="hidden md:block" /> Strong Performance
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
          {groups.map((group, index) => (
            <div 
              key={index}
              className="bg-[#f9fafb] rounded-[24px] p-4 flex flex-col w-full shadow-sm border border-transparent hover:border-[#eaecf0] transition-colors"
            >
              {/* Image Placeholder Area */}
              <div 
                className="w-full h-[200px] md:h-[240px] bg-[#b8b8b8] rounded-[16px] relative mb-5 overflow-hidden group"
              >
                {group.image ? (
                  <img 
                    src={group.image} 
                    alt={group.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-[#f0f2f5] flex items-center justify-center">
                    <span className="text-[#a0aab2] text-sm font-medium">Image Preview</span>
                  </div>
                )}
                <div className="absolute top-0 right-0 bg-[#d2fa55] px-5 py-2 rounded-tr-[16px] rounded-bl-[16px] z-10 shadow-sm">
                  <span className="text-[14px] font-medium text-[#1a1a1a]">Open to Join</span>
                </div>
              </div>

              {/* Card Header */}
              <div className="flex flex-col gap-1 mb-6 px-2">
                <h3 className="text-[22px] font-bold text-[#011821] leading-tight m-0">
                  {group.title}
                </h3>
                <p className="text-[14px] text-[#545454] m-0">
                  {group.subtitle}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {/* Members */}
                <div className="bg-white rounded-[12px] p-3 flex items-center gap-3">
                  <div className="w-[36px] h-[36px] rounded-full bg-[#e6f5f4] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#119c8f]" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#545454] leading-tight">Members</span>
                    <span className="text-[14px] font-bold text-[#119c8f] leading-tight">{group.members}</span>
                  </div>
                </div>

                {/* Total Pool */}
                <div className="bg-white rounded-[12px] p-3 flex items-center gap-3">
                  <div className="w-[36px] h-[36px] rounded-full bg-[#e6f5f4] flex items-center justify-center shrink-0">
                    <Ticket className="w-5 h-5 text-[#119c8f]" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#545454] leading-tight">Total Pool</span>
                    <span className="text-[14px] font-bold text-[#119c8f] leading-tight">{group.pool}</span>
                  </div>
                </div>

                {/* Risk Level */}
                <div className="bg-white rounded-[12px] p-3 flex items-center gap-3">
                  <div className="w-[36px] h-[36px] rounded-full bg-[#e6f5f4] flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-[#119c8f]" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#545454] leading-tight">Risk Level</span>
                    <span className="text-[14px] font-bold text-[#119c8f] leading-tight">{group.risk}</span>
                  </div>
                </div>

                {/* Returns */}
                <div className="bg-white rounded-[12px] p-3 flex items-center gap-3">
                  <div className="w-[36px] h-[36px] rounded-full bg-[#e6f5f4] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-[#119c8f]" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] text-[#545454] leading-tight">Returns</span>
                    <span className="text-[14px] font-bold text-[#119c8f] leading-tight">{group.returns}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-[#119c8f] text-white font-semibold text-[16px] py-3.5 rounded-[10px] border-[2px] border-[#011821] hover:bg-[#0e857a] transition-colors mt-auto cursor-pointer">
                Join Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}