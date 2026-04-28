import React from "react";
import { Link } from "react-router";
import { BellRing } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const items = [
  {
    title: "Payout milestone reached",
    description: "SME Growth Syndicate hit 84% cycle completion.",
    to: "/dashboard/reports",
  },
  {
    title: "Vote closing soon",
    description: "Women Founders Hub governance vote ends in 3h.",
    to: "/dashboard/governance",
  },
  {
    title: "Contribution reminder",
    description: "4 members are pending contribution for this week.",
    to: "/dashboard/savings-groups",
  },
  {
    title: "New payout approved",
    description: "Transactions queue updated with one new payout.",
    to: "/dashboard/transactions",
  },
];

export function DashboardNotifications() {
  return (
    <DashboardShell
      title="Notifications"
      subtitle="Track alerts, updates, and actions that need attention."
    >
      <section className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
        <div className="flex items-center justify-between mb-5">
          <div className="inline-flex items-center gap-2">
            <BellRing className="w-5 h-5 text-[#119c8f]" />
            <h2 className="text-[18px] font-bold text-[#011821]">All Alerts</h2>
          </div>
          <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">
            Live Score: 92
          </span>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <Link key={item.title} to={item.to} className="block rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 hover:border-[#119c8f4d]">
              <p className="text-[15px] font-semibold text-[#011821]">{item.title}</p>
              <p className="text-[13px] text-[#64748b] mt-1">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}
