import React from "react";
import { Link } from "react-router";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import { ArrowRight, Building2, Handshake, Users, Wallet } from "lucide-react";

const audiences = [
  {
    title: "Community Savings Groups",
    description:
      "Run transparent contribution circles with clear payout rotation, contribution reminders, and trusted member governance.",
    icon: <Users className="w-6 h-6 text-[#119c8f]" />,
  },
  {
    title: "SMEs & Trade Networks",
    description:
      "Pool business capital with structured cycles to support inventory, expansion, and short-term cashflow needs.",
    icon: <Building2 className="w-6 h-6 text-[#119c8f]" />,
  },
  {
    title: "Cooperative Associations",
    description:
      "Digitize cooperative workflows with DAO-enabled approvals, audit trails, and fair dispute resolution.",
    icon: <Handshake className="w-6 h-6 text-[#119c8f]" />,
  },
  {
    title: "Crypto + Fiat Contributors",
    description:
      "Support mixed contribution rails so members can participate using wallets, cards, and bank-friendly methods.",
    icon: <Wallet className="w-6 h-6 text-[#119c8f]" />,
  },
];

export function WhoIsPardnaFiFor() {
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full mt-[80px]">
        <section className="bg-[#0d1112] py-20 px-6">
          <div className="max-w-[900px] mx-auto text-center">
            <p className="inline-flex px-5 py-2 rounded-full bg-[#034a49] text-white text-[12px] font-semibold uppercase tracking-wider">
              Who is PardnaFi for
            </p>
            <h1 className="mt-6 text-[40px] md:text-[56px] font-bold text-white leading-tight">
              Built for trusted communities and growth-focused teams.
            </h1>
            <p className="mt-6 text-[18px] text-white/80 max-w-[680px] mx-auto">
              Whether you are running a savings circle, a cooperative, or a business
              network, PardnaFi helps you coordinate transparent pooled finance at scale.
            </p>
          </div>
        </section>

        <section className="max-w-[1140px] mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {audiences.map((item) => (
              <article
                key={item.title}
                className="bg-white rounded-[24px] border border-[#e2e8f0] p-7 shadow-[0_12px_35px_rgba(1,24,33,0.07)]"
              >
                <div className="w-12 h-12 rounded-full bg-[#f0fdfa] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-[24px] font-bold text-[#011821]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-[#545454]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-[1140px] mx-auto px-6 pb-16 lg:pb-24">
          <div className="rounded-[32px] bg-gradient-to-r from-[#011821] to-[#0d877f] p-8 md:p-12 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-[620px]">
              <h2 className="text-[32px] md:text-[40px] font-bold leading-tight">
                Start your circle with confidence.
              </h2>
              <p className="mt-3 text-[16px] text-white/85">
                Launch in minutes and onboard members with transparent rules, fair payout
                cycles, and community-first governance.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-[#d2fa55] text-[#011821] px-6 py-3 rounded-full font-semibold hover:bg-[#bce045] transition-colors"
            >
              Join Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
