import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck, Users, WalletCards, Landmark, TrendingUp } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import { InnerHeroSection } from "../components/InnerHeroSection";

const highlights = [
  {
    title: "Transparent Circles",
    description: "Track contribution cycles, payouts, and member commitments with full clarity.",
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: "Secure Financial Flows",
    description: "Operate with trust-first safeguards, audit-ready events, and role-aware access.",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    title: "Fiat + Crypto Ready",
    description: "Support modern communities with flexible rails for contributions and payouts.",
    icon: <WalletCards className="w-5 h-5" />,
  },
];

const stats = [
  {
    label: "Active members",
    target: 18000,
    formatter: (value: number) => `${Math.floor(value).toLocaleString()}+`,
    glow: "from-[#119c8f]/30 to-[#119c8f]/0",
  },
  {
    label: "Savings circles",
    target: 420,
    formatter: (value: number) => `${Math.floor(value).toLocaleString()}+`,
    glow: "from-[#0ea5e9]/30 to-[#0ea5e9]/0",
  },
  {
    label: "Total coordinated volume",
    target: 12400000,
    formatter: (value: number) => `€${(value / 1000000).toFixed(1)}M`,
    glow: "from-[#a3e635]/30 to-[#a3e635]/0",
  },
];

const team = [
  {
    name: "Ayo Kareem",
    role: "Founder & Product Lead",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80",
    imagePosition: "center 24%",
  },
  {
    name: "Nadia Yusuf",
    role: "Head of Operations",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
    imagePosition: "center 22%",
  },
  {
    name: "Daniel Okon",
    role: "Governance & Compliance",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80",
    imagePosition: "center 20%",
  },
];

export function AboutUs() {
  const whySectionRef = useRef<HTMLElement | null>(null);
  const [hasWhySectionEntered, setHasWhySectionEntered] = useState(false);
  const [statValues, setStatValues] = useState<number[]>(() => stats.map(() => 0));

  useEffect(() => {
    const section = whySectionRef.current;
    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasWhySectionEntered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasWhySectionEntered) {
      return;
    }

    const durationMs = 2400;
    const start = performance.now();
    let frameId = 0;

    const animate = (timestamp: number) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setStatValues(stats.map((stat) => stat.target * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [hasWhySectionEntered]);

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full">
        <InnerHeroSection
          badge="About PardnaFi"
          title="Building trusted, community-powered finance for modern savings groups."
          description="PardnaFi transforms traditional rotating savings culture into a secure digital experience with transparency, fairness, and growth at the center."
        />

        <section className="max-w-[1140px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
          <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-7 shadow-[0_12px_35px_rgba(1,24,33,0.07)]">
            <h2 className="text-[32px] font-bold text-[#011821] leading-tight">Our Mission</h2>
            <p className="mt-4 text-[16px] leading-8 text-[#545454]">
              We empower communities to save, govern, and grow together through transparent financial coordination.
              Our platform blends proven contribution models with modern fintech infrastructure so every member can
              participate with confidence.
            </p>
          </article>

          <article className="bg-gradient-to-br from-[#011821] to-[#0d877f] rounded-[24px] p-7 text-white shadow-[0_12px_35px_rgba(1,24,33,0.2)]">
            <div className="w-12 h-12 rounded-full bg-white/15 grid place-items-center">
              <Landmark className="w-6 h-6" />
            </div>
            <h3 className="mt-5 text-[24px] font-bold">Governed by trust</h3>
            <p className="mt-3 text-[15px] leading-7 text-white/85">
              From proposals to payouts, members stay aligned through accountable governance and clear rules.
            </p>
          </article>
        </section>

        <section
          ref={whySectionRef}
          className="max-w-[1140px] mx-auto px-6 pb-16 lg:pb-24"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#119c8f]">Why PardnaFi</p>
          <h2 className="mt-3 text-[34px] md:text-[42px] font-bold text-[#011821] leading-tight">
            Why Communities
            <span className="text-[#119c8f]"> Choose Us</span>
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className="group relative bg-white/85 backdrop-blur-sm rounded-[24px] border border-[#e2e8f0] p-7 shadow-[0_12px_30px_rgba(1,24,33,0.08)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(1,24,33,0.14)] hover:border-[#119c8f4d] transition-all duration-300"
                style={{
                  opacity: hasWhySectionEntered ? 1 : 0,
                  transform: hasWhySectionEntered ? "translateY(0)" : "translateY(18px)",
                  transitionDelay: `${index * 120}ms`,
                }}
              >
                <div className="absolute inset-0 rounded-[24px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_top_right,rgba(17,156,143,0.2),transparent_50%)]" />
                <div className="w-14 h-14 rounded-2xl bg-[#f0fdfa] border border-[#d7f3ef] grid place-items-center shadow-[0_6px_18px_rgba(17,156,143,0.18)] group-hover:bg-[#119c8f] group-hover:border-[#119c8f] transition-all duration-300">
                  <span className="text-[#119c8f] group-hover:text-white transition-colors duration-300">{item.icon}</span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold text-[#011821]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-[#545454]">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {stats.map((stat, index) => (
              <article
                key={stat.label}
                className="group relative bg-white rounded-[24px] border border-[#e2e8f0] p-6 shadow-[0_10px_24px_rgba(1,24,33,0.06)] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(1,24,33,0.12)] transition-all duration-300 overflow-hidden"
                style={{
                  opacity: hasWhySectionEntered ? 1 : 0,
                  transform: hasWhySectionEntered ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: `${index * 140 + 180}ms`,
                }}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.glow}`} />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[36px] md:text-[40px] font-bold text-[#011821] tracking-tight leading-none">
                      {stat.formatter(statValues[index] || 0)}
                    </p>
                    <p className="text-[14px] text-[#64748b] mt-2">{stat.label}</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#f0fdfa] border border-[#d7f3ef] grid place-items-center text-[#119c8f] group-hover:bg-[#119c8f] group-hover:text-white transition-colors">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-[1140px] mx-auto px-6 pb-16 lg:pb-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#119c8f]">Meet the team</p>
          <h2 className="mt-3 text-[34px] md:text-[42px] font-bold text-[#011821] leading-tight">
            The People Behind
            <span className="text-[#119c8f]"> PardnaFi</span>
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <article
                key={member.name}
                className="group bg-white rounded-[24px] border border-[#e2e8f0] overflow-hidden shadow-[0_10px_24px_rgba(1,24,33,0.06)] hover:-translate-y-1.5 hover:border-[#119c8f66] hover:shadow-[0_16px_34px_rgba(1,24,33,0.16)] transition-all duration-300"
              >
                <div className="h-[220px] w-full overflow-hidden bg-[#f1f5f9]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                    style={{ objectPosition: member.imagePosition }}
                  />
                </div>
                <div className="p-6 bg-white group-hover:bg-gradient-to-r group-hover:from-[#011821] group-hover:to-[#0d877f] transition-colors duration-300">
                  <h3 className="text-[20px] font-bold text-[#011821] group-hover:text-white transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[14px] text-[#64748b] group-hover:text-white/85 mt-1 transition-colors duration-300">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>

      <FooterSection />
    </div>
  );
}
