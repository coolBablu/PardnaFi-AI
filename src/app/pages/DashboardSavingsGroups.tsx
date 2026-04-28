import React, { useState } from "react";
import { Link } from "react-router";
import { Plus, Users } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const groups = [
  { name: "Lagos Traders Circle", members: 24, contribution: "EUR500", pool: "EUR120,000", status: "Active" },
  { name: "Women Founders Hub", members: 18, contribution: "EUR450", pool: "EUR85,500", status: "Review" },
  { name: "SME Growth Syndicate", members: 30, contribution: "EUR700", pool: "EUR210,000", status: "Active" },
];

export function DashboardSavingsGroups() {
  const [isNewGroupPopupOpen, setIsNewGroupPopupOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<(typeof groups)[number] | null>(null);

  return (
    <DashboardShell
      title="Savings Groups"
      subtitle="Create, monitor, and manage all contribution circles."
    >
      <section className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#119c8f]" />
            <h2 className="text-[18px] font-bold text-[#011821]">Group Directory</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsNewGroupPopupOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#119c8f] text-white px-3 py-2 text-[13px] font-semibold cursor-pointer hover:bg-[#0e857a]"
          >
            <Plus className="w-4 h-4" />
            New Group
          </button>
        </div>
        <div className="space-y-3">
          {groups.map((group) => (
            <button
              key={group.name}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className="w-full text-left rounded-xl border border-[#e2e8f0] p-4 grid grid-cols-1 md:grid-cols-5 gap-2 hover:border-[#119c8f4d] transition-colors cursor-pointer"
            >
              <p className="font-semibold text-[#011821]">{group.name}</p>
              <p className="text-[#64748b] text-[13px]">{group.members} members</p>
              <p className="text-[#64748b] text-[13px]">Contribution: {group.contribution}</p>
              <p className="text-[#64748b] text-[13px]">Pool: {group.pool}</p>
              <span className="justify-self-start text-[12px] font-semibold px-3 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">
                {group.status}
              </span>
            </button>
          ))}
        </div>
      </section>

      {isNewGroupPopupOpen ? (
        <div className="fixed inset-0 z-40 bg-[#011821]/40 grid place-items-center p-4">
          <div className="w-full max-w-[520px] rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_16px_34px_rgba(1,24,33,0.22)]">
            <h3 className="text-[20px] font-bold text-[#011821]">Create New Group</h3>
            <p className="text-[13px] text-[#64748b] mt-1">Set up a savings circle and proceed to governance configuration.</p>
            <div className="mt-4 grid grid-cols-1 gap-3">
              <input type="text" placeholder="Group name" className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 text-[14px] outline-none focus:border-[#119c8f]" />
              <input type="text" placeholder="Contribution amount" className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 text-[14px] outline-none focus:border-[#119c8f]" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setIsNewGroupPopupOpen(false)} className="px-4 py-2 rounded-xl bg-[#011821] text-[13px] text-white cursor-pointer hover:bg-[#0d1112]">
                Cancel
              </button>
              <Link to="/dashboard/governance" onClick={() => setIsNewGroupPopupOpen(false)} className="px-4 py-2 rounded-xl bg-[#119c8f] text-white text-[13px] font-semibold cursor-pointer">
                Continue to Governance
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {selectedGroup ? (
        <div className="fixed inset-0 z-40 bg-[#011821]/40 grid place-items-center p-4">
          <div className="w-full max-w-[520px] rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_16px_34px_rgba(1,24,33,0.22)]">
            <h3 className="text-[20px] font-bold text-[#011821]">{selectedGroup.name}</h3>
            <p className="text-[13px] text-[#64748b] mt-1">Members: {selectedGroup.members} • Pool: {selectedGroup.pool}</p>
            <p className="mt-4 text-[14px] text-[#475569]">
              Contribution cycle is currently marked as <span className="font-semibold text-[#0d877f]">{selectedGroup.status}</span>.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedGroup(null)} className="px-4 py-2 rounded-xl bg-[#011821] text-[13px] text-white cursor-pointer hover:bg-[#0d1112]">
                Close
              </button>
              <Link to="/dashboard/transactions" onClick={() => setSelectedGroup(null)} className="px-4 py-2 rounded-xl bg-[#119c8f] text-white text-[13px] font-semibold cursor-pointer">
                View Transactions
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </DashboardShell>
  );
}
