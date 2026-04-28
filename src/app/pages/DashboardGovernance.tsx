import React, { useState } from "react";
import { Link } from "react-router";
import { Landmark } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const proposals = [
  { title: "Adjust payout order for Cycle 07", voters: 18, status: "Open" },
  { title: "Approve 2 new members in Women Founders Hub", voters: 14, status: "Open" },
  { title: "Update contribution threshold", voters: 26, status: "Closed" },
];

export function DashboardGovernance() {
  const [selectedProposal, setSelectedProposal] = useState<(typeof proposals)[number] | null>(null);

  return (
    <DashboardShell
      title="Governance"
      subtitle="Manage proposals, voting rounds, and decision history."
    >
      <section className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
        <div className="flex items-center gap-2 mb-5">
          <Landmark className="w-5 h-5 text-[#119c8f]" />
          <h2 className="text-[18px] font-bold text-[#011821]">Active Proposals</h2>
        </div>
        <div className="space-y-3">
          {proposals.map((proposal) => (
            <button
              key={proposal.title}
              type="button"
              onClick={() => setSelectedProposal(proposal)}
              className="w-full text-left rounded-xl border border-[#e2e8f0] p-4 flex items-center justify-between hover:border-[#119c8f4d] transition-colors cursor-pointer"
            >
              <div>
                <p className="text-[15px] font-semibold text-[#011821]">{proposal.title}</p>
                <p className="text-[13px] text-[#64748b]">{proposal.voters} voters participated</p>
              </div>
              <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">
                {proposal.status}
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedProposal ? (
        <div className="fixed inset-0 z-40 bg-[#011821]/40 grid place-items-center p-4">
          <div className="w-full max-w-[520px] rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_16px_34px_rgba(1,24,33,0.22)]">
            <h3 className="text-[20px] font-bold text-[#011821]">Proposal Details</h3>
            <p className="mt-2 text-[15px] font-semibold text-[#011821]">{selectedProposal.title}</p>
            <p className="text-[13px] text-[#64748b] mt-1">Participation: {selectedProposal.voters} voters</p>
            <p className="text-[13px] text-[#64748b] mt-1">Status: {selectedProposal.status}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedProposal(null)} className="px-4 py-2 rounded-xl bg-[#011821] text-[13px] text-white cursor-pointer hover:bg-[#0d1112]">
                Close
              </button>
              <Link to="/dashboard/reports" onClick={() => setSelectedProposal(null)} className="px-4 py-2 rounded-xl bg-[#119c8f] text-white text-[13px] font-semibold cursor-pointer">
                View Governance Report
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </DashboardShell>
  );
}
