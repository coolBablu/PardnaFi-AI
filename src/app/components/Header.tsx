import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const landingStyleRoutes = new Set([
    "/",
    "/contact",
    "/help",
    "/who-is-pardnafi-for",
    "/learning-hub",
  ]);
  const isLandingStyleHeader = landingStyleRoutes.has(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const headerBgClass = isLandingStyleHeader && !isScrolled 
    ? "bg-transparent border-transparent py-2" 
    : "bg-[#0d1112] shadow-xl border-b border-white/5";

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Who is PardnaFi For", to: "/who-is-pardnafi-for" },
    { label: "Learning Hub", to: "/learning-hub" },
    { label: "Help", to: "/help" },
  ];

  const isActiveLink = (path: string) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${headerBgClass}`}>
      <div className="w-full max-w-[1140px] mx-auto px-6 xl:px-0 h-[80px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={imgLogo} alt="PardnaFi" className="h-8 md:h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((item) => (
            <Link 
              key={item.label} 
              to={item.to}
              className={`text-[15px] font-medium transition-colors ${
                isActiveLink(item.to)
                  ? "text-[#d2fa55]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <Link to="/register" className="hidden lg:flex items-center justify-center bg-white text-[#0d1112] px-7 py-3 rounded-full font-semibold text-[15px] hover:bg-[#d2fa55] transition-colors cursor-pointer">
          Join Us
        </Link>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            to="/register"
            className="inline-flex items-center justify-center bg-white text-[#0d1112] px-4 py-2 rounded-full font-semibold text-[14px] hover:bg-[#d2fa55] transition-colors cursor-pointer"
          >
            Join Us
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="w-10 h-10 rounded-xl border border-white/15 bg-white/10 text-white flex items-center justify-center cursor-pointer transition-colors hover:bg-white/20"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-[320px] opacity-100 border-t border-white/10" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-6 pb-5 pt-4 bg-[#0d1112]/95 backdrop-blur-sm flex flex-col gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`w-full rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                isActiveLink(item.to)
                  ? "bg-white/10 text-[#d2fa55]"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}