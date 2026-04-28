import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { Link } from "react-router";
import { ArrowRight, Wallet, Landmark, Calendar, Hexagon, Box, Shield, Coins, Activity } from "lucide-react";
import { Header } from "./Header";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";
import imgLogoIcon from "figma:asset/e7a77425712d63ca597d3a5c3e8c643408939259.png";
import heroBgImage from "figma:asset/c6bebc8afe697c8d1b7bab5300bdad0b3210f7ba.png";

export function HeroSection() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "bank">("wallet");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      className="w-full bg-[#0d1112] min-h-screen flex flex-col relative overflow-hidden"
      style={{ 
        fontFamily: "'Poppins', sans-serif",
        backgroundImage: `url(${heroBgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 1. Sticky Header */}
      <Header />

      {/* 2. Banner with Fintech Form */}
      <div className="flex-1 w-full max-w-[1140px] mx-auto px-6 xl:px-0 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 pt-32 lg:pt-40 pb-20 relative z-10">
        
        {/* Left Content */}
        <div className="flex flex-col items-start w-full lg:max-w-[640px]">
          <div className="bg-[#262b2d] border border-white/10 px-4 py-1.5 rounded-full mb-8">
            <span className="text-[12px] font-semibold text-white/90 uppercase tracking-[0.1em]">
              100% Trusted Platform
            </span>
          </div>

          <h1 className="font-bold m-0 tracking-tight flex flex-col">
            <span className="text-white text-[72px] md:text-[96px] lg:text-[120px] leading-[1.0] mb-2 tracking-tighter">PardnaFi</span>
            <span className="text-[#d2fa55] text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15]">Community Powered</span>
            <span className="text-[#d2fa55] text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15]">Savings Circle.</span>
          </h1>

          <p className="text-[16px] md:text-[18px] text-white/90 leading-[1.6] mt-6 max-w-[560px] font-medium">
            Contribute With Crypto Or Fiat, Earn Your Turn, And Shape The Future With DAO-Based Governance.
          </p>

          <Link to="/register" className="mt-10 inline-flex w-max items-center gap-4 bg-[#119c8f] hover:bg-[#0e857a] text-white pl-6 pr-2 py-2 rounded-full border-[4px] md:border-[6px] border-[#091516] font-semibold text-[16px] md:text-[18px] transition-all group cursor-pointer">
            Get Started
            <span className="w-[36px] h-[36px] md:w-[40px] md:h-[40px] rounded-full bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <ArrowRight className="w-5 h-5 text-[#091516]" strokeWidth={2.5} />
            </span>
          </Link>
        </div>

        {/* Right Content - Fintech Form Card */}
        <div className="w-full max-w-[420px] shrink-0 mt-8 lg:mt-0 relative">
          <div className="bg-[#3a4347] p-[10px] rounded-[24px] shadow-2xl w-full">
            
            {/* Card Header (Teal) */}
            <div className="bg-gradient-to-br from-[#0d877f] to-[#044c4b] rounded-t-[16px] p-8 pb-10 relative overflow-hidden">
              {/* Decorative wave overlay (using CSS gradients to simulate waves) */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none" 
                style={{ 
                  backgroundImage: 'radial-gradient(ellipse at 100% 100%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(ellipse at 0% 100%, rgba(255,255,255,0.1) 0%, transparent 40%)'
                }}
              ></div>
              
              <div className="relative z-10 flex flex-col items-start">
                <span className="text-white font-medium text-[15px] mb-2 tracking-wide">Payout Generated</span>
                <span className="text-white text-[48px] font-bold leading-none tracking-tight mb-5">€ 76,580</span>
                
                <div className="flex items-center gap-2 text-white/80 text-[14px]">
                  <Calendar className="w-4 h-4" />
                  <span>April 05, 2026</span>
                </div>
              </div>

              {/* Logo on top right */}
              <div className="absolute top-6 right-6 drop-shadow-lg">
                <img src={imgLogoIcon} alt="Logo Mark" className="w-[64px] h-[64px] object-contain" />
              </div>
            </div>

            {/* Card Body (White) */}
            <div className="bg-white rounded-b-[16px] p-6 pb-8 flex flex-col gap-4">
              
              {/* Radio Option 1 - Wallet */}
              <div 
                onClick={() => setPaymentMethod("wallet")}
                className={`flex items-center justify-between border shadow-sm bg-white rounded-[12px] p-4 cursor-pointer transition-all ${
                  paymentMethod === "wallet" ? "border-[#0d877f] ring-1 ring-[#0d877f]/20" : "border-[#e2e8f0] hover:border-[#0d877f]/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-[36px] h-[36px] rounded-[8px] flex items-center justify-center transition-colors ${
                    paymentMethod === "wallet" ? "bg-[#0d877f] shadow-inner" : "bg-[#f8fafc] border border-[#f1f5f9]"
                  }`}>
                    <Wallet className={`w-5 h-5 ${paymentMethod === "wallet" ? "text-white" : "text-[#64748b]"}`} />
                  </div>
                  <span className="text-[#0f172a] font-medium text-[16px]">PardnaFI Wallet</span>
                </div>
                {/* Radio Circle */}
                <div className={`w-[22px] h-[22px] rounded-full border-[2px] flex items-center justify-center bg-white transition-colors ${
                  paymentMethod === "wallet" ? "border-[#0d877f]" : "border-[#cbd5e1]"
                }`}>
                  {paymentMethod === "wallet" && <div className="w-[10px] h-[10px] rounded-full bg-[#0d877f]"></div>}
                </div>
              </div>

              {/* Radio Option 2 - Bank Account */}
              <div 
                onClick={() => setPaymentMethod("bank")}
                className={`flex items-center justify-between border shadow-sm bg-white rounded-[12px] p-4 cursor-pointer mt-1 transition-all ${
                  paymentMethod === "bank" ? "border-[#0d877f] ring-1 ring-[#0d877f]/20" : "border-[#e2e8f0] hover:border-[#0d877f]/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-[36px] h-[36px] rounded-[8px] flex items-center justify-center transition-colors ${
                    paymentMethod === "bank" ? "bg-[#0d877f] shadow-inner" : "bg-[#f8fafc] border border-[#f1f5f9]"
                  }`}>
                    <Landmark className={`w-5 h-5 ${paymentMethod === "bank" ? "text-white" : "text-[#64748b]"}`} />
                  </div>
                  <span className="text-[#0f172a] font-medium text-[16px]">Bank Account</span>
                </div>
                {/* Radio Circle */}
                <div className={`w-[22px] h-[22px] rounded-full border-[2px] flex items-center justify-center bg-white transition-colors ${
                  paymentMethod === "bank" ? "border-[#0d877f]" : "border-[#cbd5e1]"
                }`}>
                  {paymentMethod === "bank" && <div className="w-[10px] h-[10px] rounded-full bg-[#0d877f]"></div>}
                </div>
              </div>

              {/* Submit Button */}
              <button 
                onClick={() => {
                  setIsSubmitting(true);
                  // Simulate network request
                  setTimeout(() => {
                    setIsSubmitting(false);
                    toast.success(`Plan explored successfully!`, {
                      description: `Payment method selected: ${paymentMethod === "wallet" ? "PardnaFI Wallet" : "Bank Account"}`
                    });
                  }, 800);
                }}
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#0d877f] hover:bg-[#0b736c] disabled:opacity-70 disabled:cursor-not-allowed text-white py-4 rounded-[12px] font-medium text-[16px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {isSubmitting ? "Processing..." : "Explore Plan"}
                {!isSubmitting && <ArrowRight className="w-5 h-5 ml-1" />}
              </button>
            </div>
            
          </div>
        </div>

      </div>

      {/* 3. Hero Footer (Auto-Looping Partner Carousel) */}
      <div className="w-full bg-[#0a0d0e]/80 border-t border-white/5 py-6 mt-auto overflow-hidden relative z-10">
        {/* CSS for infinite marquee */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 30s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}} />
        
        <div className="animate-marquee items-center gap-16 md:gap-24 px-8">
          {/* We duplicate the list to make the loop seamless */}
          {[1, 2].map((set) => (
            <React.Fragment key={set}>
              {/* Mockup Partner Logos */}
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <Hexagon className="w-6 h-6 text-[#119c8f]" />
                <span className="font-bold text-[18px] tracking-wide">FLUIDEFI</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <div className="bg-[#f3ba2f] p-1 rounded-sm"><Box className="w-5 h-5 text-black" fill="currentColor" /></div>
                <span className="font-bold text-[18px]">BNB Chain</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <Activity className="w-6 h-6 text-white" />
                <span className="font-bold text-[18px]">Spherule</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <Shield className="w-6 h-6 text-white" />
                <span className="font-bold text-[18px]">web3auth</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <Hexagon className="w-6 h-6 text-[#119c8f]" />
                <span className="font-bold text-[18px] tracking-wide">FLUIDEFI</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors cursor-default">
                <Coins className="w-6 h-6 text-[#1677ff]" />
                <span className="font-bold text-[18px] italic">Alipay</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

    </section>
  );
}