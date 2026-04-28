import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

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

  const headerBgClass = isHome && !isScrolled 
    ? "bg-transparent border-transparent py-2" 
    : "bg-[#0d1112] shadow-xl border-b border-white/5";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${headerBgClass}`}>
      <div className="w-full max-w-[1140px] mx-auto px-6 xl:px-0 h-[80px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={imgLogo} alt="PardnaFi" className="h-8 md:h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {[
            { label: "Home", href: "/#" }, 
            { label: "Who is PardnaFi For", href: "/#who-is-pardnafi-for" }, 
            { label: "Learning Hub", href: "/#learning-hub" }, 
            { label: "Help", href: "/help" }
          ].map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-[15px] font-medium text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <Link to="/register" className="hidden md:flex items-center justify-center bg-white text-[#0d1112] px-7 py-3 rounded-full font-semibold text-[15px] hover:bg-[#d2fa55] transition-colors cursor-pointer">
          Join Us
        </Link>
      </div>
    </header>
  );
}