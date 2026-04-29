import React, { useState } from "react";
import { Link } from "react-router";
import { Search, Mail, MessageCircle, PhoneCall, ChevronDown, ChevronUp, HelpCircle, User, Shield, CreditCard, Twitter, Send } from "lucide-react";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import { InnerHeroSection } from "../components/InnerHeroSection";

const FAQs = [
  {
    category: "General",
    icon: <HelpCircle className="w-5 h-5" />,
    questions: [
      {
        q: "What is PardnaFi?",
        a: "PardnaFi is a decentralized savings platform that digitizes the traditional 'pardna' or rotating savings and credit association (ROSCA) model using blockchain technology."
      },
      {
        q: "How do I join a savings circle?",
        a: "Once you create an account and connect your wallet, you can browse available circles or accept an invitation to join a private circle. You'll need to agree to the contribution schedule before joining."
      },
      {
        q: "Are my funds secure?",
        a: "Yes. Your funds are locked in audited smart contracts. However, as with any crypto platform, there are inherent risks. We recommend reading our Terms of Service for full details."
      }
    ]
  },
  {
    category: "Account & Profile",
    icon: <User className="w-5 h-5" />,
    questions: [
      {
        q: "How do I reset my password?",
        a: "Click on 'Forgot Password' on the login screen, enter your email address, and we'll send you a link to securely reset your password."
      },
      {
        q: "Can I change my connected wallet?",
        a: "Yes, you can manage your connected wallets in your Profile Settings. Note that you cannot change the wallet used for an active savings circle."
      }
    ]
  },
  {
    category: "Payments & Payouts",
    icon: <CreditCard className="w-5 h-5" />,
    questions: [
      {
        q: "What cryptocurrencies are supported?",
        a: "Currently, we support USDC and USDT on Ethereum and Polygon networks. We are constantly working to add more supported networks and stablecoins."
      },
      {
        q: "When do I receive my payout?",
        a: "Payouts are automatically distributed by the smart contract to the designated recipient's wallet on the scheduled payout date, provided all members have made their contributions."
      }
    ]
  }
];

export function HelpSupport() {
  const [openFaq, setOpenFaq] = useState<string | null>("What is PardnaFi?");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFaq = (question: string) => {
    setOpenFaq(openFaq === question ? null : question);
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full">
        <InnerHeroSection
          title="How can we help you?"
          description="Search our knowledge base or browse categories below to find the answers you need."
          containerClassName="max-w-[800px]"
        >
          <div className="relative max-w-[600px] mx-auto mt-10">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 rounded-full bg-white border-0 text-[16px] text-[#011821] placeholder-gray-400 focus:ring-2 focus:ring-[#119c8f] outline-none shadow-lg"
              placeholder="Search for articles, questions, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </InnerHeroSection>

        {/* Main Content */}
        <div className="max-w-[1140px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* FAQ Column */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-[32px] font-bold text-[#011821] mb-2">Frequently Asked Questions</h2>
              <p className="text-[#545454] mb-8">Find quick answers to common questions about PardnaFi.</p>
            </div>

            {FAQs.map((category, idx) => (
              <div key={idx} className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#f0fdfa] flex items-center justify-center text-[#119c8f]">
                    {category.icon}
                  </div>
                  <h3 className="text-[24px] font-bold text-[#011821]">{category.category}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.questions.map((item, i) => (
                    <div 
                      key={i} 
                      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === item.q ? 'border-[#119c8f] bg-white shadow-md' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                    >
                      <button
                        className="w-full flex items-center justify-between p-5 text-left bg-transparent cursor-pointer"
                        onClick={() => toggleFaq(item.q)}
                      >
                        <span className="text-[16px] font-semibold text-[#011821] pr-8">{item.q}</span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${openFaq === item.q ? 'bg-[#119c8f] text-white' : 'bg-gray-100 text-gray-500'}`}>
                          {openFaq === item.q ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </button>
                      
                      <div 
                        className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === item.q ? 'max-h-[500px] pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                      >
                        <p className="text-[#545454] text-[15px] leading-relaxed pt-2 border-t border-gray-100">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-[120px]">
              <h3 className="text-[24px] font-bold text-[#011821] mb-2">Still need help?</h3>
              <p className="text-[#545454] mb-8 text-[15px]">Our support team is available 24/7 to assist you with any questions or issues.</p>
              
              <div className="space-y-6">
                {/* Email Support */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#011821] mb-1">Email Support</h4>
                    <p className="text-[14px] text-[#545454] mb-2">Drop us a line anytime.</p>
                    <a href="mailto:support@pardnafi.com" className="text-[#119c8f] font-medium text-[15px] hover:underline">
                      support@pardnafi.com
                    </a>
                  </div>
                </div>

                {/* Live Chat */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#011821] mb-1">Live Chat</h4>
                    <p className="text-[14px] text-[#545454] mb-2">Available Mon-Fri, 9am-5pm.</p>
                    <button className="text-[#119c8f] font-medium text-[15px] hover:underline bg-transparent p-0">
                      Start a conversation
                    </button>
                  </div>
                </div>

                {/* Phone Support */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#f8fafc] border border-gray-100 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5 text-[#119c8f]" />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#011821] mb-1">Phone</h4>
                    <p className="text-[14px] text-[#545454] mb-2">For urgent matters.</p>
                    <a href="tel:+12345678900" className="text-[#119c8f] font-medium text-[15px] hover:underline">
                      +1 (234) 567-8900
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100">
                <h4 className="text-[14px] font-semibold text-[#011821] uppercase tracking-wider mb-4">Follow Us</h4>
                <div className="flex items-center gap-3">
                  {[
                    { label: "Twitter", icon: <Twitter className="w-4 h-4" /> },
                    { label: "Discord", icon: <MessageCircle className="w-4 h-4" /> },
                    { label: "Telegram", icon: <Send className="w-4 h-4" /> },
                  ].map((social) => (
                    <a 
                      key={social.label}
                      href={`#${social.label.toLowerCase()}`}
                      aria-label={social.label}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f8fafc] border border-gray-100 text-[#545454] hover:bg-[#119c8f] hover:text-white hover:border-[#119c8f] transition-all"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>

      <FooterSection />
    </div>
  );
}