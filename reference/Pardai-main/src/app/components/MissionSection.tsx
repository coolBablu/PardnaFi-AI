import { Users, CandlestickChart, Target } from "lucide-react";
import imgMissionLogo from "figma:asset/f68c73da8b339669e7c86bb3de3a96de5eff5591.png";
import bgImage from "figma:asset/c6bebc8afe697c8d1b7bab5300bdad0b3210f7ba.png";

export function MissionSection() {
  return (
    <section 
      className="flex flex-col items-center justify-center px-6 py-16 md:py-24 lg:px-8 w-full bg-[#081a21] relative overflow-hidden"
      style={{ 
        fontFamily: "'Poppins', sans-serif",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="w-full max-w-[1140px] flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-12 lg:gap-16">
        
        {/* Left Side: Logo Image */}
        <div className="w-full max-w-[300px] md:max-w-[400px] lg:max-w-[480px] shrink-0 flex justify-center lg:justify-start">
          <img 
            src={imgMissionLogo} 
            alt="PardnaFi Logo" 
            className="w-full h-auto object-contain drop-shadow-lg"
          />
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8 w-full max-w-[700px]">
          
          <div className="flex flex-col items-center lg:items-start gap-4 w-full">
            {/* Badge */}
            <div className="bg-[#034a49] text-white px-4 py-1.5 rounded-full shadow-sm">
              <span className="text-[12px] font-semibold uppercase tracking-wider">
                Our Mission
              </span>
            </div>
            
            {/* Heading */}
            <h2 className="text-[32px] md:text-[40px] font-bold text-white m-0 leading-[1.2]">
              At PardnaFi
            </h2>
            
            {/* Paragraph */}
            <p className="text-[16px] text-white/90 leading-[1.6] m-0 font-light max-w-[600px]">
              Our Mission Is To Democratise Financial Access Through Decentralised Group Savings, Empowering Anyone To Start Or Scale A Business By Pooling Resources With Trusted Communities. We Believe In Financial Freedom, Transparency, And Community-First Governance.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 w-full mt-2">
            
            {/* Stat 1 */}
            <div className="bg-[#d2fa55] rounded-[12px] p-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:scale-[1.02] transition-transform duration-300">
              <Users className="w-7 h-7 text-[#1a1a1a]" strokeWidth={2} />
              <div className="flex flex-col gap-1">
                <h3 className="text-[26px] font-bold text-[#1a1a1a] m-0 leading-none">1,200+</h3>
                <p className="text-[14px] font-medium text-[#1a1a1a]/80 m-0">Groups Created</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-[#d2fa55] rounded-[12px] p-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:scale-[1.02] transition-transform duration-300">
              <CandlestickChart className="w-7 h-7 text-[#1a1a1a]" strokeWidth={2} />
              <div className="flex flex-col gap-1">
                <h3 className="text-[26px] font-bold text-[#1a1a1a] m-0 leading-none">€ 750K+</h3>
                <p className="text-[14px] font-medium text-[#1a1a1a]/80 m-0">Funds Circulated</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-[#d2fa55] rounded-[12px] p-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:scale-[1.02] transition-transform duration-300">
              <Target className="w-7 h-7 text-[#1a1a1a]" strokeWidth={2} />
              <div className="flex flex-col gap-1">
                <h3 className="text-[26px] font-bold text-[#1a1a1a] m-0 leading-none">86%</h3>
                <p className="text-[14px] font-medium text-[#1a1a1a]/80 m-0">Completion Rate</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}