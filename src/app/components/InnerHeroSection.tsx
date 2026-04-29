import React from "react";
import heroBgImage from "figma:asset/c6bebc8afe697c8d1b7bab5300bdad0b3210f7ba.png";

type InnerHeroSectionProps = {
  title: string;
  description?: string;
  badge?: string;
  children?: React.ReactNode;
  containerClassName?: string;
};

export function InnerHeroSection({
  title,
  description,
  badge,
  children,
  containerClassName = "max-w-[900px]",
}: InnerHeroSectionProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#0d1112] px-6 pt-32 md:pt-36 pb-20"
      style={{
        backgroundImage: `url(${heroBgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-[#0d1112]/50 pointer-events-none" />
      <div className={`mx-auto text-center relative z-10 ${containerClassName}`}>
        {badge ? (
          <p className="inline-flex px-5 py-2 rounded-full bg-[#034a49] text-white text-[12px] font-semibold uppercase tracking-wider">
            {badge}
          </p>
        ) : null}

        <h1 className={`text-[40px] md:text-[56px] font-bold text-white leading-tight ${badge ? "mt-6" : ""}`}>
          {title}
        </h1>

        {description ? (
          <p className="mt-6 text-[18px] text-white/85 max-w-[700px] mx-auto">
            {description}
          </p>
        ) : null}

        {children}
      </div>
    </section>
  );
}
