import React from "react";
import { Copyright } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";

export function CopyrightPolicy() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-16 lg:py-24 mt-[80px]">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f0fdfa] text-[#0d877f] px-3 py-1.5 rounded-full mb-6">
              <Copyright className="w-4 h-4" />
              <span className="text-[12px] font-bold uppercase tracking-wider">Copyright Policy</span>
            </div>
            <h1 className="text-[40px] md:text-[48px] font-bold text-[#011821] leading-[1.1] mb-6">
              Copyright Policy
            </h1>
            <p className="text-[16px] text-[#545454] leading-relaxed">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="space-y-10 text-[#545454]">
            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">1. Ownership</h2>
              <p className="text-[16px] leading-[1.8]">
                All platform content, including design assets, logos, interface components,
                and product copy, is owned by PardnaFi or its licensors and protected by
                applicable copyright laws.
              </p>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">2. Permitted Use</h2>
              <p className="text-[16px] leading-[1.8]">
                You may access and use platform content for personal or internal business use
                related to your savings activity. You may not copy, distribute, republish, or
                commercially exploit content without written permission.
              </p>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">3. Reporting Infringement</h2>
              <p className="text-[16px] leading-[1.8]">
                If you believe copyrighted content has been used in violation of your rights,
                contact us at legal@pardnafi.com with proof of ownership and details of the
                alleged infringement.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
