import React, { useState } from "react";
import { Link } from "react-router";
import { ChevronRight, MoreHorizontal, Wallet } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const portfolio = [
  { label: "Total Balance", value: "EUR128,420", delta: "+12.6%", tone: "positive", to: "/dashboard/reports" },
  { label: "Monthly Inflow", value: "EUR24,870", delta: "+5.1%", tone: "positive", to: "/dashboard/transactions" },
  { label: "Active Groups", value: "18", delta: "+3.3%", tone: "positive", to: "/dashboard/savings-groups" },
  { label: "Pending Payouts", value: "6", delta: "Due Today", tone: "neutral", to: "/dashboard/governance" },
];

const groupList = [
  { name: "Lagos Traders Circle", members: 24, pool: "EUR120,000", status: "On Track", to: "/dashboard/savings-groups" },
  { name: "Women Founders Hub", members: 18, pool: "EUR85,500", status: "Review Vote", to: "/dashboard/governance" },
  { name: "SME Growth Syndicate", members: 30, pool: "EUR210,000", status: "Payout Ready", to: "/dashboard/transactions" },
];

const activities = [
  { text: "Ayo confirmed contribution for Lagos Traders Circle", to: "/dashboard/transactions" },
  { text: "Governance vote opened for Women Founders Hub", to: "/dashboard/governance" },
  { text: "Cycle 06 payout released to SME Growth Syndicate", to: "/dashboard/reports" },
  { text: "New member approved for North Hub Circle", to: "/dashboard/savings-groups" },
];

export function Dashboard() {
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);

  return (
    <DashboardShell
      title="Dashboard"
      subtitle="Monitor contributions, payouts, and group activity."
    >
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {portfolio.map((card) => (
          <Link key={card.label} to={card.to} className="block bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)] hover:border-[#119c8f4d] transition-colors">
            <p className="text-[13px] text-[#64748b]">{card.label}</p>
            <p className="mt-2 text-[28px] font-bold text-[#011821]">{card.value}</p>
            <p className={`mt-1 text-[13px] font-medium ${card.tone === "positive" ? "text-[#119c8f]" : "text-[#0d877f]"}`}>
              {card.delta}
            </p>
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-4">
        <div className="space-y-4">
          <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-[18px] font-bold text-[#011821]">Contribution Trend</h2>
                <p className="text-[13px] text-[#64748b] mt-1">Weekly performance of pooled contributions</p>
              </div>
              <Link to="/dashboard/reports" className="text-[13px] font-medium text-[#119c8f] inline-flex items-center gap-1 cursor-pointer">
                View report <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="h-[240px] rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-4">
              <svg viewBox="0 0 600 220" className="w-full h-full" preserveAspectRatio="none">
                <polyline fill="none" stroke="#119c8f" strokeWidth="3" points="0,180 80,165 150,170 220,130 300,110 380,120 460,95 540,70 600,82" />
                <polyline fill="none" stroke="#d2fa55" strokeWidth="3" points="0,190 80,178 150,160 220,154 300,140 380,130 460,120 540,108 600,96" />
              </svg>
            </div>
          </article>

          <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
            <div className="flex items-center justify-between mb-4 relative">
              <h2 className="text-[18px] font-bold text-[#011821]">Top Savings Groups</h2>
              <button
                type="button"
                onClick={() => setIsQuickMenuOpen((prev) => !prev)}
                className="p-1 rounded-md text-[#64748b] hover:bg-[#f8fafc] cursor-pointer"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {isQuickMenuOpen ? (
                <div className="absolute right-0 top-8 w-[200px] rounded-xl border border-[#e2e8f0] bg-white shadow-[0_12px_26px_rgba(1,24,33,0.14)] p-2 z-20">
                  <Link to="/dashboard/savings-groups" className="block px-3 py-2 rounded-lg text-[13px] text-[#011821] hover:bg-[#f8fafc]">
                    View all groups
                  </Link>
                  <Link to="/dashboard/governance" className="block px-3 py-2 rounded-lg text-[13px] text-[#011821] hover:bg-[#f8fafc]">
                    Open governance votes
                  </Link>
                  <Link to="/dashboard/transactions" className="block px-3 py-2 rounded-lg text-[13px] text-[#011821] hover:bg-[#f8fafc]">
                    Check payouts
                  </Link>
                </div>
              ) : null}
            </div>
            <div className="space-y-3">
              {groupList.map((group) => (
                <Link key={group.name} to={group.to} className="rounded-xl border border-[#e2e8f0] p-4 flex items-center justify-between gap-3 hover:border-[#119c8f4d] transition-colors">
                  <div>
                    <p className="text-[15px] font-semibold text-[#011821]">{group.name}</p>
                    <p className="text-[13px] text-[#64748b]">{group.members} members • {group.pool}</p>
                  </div>
                  <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">{group.status}</span>
                </Link>
              ))}
            </div>
          </article>
        </div>

        <div className="space-y-4">
          <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="w-5 h-5 text-[#119c8f]" />
              <h2 className="text-[18px] font-bold text-[#011821]">Wallet Snapshot</h2>
            </div>
            <div className="rounded-xl bg-[#011821] p-4 text-white">
              <p className="text-[12px] text-white/70">Available Balance</p>
              <p className="mt-1 text-[28px] font-bold">EUR42,300</p>
              <p className="text-[13px] text-[#cafcfa] mt-1">+ EUR3,200 from last week</p>
            </div>
            <div className="mt-4 space-y-2 text-[14px]">
              <p className="flex justify-between"><span className="text-[#64748b]">Fiat</span><span className="font-medium text-[#011821]">EUR31,800</span></p>
              <p className="flex justify-between"><span className="text-[#64748b]">Crypto</span><span className="font-medium text-[#011821]">EUR10,500</span></p>
              <Link to="/dashboard/settings" className="inline-block mt-2 text-[13px] font-semibold text-[#119c8f] hover:text-[#0e857a]">
                Manage wallet settings
              </Link>
            </div>
          </article>

          <article className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
            <h2 className="text-[18px] font-bold text-[#011821] mb-4">Recent Activities</h2>
            <div className="space-y-3">
              {activities.map((activity) => (
                <Link
                  key={activity.text}
                  to={activity.to}
                  className="block text-[14px] text-[#475569] rounded-xl bg-[#f8fafc] border border-[#e2e8f0] p-3 hover:border-[#119c8f4d] transition-colors"
                >
                  {activity.text}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>
    </DashboardShell>
  );
}
