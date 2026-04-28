import React, { useState } from "react";
import { Link } from "react-router";
import { Settings } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

export function DashboardSettings() {
  const [isSavedPopupOpen, setIsSavedPopupOpen] = useState(false);

  return (
    <DashboardShell
      title="Settings"
      subtitle="Configure workspace preferences and policy controls."
    >
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
          <div className="flex items-center gap-2 mb-5">
            <Settings className="w-5 h-5 text-[#119c8f]" />
            <h2 className="text-[18px] font-bold text-[#011821]">Workspace Preferences</h2>
          </div>
          <div className="space-y-4">
            <label className="block text-[14px] text-[#011821] font-medium">
              Display Name
              <input
                type="text"
                defaultValue="PardnaFi Admin"
                className="mt-1 w-full rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 outline-none focus:border-[#119c8f]"
              />
            </label>
            <label className="block text-[14px] text-[#011821] font-medium">
              Notification Email
              <input
                type="email"
                defaultValue="admin@pardnafi.com"
                className="mt-1 w-full rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 outline-none focus:border-[#119c8f]"
              />
            </label>
          </div>
        </article>

        <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
          <h2 className="text-[18px] font-bold text-[#011821] mb-5">Security</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between rounded-xl border border-[#e2e8f0] p-3">
              <span className="text-[14px] text-[#011821]">Two-factor authentication</span>
              <input type="checkbox" className="h-4 w-4 accent-[#119c8f]" defaultChecked />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-[#e2e8f0] p-3">
              <span className="text-[14px] text-[#011821]">Daily report digest</span>
              <input type="checkbox" className="h-4 w-4 accent-[#119c8f]" defaultChecked />
            </label>
            <button
              type="button"
              onClick={() => setIsSavedPopupOpen(true)}
              className="w-full rounded-xl bg-[#119c8f] text-white py-2.5 text-[14px] font-semibold cursor-pointer hover:bg-[#0e857a]"
            >
              Save Settings
            </button>
            <Link to="/dashboard/profile" className="block text-center text-[13px] font-semibold text-[#119c8f] hover:text-[#0e857a]">
              Go to my profile
            </Link>
          </div>
        </article>
      </section>

      {isSavedPopupOpen ? (
        <div className="fixed inset-0 z-40 bg-[#011821]/40 grid place-items-center p-4">
          <div className="w-full max-w-[420px] rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_16px_34px_rgba(1,24,33,0.22)]">
            <h3 className="text-[20px] font-bold text-[#011821]">Settings saved</h3>
            <p className="mt-2 text-[13px] text-[#64748b]">Your workspace configuration is updated and now active.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setIsSavedPopupOpen(false)} className="px-4 py-2 rounded-xl bg-[#011821] text-[13px] text-white cursor-pointer hover:bg-[#0d1112]">
                Close
              </button>
              <Link to="/dashboard/notifications" onClick={() => setIsSavedPopupOpen(false)} className="px-4 py-2 rounded-xl bg-[#119c8f] text-white text-[13px] font-semibold cursor-pointer">
                View Alerts
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </DashboardShell>
  );
}
