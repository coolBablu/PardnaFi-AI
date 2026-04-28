import { ArrowRight, Twitter, Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";
import imgLogo from "figma:asset/56f2b7684d343909867de51110775dde3d820dbf.png";
import bannerBgImage from "figma:asset/9158943842a71a116c9c9d394ac8d4caf55b7bec.png";
import darkFooterBg from "figma:asset/59e3da133f6ac52e4abfb9ad5d3d1846fdc75833.png";

export function FooterSection() {
  return (
    <section 
      className="w-full flex flex-col items-center bg-transparent mt-12 lg:mt-24"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* CTA Box (Overlapping) */}
      <div className="w-full max-w-[1140px] mx-auto px-6 xl:px-0 relative z-10">
        <div 
          className="w-full rounded-[32px] p-10 md:p-14 lg:p-20 flex flex-col lg:flex-row items-center justify-between shadow-2xl border border-white/10 overflow-hidden relative"
          style={{ 
            backgroundImage: `url(${bannerBgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          
          {/* Left Content */}
          <div className="flex flex-col items-start gap-6 max-w-[600px]">
            {/* Badge */}
            <div className="bg-[#034a49] text-white px-5 py-2 rounded-full shadow-sm">
              <span className="text-[12px] font-semibold uppercase tracking-wider">
                TRY IT NOW
              </span>
            </div>
            
            {/* Title & Text */}
            <div className="flex flex-col gap-4">
              <h2 className="text-[32px] md:text-[44px] font-bold text-white m-0 leading-[1.15]">
                Ready to level up?
              </h2>
              <p className="text-[16px] md:text-[18px] text-white/95 leading-[1.6] m-0 max-w-[500px]">
                Understand the vision, technology, and roadmap behind PardnaFi. Learn how to get started.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Link to="/register" className="flex items-center gap-3 bg-[#119c8f] hover:bg-[#0e857a] text-white px-6 py-3.5 rounded-full border-[2px] border-[#011821] font-semibold text-[16px] transition-colors cursor-pointer">
                Get Started
                <span className="w-[28px] h-[28px] rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#011821]" strokeWidth={2.5} />
                </span>
              </Link>
              
              <Link to="/about" className="flex items-center gap-3 bg-[#d2fa55] hover:bg-[#bce045] text-[#011821] px-6 py-3.5 rounded-full border-[2px] border-[#011821] font-semibold text-[16px] transition-colors cursor-pointer">
                Learn More
                <span className="w-[28px] h-[28px] rounded-full bg-white flex items-center justify-center shrink-0 border border-[#011821]/10">
                  <ArrowRight className="w-4 h-4 text-[#011821]" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Side Empty Space (Maintaining Layout) */}
          <div className="hidden lg:block w-full max-w-[300px]"></div>
        </div>
      </div>

      {/* Dark Footer Background */}
      <div 
        className="w-full bg-[#010e14] relative -mt-[100px] md:-mt-[140px] lg:-mt-[180px] pt-[160px] md:pt-[200px] lg:pt-[260px] pb-8 overflow-hidden flex flex-col items-center"
        style={{
          backgroundImage: `url(${darkFooterBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Footer Inner Content */}
        <div className="w-full max-w-[1140px] mx-auto px-6 xl:px-0 flex flex-col items-center z-10 relative">
          
          {/* Logo Assembly */}
          <div className="flex items-center justify-center">
            <img src={imgLogo} alt="PardnaFi Logo" className="h-[40px] md:h-[50px] w-auto object-contain" />
          </div>

          {/* Primary Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mt-8">
            {[
              { label: "Who is PardnaFi For", to: "/who-is-pardnafi-for" }, 
              { label: "Learning Hub", to: "/learning-hub" }, 
              { label: "Contact", to: "/contact" }, 
              { label: "Help", to: "/help" }, 
              { label: "Support", to: "/help" }
            ].map((link) => (
              <Link 
                key={link.label} 
                to={link.to} 
                className="text-[15px] font-medium text-white hover:text-[#d2fa55] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-4 mt-6">
            {[
              { icon: <Twitter className="w-[18px] h-[18px]" />, label: "Twitter" },
              { icon: <Facebook className="w-[18px] h-[18px]" />, label: "Facebook" },
              { icon: <Instagram className="w-[18px] h-[18px]" />, label: "Instagram" },
              { icon: <Linkedin className="w-[18px] h-[18px]" />, label: "LinkedIn" }
            ].map((social, i) => (
              <a 
                key={i} 
                href={`#${social.label.toLowerCase()}`} 
                aria-label={social.label}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-all hover:scale-110"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Secondary / Policy Links */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-8 text-[12px] md:text-[13px] text-white/70 text-center px-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="opacity-50 mx-1">|</span>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Condition</Link>
            <span className="opacity-50 mx-1">|</span>
            <Link to="/cookie-notice" className="hover:text-white transition-colors">Cookie Notice</Link>
            <span className="opacity-50 mx-1">|</span>
            <Link to="/copyright-policy" className="hover:text-white transition-colors">Copyright Policy</Link>
            <span className="opacity-50 mx-1">|</span>
            <Link to="/data-policy" className="hover:text-white transition-colors">Data Policy</Link>
          </div>

          {/* Divider & Copyright */}
          <div className="w-full max-w-[1000px] border-t border-white/10 mt-6 pt-6 flex justify-center">
            <p className="text-[12px] md:text-[13px] text-white/50 m-0 font-light tracking-wide">
              © 2026, All rights reserved.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}