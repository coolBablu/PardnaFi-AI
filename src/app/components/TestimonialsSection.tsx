import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { Quote, Star } from "lucide-react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import imgMike from "figma:asset/25c2e8067e96a2fa2c2659b28b2a33bfd651e633.png";
// Fallbacks for the other avatars from unsplash
const imgRichards = "https://images.unsplash.com/photo-1680104073282-8462cdf70b6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBmYWNlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc1ODAyMzM2fDA&ixlib=rb-4.1.0&q=80&w=1080";
const imgThomas = "https://images.unsplash.com/photo-1656338997878-279d71d48f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBzbWlsaW5nJTIwZmFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTgwMjMzNnww&ixlib=rb-4.1.0&q=80&w=1080";

const testimonials = [
  {
    text: "Setting up our savings group was incredibly simple. Within minutes, we had everything organized and running smoothly. It feels great to have a transparent system we can trust.",
    name: "Mike Torello",
    role: "CEO of Initech",
    avatar: imgMike,
  },
  {
    text: "Inviting members and managing contributions has never been easier. Everyone stays on the same page, and the entire process feels seamless and secure.",
    name: "Richards Hawkins",
    role: "Marketing Manager of Upnow",
    avatar: imgRichards,
  },
  {
    text: "The payout cycles and governance features bring complete clarity and fairness. It's the perfect solution for collaborative savings with full control.",
    name: "Thomas Magnum",
    role: "Barellon NSW",
    avatar: imgThomas,
  },
  {
    text: "I love the DAO governance aspects. Letting the community vote on payouts and rules gives everyone a voice and ensures no single point of failure.",
    name: "Sarah Jenkins",
    role: "Freelance Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=facearea&facepad=4&w=256&h=256&q=80",
  }
];

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShowState, setSlidesToShowState] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSlidesToShowState(1);
      else if (window.innerWidth < 1024) setSlidesToShowState(2);
      else setSlidesToShowState(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    beforeChange: (current: number, next: number) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  const getHighlightedIndex = () => {
    // Determine which relative index should be highlighted based on viewport
    if (slidesToShowState === 3) return (currentSlide + 1) % testimonials.length;
    if (slidesToShowState === 2) return currentSlide % testimonials.length;
    return currentSlide % testimonials.length;
  };

  const highlightedIndex = getHighlightedIndex();

  return (
    <section 
      className="flex flex-col items-center justify-center px-6 py-16 md:py-24 w-full bg-[#f8fbfb]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="w-full max-w-[1140px] flex flex-col items-center">
        
        {/* Header Area */}
        <div className="flex flex-col items-center text-center gap-4 mb-12 md:mb-16">
          <div className="bg-white border border-[#eaecf0] px-4 py-1.5 rounded-full shadow-sm">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#1a1a1a]">
              TESTIMONIAL
            </span>
          </div>
          <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-bold leading-[1.2] text-[#011821] m-0">
            Get To Know Our Clients
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="w-full max-w-[1200px] px-2 md:px-0 relative">
          {/* Injecting some custom CSS to style the slick slider dots so they look clean */}
          <style dangerouslySetInnerHTML={{__html: `
            .slick-slide { padding: 0 12px; }
            .slick-dots { bottom: -40px; }
            .slick-dots li button:before { font-size: 10px; color: #034a49; opacity: 0.3; }
            .slick-dots li.slick-active button:before { color: #034a49; opacity: 1; }
          `}} />

          <Slider {...settings}>
            {testimonials.map((testimonial, index) => {
              const isDark = index === highlightedIndex;
              
              return (
                <div key={index} className="h-full py-4">
                  <div 
                    className={`flex flex-col justify-between h-full min-h-[380px] p-8 md:p-10 rounded-[24px] shadow-sm border ${
                      isDark 
                        ? "bg-[#034a49] border-[#034a49] text-white" 
                        : "bg-white border-[#eaecf0] text-[#011821]"
                    } transition-all duration-300 transform ${isDark ? "scale-105 shadow-xl z-10 relative" : "scale-100"}`}
                  >
                    <div className="flex flex-col items-start gap-6">
                      <Quote 
                        className={`w-10 h-10 ${isDark ? "text-[#12cc5e]" : "text-[#12cc5e]"}`} 
                        strokeWidth={2}
                      />
                      
                      <p className={`text-[15px] md:text-[16px] leading-[1.7] ${isDark ? "text-white/90" : "text-[#545454]"} m-0`}>
                        {testimonial.text}
                      </p>
                    </div>

                    <div className="flex flex-col mt-8 pt-8">
                      {/* Stars */}
                      <div className="bg-[#12cc5e] inline-flex items-center px-2 py-1 rounded-[4px] gap-0.5 w-max mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-3.5 h-3.5 text-white fill-white" />
                        ))}
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-4">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-[48px] h-[48px] rounded-full object-cover border-2 border-transparent"
                        />
                        <div className="flex flex-col">
                          <span className={`font-bold text-[16px] leading-tight ${isDark ? "text-white" : "text-[#011821]"}`}>
                            {testimonial.name}
                          </span>
                          <span className={`text-[14px] leading-tight mt-1 ${isDark ? "text-white/70" : "text-[#545454]"}`}>
                            {testimonial.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
}