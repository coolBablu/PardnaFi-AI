import React, { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, ArrowRight, Mail, AlertCircle, CheckCircle2 } from "lucide-react";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";
import imgLogoIcon from "figma:asset/e7a77425712d63ca597d3a5c3e8c643408939259.png";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email("Invalid email address"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPassword() {
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsSuccess(true);
        resolve(true);
      }, 1500);
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1112] flex relative overflow-hidden items-center justify-center p-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[20%] w-[50%] h-[50%] bg-[#0d877f] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      
      {/* Top Logo */}
      <div className="absolute top-6 left-6 lg:top-10 lg:left-10 z-20">
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={imgLogo} alt="PardnaFi" className="h-8 lg:h-10 w-auto object-contain" />
        </Link>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-[480px] relative z-10">
        <div className="bg-white rounded-[24px] p-8 sm:p-10 shadow-2xl relative mt-10">
          <div className="absolute -top-6 -right-6 lg:-top-8 lg:-right-8 drop-shadow-xl hidden sm:block">
            <img src={imgLogoIcon} alt="Logo Mark" className="w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] object-contain" />
          </div>

          <Link to="/login" className="inline-flex items-center gap-2 text-[#545454] hover:text-[#119c8f] text-[14px] font-medium transition-colors mb-8 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Back to Log In
          </Link>

          {!isSuccess ? (
            <>
              <div className="mb-8">
                <h2 className="text-[28px] font-bold text-[#011821] mb-2">Reset Password</h2>
                <p className="text-[#545454] text-[15px] leading-relaxed">
                  Enter the email address associated with your account, and we'll send you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[14px] font-medium text-[#011821]">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="Enter your email"
                      className={`w-full pl-11 pr-4 py-3.5 bg-[#f8fafc] border ${errors.email ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]/20"} rounded-[12px] text-[#011821] placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-[13px] flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full mt-6 flex items-center justify-center gap-3 bg-[#119c8f] hover:bg-[#0e857a] text-white px-6 py-4 rounded-full border-[4px] border-[#011821] font-semibold text-[16px] transition-all group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending Link..." : "Send Reset Link"}
                  {!isSubmitting && (
                    <span className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <ArrowRight className="w-4 h-4 text-[#011821]" strokeWidth={2.5} />
                    </span>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center text-center py-6">
              <div className="w-16 h-16 bg-[#d2fa55]/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-[#119c8f]" />
              </div>
              <h2 className="text-[24px] font-bold text-[#011821] mb-3">Check your email</h2>
              <p className="text-[#545454] text-[15px] leading-relaxed mb-8">
                We've sent a password reset link to your email address. Please check your inbox and spam folder.
              </p>
              <Link 
                to="/login"
                className="w-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-[#011821] px-6 py-3.5 rounded-full font-semibold text-[15px] transition-colors cursor-pointer"
              >
                Return to Log In
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}