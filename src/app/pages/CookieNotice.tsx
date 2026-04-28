import React from "react";
import { Cookie } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";

export function CookieNotice() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-16 lg:py-24 mt-[80px]">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f0fdfa] text-[#0d877f] px-3 py-1.5 rounded-full mb-6">
              <Cookie className="w-4 h-4" />
              <span className="text-[12px] font-bold uppercase tracking-wider">Cookie Notice</span>
            </div>
            <h1 className="text-[40px] md:text-[48px] font-bold text-[#011821] leading-[1.1] mb-6">
              Cookie Notice
            </h1>
            <p className="text-[16px] text-[#545454] leading-relaxed">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="space-y-10 text-[#545454]">
            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">1. What Are Cookies?</h2>
              <p className="text-[16px] leading-[1.8]">
                Cookies are small text files stored on your device when you visit PardnaFi.
                They help us remember your preferences, improve security, and measure
                performance.
              </p>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">2. How We Use Cookies</h2>
              <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.8]">
                <li>Essential cookies to keep authentication and session flows stable.</li>
                <li>Preference cookies to remember language and interface settings.</li>
                <li>Analytics cookies to understand usage and improve user experience.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">3. Managing Cookies</h2>
              <p className="text-[16px] leading-[1.8]">
                You can disable cookies through your browser settings. Please note that
                blocking essential cookies may affect login, navigation, and contribution
                workflows on the platform.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
