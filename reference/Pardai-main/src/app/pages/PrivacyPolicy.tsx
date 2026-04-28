import React from "react";
import { Link } from "react-router";
import { ArrowLeft, Shield, Lock, Eye, Server } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Standard Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-16 lg:py-24 mt-[80px]">
        <div className="max-w-[800px] mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#f0fdfa] text-[#0d877f] px-3 py-1.5 rounded-full mb-6">
              <Shield className="w-4 h-4" />
              <span className="text-[12px] font-bold uppercase tracking-wider">Privacy First</span>
            </div>
            <h1 className="text-[40px] md:text-[48px] font-bold text-[#011821] leading-[1.1] mb-6">
              Privacy Policy
            </h1>
            <p className="text-[16px] text-[#545454] leading-relaxed">
              Last updated: April 12, 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-[#545454]">
            <p className="text-[16px] leading-[1.8] mb-8">
              At PardnaFi, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our application. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
            </p>

            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <Eye className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">1. Information We Collect</h2>
                </div>
                <p className="text-[16px] leading-[1.8] mb-4">
                  We may collect information about you in a variety of ways. The information we may collect on the Site includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.6]">
                  <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, and telephone number, that you voluntarily give to us when you register with the Site.</li>
                  <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method or wallet address, which may be collected when you join a savings circle.</li>
                  <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, and your operating system.</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <Server className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">2. Use of Your Information</h2>
                </div>
                <p className="text-[16px] leading-[1.8] mb-4">
                  Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.6]">
                  <li>Create and manage your account.</li>
                  <li>Process your transactions and manage your savings circle participation.</li>
                  <li>Email you regarding your account or order.</li>
                  <li>Increase the efficiency and operation of the Site.</li>
                  <li>Monitor and analyze usage and trends to improve your experience.</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <h2 className="text-[24px] font-bold text-[#011821] m-0">3. Security of Your Information</h2>
                </div>
                <p className="text-[16px] leading-[1.8]">
                  We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                </p>
              </section>

              <section>
                <h2 className="text-[24px] font-bold text-[#011821] mb-4">4. Policy for Minors</h2>
                <p className="text-[16px] leading-[1.8]">
                  We do not knowingly solicit information from or market to children under the age of 18. If you become aware of any data we have collected from children under age 18, please contact us using the contact information provided below.
                </p>
              </section>

              <section>
                <h2 className="text-[24px] font-bold text-[#011821] mb-4">5. Contact Us</h2>
                <p className="text-[16px] leading-[1.8]">
                  If you have questions or comments about this Privacy Policy, please contact us at:
                  <br /><br />
                  <strong>PardnaFi Support</strong><br />
                  Email: privacy@pardnafi.com<br />
                  Address: 123 Web3 Street, Decentralized City, 101010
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