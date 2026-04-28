import React from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, Mail, Lock, AlertCircle, User } from "lucide-react";
import { toast } from "sonner";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";
import imgLogoIcon from "figma:asset/e7a77425712d63ca597d3a5c3e8c643408939259.png";

const registerSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is required" }),
  email: z.string().min(1, { message: "Email is required" }).email("Invalid email address"),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

type RegisterValues = z.infer<typeof registerSchema>;

export function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      terms: false,
    }
  });

  const onSubmit = async (data: RegisterValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        toast.success("Account created successfully!");
        resolve(true);
        navigate("/login");
      }, 1500);
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1112] flex relative overflow-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Background Decor */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#0d877f] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#d2fa55] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div className="w-full max-w-[480px]">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex justify-center mb-12">
            <img src={imgLogo} alt="PardnaFi" className="h-10 w-auto object-contain" />
          </Link>

          <div className="bg-white rounded-[24px] p-8 sm:p-10 shadow-2xl relative">
            <div className="absolute -top-6 -left-6 lg:-top-8 lg:-left-8 drop-shadow-xl hidden sm:block">
              <img src={imgLogoIcon} alt="Logo Mark" className="w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] object-contain" />
            </div>

            <div className="mb-8">
              <h2 className="text-[28px] font-bold text-[#011821] mb-2">Create Account</h2>
              <p className="text-[#545454] text-[15px]">Already have an account? <Link to="/login" className="text-[#119c8f] font-semibold hover:underline">Log in</Link></p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#011821]">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("fullName")}
                    type="text"
                    placeholder="Enter your full name"
                    className={`w-full pl-11 pr-4 py-3.5 bg-[#f8fafc] border ${errors.fullName ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]/20"} rounded-[12px] text-[#011821] placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all`}
                  />
                </div>
                {errors.fullName && (
                  <p className="text-red-500 text-[13px] flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.fullName.message}
                  </p>
                )}
              </div>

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

              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#011821]">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("password")}
                    type="password"
                    placeholder="Create a password"
                    className={`w-full pl-11 pr-4 py-3.5 bg-[#f8fafc] border ${errors.password ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-[#119c8f] focus:ring-[#119c8f]/20"} rounded-[12px] text-[#011821] placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all`}
                  />
                </div>
                {errors.password && (
                  <p className="text-red-500 text-[13px] flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center pt-0.5">
                    <input 
                      type="checkbox" 
                      {...register("terms")}
                      className={`peer w-5 h-5 appearance-none border-2 rounded-[6px] ${errors.terms ? 'border-red-500' : 'border-gray-300'} checked:border-[#119c8f] checked:bg-[#119c8f] transition-all cursor-pointer`}
                    />
                    <svg className="absolute w-5 h-5 hidden peer-checked:block text-white pointer-events-none p-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-[14px] text-[#545454] leading-tight">
                    I agree to the <Link to="/terms" target="_blank" className="text-[#119c8f] hover:underline font-medium">Terms of Service</Link> and <Link to="/privacy" target="_blank" className="text-[#119c8f] hover:underline font-medium">Privacy Policy</Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="text-red-500 text-[13px] flex items-center gap-1 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.terms.message}
                  </p>
                )}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full mt-6 flex items-center justify-center gap-3 bg-[#d2fa55] hover:bg-[#bce045] text-[#011821] px-6 py-4 rounded-full border-[4px] border-[#011821] font-semibold text-[16px] transition-all group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Creating account..." : "Sign Up"}
                {!isSubmitting && (
                  <span className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center shrink-0 border border-[#011821]/10 group-hover:scale-105 transition-transform">
                    <ArrowRight className="w-4 h-4 text-[#011821]" strokeWidth={2.5} />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Left side: Branding / Info */}
      <div className="hidden lg:flex flex-col justify-between items-end w-1/2 p-12 lg:p-20 relative z-10 border-l border-white/5 text-right">
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={imgLogo} alt="PardnaFi" className="h-10 w-auto object-contain" />
        </Link>
        <div className="flex flex-col items-end mt-auto pb-20">
          <div className="bg-[#262b2d] border border-white/10 px-4 py-1.5 rounded-full mb-8 w-max">
            <span className="text-[12px] font-semibold text-white/90 uppercase tracking-[0.1em]">
              Join The Future
            </span>
          </div>
          <h1 className="text-white text-[48px] lg:text-[64px] font-bold leading-[1.1] mb-6">
            <span className="text-[#d2fa55]">Community</span> powered savings.
          </h1>
          <p className="text-white/80 text-[18px] leading-[1.6] max-w-[480px]">
            Sign up today and experience a transparent, reliable way to organize your savings goals together.
          </p>
        </div>
      </div>
    </div>
  );
}