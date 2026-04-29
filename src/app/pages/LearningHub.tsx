import React from "react";
import { Link } from "react-router";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import { InnerHeroSection } from "../components/InnerHeroSection";
import { ArrowRight, BookOpenText, ShieldCheck, Landmark, WalletCards } from "lucide-react";

const resources = [
  {
    title: "Getting Started Guides",
    description:
      "Step-by-step onboarding for creating circles, inviting members, and setting contribution rules.",
    icon: <BookOpenText className="w-5 h-5 text-[#119c8f] transition-colors duration-300 group-hover:text-white" />,
    cta: "Read Guide",
  },
  {
    title: "Security & Trust Playbook",
    description:
      "Learn verification best practices, dispute handling models, and member trust frameworks.",
    icon: <ShieldCheck className="w-5 h-5 text-[#119c8f] transition-colors duration-300 group-hover:text-white" />,
    cta: "View Playbook",
  },
  {
    title: "Governance Essentials",
    description:
      "Understand DAO voting flows, proposal mechanics, and transparent decision-making patterns.",
    icon: <Landmark className="w-5 h-5 text-[#119c8f] transition-colors duration-300 group-hover:text-white" />,
    cta: "Explore Governance",
  },
  {
    title: "Fiat + Crypto Operations",
    description:
      "Best practices for handling mixed payment rails, contribution reconciliation, and payout readiness.",
    icon: <WalletCards className="w-5 h-5 text-[#119c8f] transition-colors duration-300 group-hover:text-white" />,
    cta: "Learn Operations",
  },
];

export function LearningHub() {
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full">
        <InnerHeroSection
          badge="Learning Hub"
          title="Master community-powered savings with practical resources."
          description="Explore curated content to help your group run better cycles, reduce risk, and grow trust with transparent financial collaboration."
        />

        <section className="max-w-[1140px] mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((resource) => (
              <article
                key={resource.title}
                className="group bg-white rounded-[24px] border border-[#e2e8f0] p-7 shadow-[0_12px_35px_rgba(1,24,33,0.07)] hover:border-[#119c8f33] hover:shadow-[0_18px_40px_rgba(1,24,33,0.12)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f0fdfa] border border-[#d7f3ef] flex items-center justify-center transition-all duration-300 group-hover:bg-[#119c8f] group-hover:border-[#119c8f]">
                  <span className="transition-all duration-300 group-hover:scale-125 group-hover:text-white">
                    {resource.icon}
                  </span>
                </div>
                <h3 className="mt-5 text-[24px] font-bold text-[#011821]">{resource.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-[#545454]">{resource.description}</p>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 text-[#119c8f] font-semibold text-[15px] hover:text-[#0e8277] transition-colors cursor-pointer"
                >
                  {resource.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-[1140px] mx-auto px-6 pb-16 lg:pb-24">
          <div className="rounded-[32px] border border-[#e2e8f0] bg-white p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-[#011821] leading-tight">
                Need personalized guidance?
              </h2>
              <p className="mt-3 text-[16px] text-[#545454] max-w-[620px]">
                Talk to our team for onboarding support, governance setup, and a rollout
                plan for your savings community.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#119c8f] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0e8277] transition-colors"
            >
              Contact Team
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
