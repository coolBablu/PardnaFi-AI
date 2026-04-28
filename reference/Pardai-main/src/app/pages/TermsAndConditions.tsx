import React from "react";
import { Link } from "react-router";
import { ArrowLeft, BookOpen, AlertTriangle, FileText, Handshake } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";

export function TermsAndConditions() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Standard Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-16 lg:py-24 mt-[80px]">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f0fdfa] text-[#0d877f] px-3 py-1.5 rounded-full mb-6">
              <BookOpen className="w-4 h-4" />
              <span className="text-[12px] font-bold uppercase tracking-wider">Terms of Service</span>
            </div>
            <h1 className="text-[40px] md:text-[48px] font-bold text-[#011821] leading-[1.1] mb-6">
              Terms and Conditions
            </h1>
            <p className="text-[16px] text-[#545454] leading-relaxed">
              Last updated: April 12, 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-[#545454]">
            <p className="text-[16px] leading-[1.8] mb-8 font-medium bg-[#f8fafc] p-6 rounded-xl border border-gray-100">
              Please read these Terms and Conditions carefully before using the PardnaFi application. By accessing or using our service, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">1. Introduction</h2>
                </div>
                <p className="text-[16px] leading-[1.8] mb-4">
                  These Terms and Conditions ("Terms") govern your use of PardnaFi ("the Service," "we," "our," or "us"). PardnaFi is a decentralized, community-powered savings platform designed to facilitate group savings circles based on the traditional pardna model.
                </p>
                <p className="text-[16px] leading-[1.8]">
                  By registering for an account, linking your digital wallet, or interacting with the platform in any way, you acknowledge that you have read, understood, and accept all terms and conditions set forth herein.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <Handshake className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">2. User Responsibilities</h2>
                </div>
                <p className="text-[16px] leading-[1.8] mb-4">
                  When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.6]">
                  <li>You are responsible for safeguarding the password and/or private keys that you use to access the Service.</li>
                  <li>You agree not to disclose your password or seed phrase to any third party.</li>
                  <li>You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</li>
                  <li>You are solely responsible for the funds you contribute to any savings circle on the platform.</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">3. Risks and Financial Disclaimer</h2>
                </div>
                <p className="text-[16px] leading-[1.8] mb-4">
                  PardnaFi facilitates interactions between users through smart contracts and blockchain technology. However, we are not a financial institution, bank, broker, or investment advisor.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.6]">
                  <li><strong>No Guarantees:</strong> We do not guarantee the performance of any savings circle or the actions of other users in your circle.</li>
                  <li><strong>Smart Contract Risk:</strong> By using the platform, you acknowledge the inherent risks associated with cryptographic systems, including but not limited to bugs, vulnerabilities, or regulatory actions.</li>
                  <li><strong>Asset Volatility:</strong> If you contribute using cryptocurrencies, you bear the risk of market volatility and price fluctuations.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[24px] font-bold text-[#011821] mb-4">4. Prohibited Activities</h2>
                <p className="text-[16px] leading-[1.8] mb-4">
                  You agree not to engage in any of the following activities:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.6]">
                  <li>Using the Service for any illegal purpose or in violation of any local, state, national, or international law.</li>
                  <li>Violating or encouraging others to violate any right of a third party, including by infringing or misappropriating any third-party intellectual property right.</li>
                  <li>Interfering with security-related features of the Service.</li>
                  <li>Performing any fraudulent activity including impersonating any person or entity, or claiming a false affiliation.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-[24px] font-bold text-[#011821] mb-4">5. Modifications and Interruptions</h2>
                <p className="text-[16px] leading-[1.8]">
                  We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice. However, we have no obligation to update any information on our Site. We also reserve the right to modify or discontinue all or part of the Site without notice at any time. We will not be liable to you or any third party for any modification, price change, suspension, or discontinuance of the Site.
                </p>
              </section>
              
              <section>
                <h2 className="text-[24px] font-bold text-[#011821] mb-4">6. Governing Law</h2>
                <p className="text-[16px] leading-[1.8]">
                  These Terms shall be governed by and defined following the laws of the jurisdiction in which PardnaFi operates. By using this service, you irrevocably consent that the courts of that jurisdiction shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Standard Footer */}
      <FooterSection />
    </div>
  );
}