import React from "react";
import { Link } from "react-router";
import { LineChart } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const reportCards = [
  { title: "Contribution Completion", value: "94%", note: "Across all active groups", to: "/dashboard/savings-groups" },
  { title: "Average Payout Delay", value: "0.8 days", note: "Last 30 days", to: "/dashboard/transactions" },
  { title: "Governance Participation", value: "82%", note: "Voting turnout", to: "/dashboard/governance" },
];

export function DashboardReports() {
  return (
    <DashboardShell
      title="Reports"
      subtitle="Track performance metrics and operational efficiency."
    >
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reportCards.map((card) => (
          <Link key={card.title} to={card.to} className="block bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)] hover:border-[#119c8f4d] transition-colors">
            <p className="text-[13px] text-[#64748b]">{card.title}</p>
            <p className="mt-2 text-[30px] font-bold text-[#011821]">{card.value}</p>
            <p className="mt-1 text-[13px] text-[#64748b]">{card.note}</p>
          </Link>
        ))}
      </section>

      <section className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
        <div className="flex items-center gap-2 mb-5">
          <LineChart className="w-5 h-5 text-[#119c8f]" />
          <h2 className="text-[18px] font-bold text-[#011821]">Performance Trend</h2>
        </div>
        <div className="h-[280px] rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-4">
          <svg viewBox="0 0 900 260" className="w-full h-full" preserveAspectRatio="none">
            <polyline fill="none" stroke="#119c8f" strokeWidth="4" points="0,200 120,180 250,160 380,130 520,120 680,90 820,80 900,70" />
            <polyline fill="none" stroke="#d2fa55" strokeWidth="4" points="0,220 120,205 250,190 380,170 520,158 680,142 820,126 900,112" />
          </svg>
        </div>
      </section>
    </DashboardShell>
  );
}
