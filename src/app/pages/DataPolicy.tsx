import React from "react";
import { Database } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";

export function DataPolicy() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-16 lg:py-24 mt-[80px]">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f0fdfa] text-[#0d877f] px-3 py-1.5 rounded-full mb-6">
              <Database className="w-4 h-4" />
              <span className="text-[12px] font-bold uppercase tracking-wider">Data Policy</span>
            </div>
            <h1 className="text-[40px] md:text-[48px] font-bold text-[#011821] leading-[1.1] mb-6">
              Data Policy
            </h1>
            <p className="text-[16px] text-[#545454] leading-relaxed">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="space-y-10 text-[#545454]">
            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">1. Data We Process</h2>
              <p className="text-[16px] leading-[1.8]">
                PardnaFi processes account, transaction, and operational data required to run
                contribution cycles, payout assignments, and support workflows.
              </p>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">2. Purpose of Processing</h2>
              <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.8]">
                <li>Deliver reliable group savings and payout experiences.</li>
                <li>Maintain fraud prevention, risk controls, and dispute audit trails.</li>
                <li>Improve platform quality through product and performance analysis.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">3. Retention and Security</h2>
              <p className="text-[16px] leading-[1.8]">
                We retain data only as long as needed for legal, security, and operational
                obligations. Technical and organizational safeguards are applied to protect
                stored and transmitted information.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
