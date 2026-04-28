import React from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, Mail, Lock, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";
import imgLogoIcon from "figma:asset/e7a77425712d63ca597d3a5c3e8c643408939259.png";

const loginSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email("Invalid email address"),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginValues = z.infer<typeof loginSchema>;

export function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginValues) => {
    // Simulated API call
    return new Promise((resolve) => {
      setTimeout(() => {
        toast.success("Successfully logged in!");
        resolve(true);
        navigate("/dashboard");
      }, 1500);
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1112] flex relative overflow-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0d877f] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#d2fa55] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      {/* Left side: Branding / Info */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 lg:p-20 relative z-10 border-r border-white/5">
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={imgLogo} alt="PardnaFi" className="h-10 w-auto object-contain" />
        </Link>
        <div className="flex flex-col mt-auto pb-20">
          <div className="bg-[#262b2d] border border-white/10 px-4 py-1.5 rounded-full mb-8 w-max">
            <span className="text-[12px] font-semibold text-white/90 uppercase tracking-[0.1em]">
              Welcome Back
            </span>
          </div>
          <h1 className="text-white text-[48px] lg:text-[64px] font-bold leading-[1.1] mb-6">
            Log in to your <span className="text-[#d2fa55]">savings</span> circle.
          </h1>
          <p className="text-white/80 text-[18px] leading-[1.6] max-w-[480px]">
            Access your dashboard, manage your contributions, and stay connected with your PardnaFi community.
          </p>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <div className="w-full max-w-[480px]">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex justify-center mb-12">
            <img src={imgLogo} alt="PardnaFi" className="h-10 w-auto object-contain" />
          </Link>

          <div className="bg-white rounded-[24px] p-8 sm:p-10 shadow-2xl relative">
            <div className="absolute -top-6 right-6 lg:-top-8 lg:-right-8 drop-shadow-xl hidden sm:block">
              <img src={imgLogoIcon} alt="Logo Mark" className="w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] object-contain" />
            </div>

            <div className="mb-8">
              <h2 className="text-[28px] font-bold text-[#011821] mb-2">Log In</h2>
              <p className="text-[#545454] text-[15px]">Don't have an account? <Link to="/register" className="text-[#119c8f] font-semibold hover:underline">Sign up</Link></p>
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

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[14px] font-medium text-[#011821]">Password</label>
                  <Link to="/forgot-password" className="text-[13px] font-medium text-[#119c8f] hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register("password")}
                    type="password"
                    placeholder="Enter your password"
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

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full mt-6 flex items-center justify-center gap-3 bg-[#119c8f] hover:bg-[#0e857a] text-white px-6 py-4 rounded-full border-[4px] border-[#011821] font-semibold text-[16px] transition-all group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Logging in..." : "Log In"}
                {!isSubmitting && (
                  <span className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <ArrowRight className="w-4 h-4 text-[#011821]" strokeWidth={2.5} />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}