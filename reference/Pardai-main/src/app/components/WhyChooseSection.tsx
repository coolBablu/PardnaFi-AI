import { useState } from "react";
import imgChatGptImage from "figma:asset/35c036d1be301a054c2d94fa3aab3a95ed1f25f9.png";
import { Users, PiggyBank, ArrowRightLeft, Vote, CheckCircle2, XCircle, Clock, Banknote, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Fiat On-Ramp Integration",
    description: "New to crypto? No problem, Buy crypto with your bank card. And start contributing instantly — no wallet setup complexity.",
    image: imgChatGptImage,
  },
  {
    title: "Group Saving Pools",
    description: "Create or join public or private groups and contribute at regular intervals and receive pooled payouts in turn.",
  },
  {
    title: "DAO-Powered Governance",
    description: "Enable DAO support to let members vote on payouts, disputes, and group rules. Transparent and fair decision-making for every cycle.",
  }
];

// Custom illustration for "Group Saving Pools"
function GroupSavingIllustration() {
  return (
    <div className="absolute inset-0 bg-[#0d1112] flex items-center justify-center p-8 animate-[fadeIn_0.5s_ease-in-out]">
      <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-square flex items-center justify-center">
        {/* Decorative background dashed ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-[#2a363a] scale-[0.85] z-0 animate-[spin_60s_linear_infinite]" />
        
        {/* Central Pool Container */}
        <div className="w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] rounded-full bg-gradient-to-br from-[#119c8f] to-[#0a665d] flex flex-col items-center justify-center z-10 shadow-[0_0_40px_rgba(17,156,143,0.3)] border-[6px] border-[#0d1112]">
          <PiggyBank className="w-8 h-8 sm:w-10 sm:h-10 text-white mb-1" />
          <span className="text-white font-bold text-sm sm:text-base">$5,000</span>
          <span className="text-[#d2fa55] font-bold text-[10px] uppercase tracking-wider">Total Pool</span>
        </div>

        {/* Orbiting Users */}
        {[0, 1, 2, 3].map((i) => {
          // Calculate positions on a circle
          const angle = (i * 90) * (Math.PI / 180);
          const radius = 130; // pixels from center
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div 
              key={i}
              className="absolute w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#1a2224] border-2 border-[#2a363a] flex items-center justify-center z-20 shadow-lg transition-transform hover:scale-110"
              style={{
                transform: `translate(${x}px, ${y}px)`
              }}
            >
              {/* Highlight one active user */}
              {i === 3 && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-[#d2fa55] rounded-full flex items-center justify-center shadow-sm">
                  <Banknote className="w-3 h-3 text-[#0d1112]" />
                </div>
              )}
              {/* Highlight payout receiver */}
              {i === 1 && (
                <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-[#119c8f] rounded-full flex items-center justify-center shadow-sm">
                  <ArrowRightLeft className="w-3 h-3 text-white" />
                </div>
              )}
              <Users className={`w-5 h-5 sm:w-6 sm:h-6 ${i === 3 ? 'text-[#d2fa55]' : i === 1 ? 'text-[#119c8f]' : 'text-white/40'}`} />
            </div>
          );
        })}
        
        {/* Floating Context Card */}
        <div className="absolute bottom-4 -right-4 sm:right-0 bg-white rounded-xl p-3 shadow-xl z-30 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="w-8 h-8 rounded-full bg-[#f1ffd2] flex items-center justify-center shrink-0">
            <ArrowRightLeft className="w-4 h-4 text-[#119c8f]" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-medium">Next Payout</p>
            <p className="text-sm font-bold text-black whitespace-nowrap">Member #2</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Custom illustration for "DAO-Powered Governance"
function DAOGovernanceIllustration() {
  return (
    <div className="absolute inset-0 bg-[#f8fafc] flex flex-col items-center justify-center p-6 animate-[fadeIn_0.5s_ease-in-out]">
      <div className="w-full max-w-[340px] relative">
        {/* Background decorative card */}
        <div className="absolute top-4 -right-2 w-full h-full bg-white/40 backdrop-blur-sm rounded-2xl border border-[#eaecf0] shadow-sm transform rotate-3 z-0" />
        <div className="absolute top-2 -left-2 w-full h-full bg-white/60 backdrop-blur-sm rounded-2xl border border-[#eaecf0] shadow-sm transform -rotate-2 z-0" />
        
        {/* Main Proposal Card */}
        <div className="bg-white rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-[#eaecf0] relative z-10 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center bg-[#f1ffd2] px-2.5 py-1 rounded-md border border-[#d2fa55]/30">
              <Vote className="w-3.5 h-3.5 text-[#119c8f]" />
              <span className="text-[11px] font-bold text-[#119c8f] uppercase tracking-wider">Active Vote</span>
            </div>
            <div className="bg-gray-100 px-2 py-1 rounded-md flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-gray-500" />
              <span className="text-[11px] font-semibold text-gray-600">24h left</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-[#011821] text-[16px] mb-1.5 leading-tight">Increase cycle duration to 30 days?</h4>
            <p className="text-[13px] text-[#545454] leading-relaxed">Proposal #42 to modify the standard contribution cycle to accommodate monthly salaries.</p>
          </div>
          
          {/* Progress Bars Container */}
          <div className="space-y-3.5 pt-2 border-t border-gray-100">
            {/* Yes Option */}
            <div>
              <div className="flex justify-between items-end mb-1.5">
                <span className="font-bold text-[13px] text-[#011821] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#119c8f]" /> 
                  Yes, approve
                </span>
                <span className="font-bold text-[#119c8f] text-[13px]">75%</span>
              </div>
              <div className="w-full h-2.5 bg-[#f1ffd2] rounded-full overflow-hidden">
                <div className="h-full bg-[#119c8f] rounded-full w-[75%] transition-all duration-1000 ease-out" />
              </div>
            </div>
            
            {/* No Option */}
            <div>
              <div className="flex justify-between items-end mb-1.5">
                <span className="font-bold text-[13px] text-[#545454] flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-gray-400" /> 
                  No, keep 14 days
                </span>
                <span className="font-bold text-gray-500 text-[13px]">25%</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gray-300 rounded-full w-[25%] transition-all duration-1000 ease-out" />
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400 font-medium">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Smart Contract Secured</span>
            <span>124 Votes Cast</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section 
      className="flex flex-col lg:flex-row gap-8 lg:gap-[50px] items-center justify-center p-6 md:p-12 lg:px-8 xl:px-0 lg:py-[100px] w-full max-w-[1140px] mx-auto bg-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Left Side: Image / Illustration Container */}
      <div className="bg-[#f5f5f5] h-[300px] md:h-[400px] lg:h-[576px] relative rounded-[10px] shrink-0 w-full lg:w-[530px] border border-[rgba(0,0,0,0.06)] overflow-hidden transition-all duration-500">
        
        {activeIndex === 0 && (
          <img
            key="img-0"
            alt={features[0].title}
            className="absolute inset-0 object-cover w-full h-full pointer-events-none animate-[fadeIn_0.5s_ease-in-out]"
            src={features[0].image}
          />
        )}
        
        {activeIndex === 1 && <GroupSavingIllustration key="ill-1" />}
        {activeIndex === 2 && <DAOGovernanceIllustration key="ill-2" />}

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeIn {
            from { opacity: 0.4; }
            to { opacity: 1; }
          }
        `}} />
      </div>

      {/* Right Side: Content */}
      <div className="flex flex-col gap-[20px] lg:w-[561px] shrink-0 w-full">
        {/* Header Section */}
        <div className="flex flex-col gap-[10px] items-start w-full">
          <div className="bg-[#f9fafb] border border-[#eaecf0] flex gap-[4px] items-center px-[16px] py-[6px] rounded-[100px]">
            <p className="font-medium text-[#1a1a1a] text-[14px] uppercase tracking-wide whitespace-nowrap m-0">
              Why Choose PardnaFi?
            </p>
          </div>
          <h2 className="capitalize font-semibold leading-[1.2] text-[28px] md:text-[36px] text-black m-0">
            Experience that grows<br />with your scale.
          </h2>
        </div>

        {/* Features List */}
        <div className="flex flex-col gap-[12px] w-full mt-2">
          {features.map((feature, index) => {
            const isActive = index === activeIndex;
            return (
              <div 
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`flex flex-col gap-[5px] p-[20px] md:p-[24px] rounded-[10px] w-full cursor-pointer transition-all duration-300 ${
                  isActive ? "bg-[#f1ffd2] border border-transparent shadow-[0_4px_20px_rgba(210,250,85,0.2)]" : "bg-white border border-[#e5e5e5] hover:border-[#119c8f]/50 hover:bg-gray-50/50"
                }`}
              >
                <h3 className={`font-medium text-[18px] m-0 ${isActive ? "text-black" : "text-[#011821]"}`}>
                  {feature.title}
                </h3>
                <p className={`font-normal text-[#545454] text-[16px] leading-[1.5] m-0 transition-opacity ${isActive ? "opacity-100" : "opacity-80"}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}