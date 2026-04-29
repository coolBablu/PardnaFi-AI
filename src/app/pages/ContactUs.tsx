import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Header } from "../components/Header";
import { FooterSection } from "../components/FooterSection";
import { InnerHeroSection } from "../components/InnerHeroSection";
import { Mail, PhoneCall, MapPin, Send, Twitter, Linkedin, Instagram, MessageCircle } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Contact form submitted:", data);
    toast.success("Message sent successfully! We'll be in touch soon.");
    reset();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />

      <main className="flex-1 w-full">
        <InnerHeroSection
          title="Get in Touch"
          description="Have questions, feedback, or need support? Our team is here to help you navigate your financial journey."
          containerClassName="max-w-[1140px]"
        />

        {/* Main Content */}
        <div className="max-w-[1140px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Contact Info Column */}
          <div className="lg:col-span-4 space-y-10">
            <div>
              <h2 className="text-[32px] font-bold text-[#011821] mb-2">Contact Info</h2>
              <p className="text-[#545454] mb-8">Reach out to us directly through any of these channels.</p>
            </div>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#119c8f]" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[18px] font-bold text-[#011821] mb-1">Our Office</h4>
                  <p className="text-[15px] text-[#545454] leading-relaxed">
                    123 Innovation Drive<br />
                    Fintech District<br />
                    London, UK EC1A 1BB
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#119c8f]" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[18px] font-bold text-[#011821] mb-1">Email Us</h4>
                  <p className="text-[15px] text-[#545454] mb-2">For general inquiries and support.</p>
                  <a href="mailto:hello@pardnafi.com" className="text-[#119c8f] font-medium text-[15px] hover:underline">
                    hello@pardnafi.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-[#f0fdfa] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-[#119c8f]" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[18px] font-bold text-[#011821] mb-1">Call Us</h4>
                  <p className="text-[15px] text-[#545454] mb-2">Mon-Fri from 9am to 6pm GMT.</p>
                  <a href="tel:+442012345678" className="text-[#119c8f] font-medium text-[15px] hover:underline">
                    +44 20 1234 5678
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <h4 className="text-[16px] font-bold text-[#011821] mb-4">Connect with us</h4>
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: "Twitter", icon: <Twitter className="w-4 h-4" /> },
                  { label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
                  { label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
                  { label: "Discord", icon: <MessageCircle className="w-4 h-4" /> },
                ].map((social) => (
                  <a 
                    key={social.label}
                    href={`#${social.label.toLowerCase()}`}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm text-[#545454] hover:border-[#119c8f] hover:text-[#119c8f] transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-xl shadow-gray-200/50">
              <h3 className="text-[28px] font-bold text-[#011821] mb-2">Send us a message</h3>
              <p className="text-[#545454] mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-[14px] font-medium text-[#011821]">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      className={`w-full px-4 py-3 rounded-xl bg-[#f8fafc] border ${errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]'} focus:ring-2 focus:outline-none transition-colors text-[15px] text-[#011821]`}
                      placeholder="John Doe"
                      {...register("fullName")}
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-[13px] mt-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-[14px] font-medium text-[#011821]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`w-full px-4 py-3 rounded-xl bg-[#f8fafc] border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]'} focus:ring-2 focus:outline-none transition-colors text-[15px] text-[#011821]`}
                      placeholder="john@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-[13px] mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-[14px] font-medium text-[#011821]">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className={`w-full px-4 py-3 rounded-xl bg-[#f8fafc] border ${errors.subject ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]'} focus:ring-2 focus:outline-none transition-colors text-[15px] text-[#011821]`}
                    placeholder="How can we help you?"
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-[13px] mt-1">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-[14px] font-medium text-[#011821]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl bg-[#f8fafc] border ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]'} focus:ring-2 focus:outline-none transition-colors text-[15px] text-[#011821] resize-none`}
                    placeholder="Write your message here..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-[13px] mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#119c8f] text-white py-4 rounded-xl font-bold text-[16px] hover:bg-[#0e8277] transition-colors disabled:opacity-70 disabled:cursor-not-allowed border-2 border-[#034a49]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </main>

      <FooterSection />
    </div>
  );
}