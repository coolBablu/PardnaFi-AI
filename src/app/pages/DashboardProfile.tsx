import React from "react";
import { Link } from "react-router";
import { Mail, Phone, ShieldCheck, UserCircle2 } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

export function DashboardProfile() {
  return (
    <DashboardShell
      title="My Profile"
      subtitle="View account identity, contact information, and security posture."
    >
      <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4">
        <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-6 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#f0fdfa] grid place-items-center">
              <UserCircle2 className="w-7 h-7 text-[#119c8f]" />
            </div>
            <div>
              <p className="text-[18px] font-bold text-[#011821]">Ayo Kareem</p>
              <p className="text-[13px] text-[#64748b]">Workspace Admin</p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 text-[14px] text-[#011821] inline-flex items-center gap-2 w-full">
              <Mail className="w-4 h-4 text-[#119c8f]" /> admin@pardnafi.com
            </p>
            <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 text-[14px] text-[#011821] inline-flex items-center gap-2 w-full">
              <Phone className="w-4 h-4 text-[#119c8f]" /> +234 900 123 4567
            </p>
            <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 text-[14px] text-[#011821] inline-flex items-center gap-2 w-full">
              <ShieldCheck className="w-4 h-4 text-[#119c8f]" /> 2FA enabled, role-based access active
            </p>
          </div>
        </article>

        <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-6 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
          <h2 className="text-[18px] font-bold text-[#011821]">Quick Actions</h2>
          <div className="mt-4 space-y-3">
            <Link to="/dashboard/settings" className="block rounded-xl border border-[#e2e8f0] p-3 text-[14px] text-[#011821] hover:border-[#119c8f4d]">
              Open account settings
            </Link>
            <Link to="/dashboard/notifications" className="block rounded-xl border border-[#e2e8f0] p-3 text-[14px] text-[#011821] hover:border-[#119c8f4d]">
              View all notifications
            </Link>
            <Link to="/dashboard/reports" className="block rounded-xl border border-[#e2e8f0] p-3 text-[14px] text-[#011821] hover:border-[#119c8f4d]">
              Check performance reports
            </Link>
          </div>
        </article>
      </section>
    </DashboardShell>
  );
}
