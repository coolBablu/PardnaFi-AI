import React, { useState } from "react";
import { Link } from "react-router";
import { CreditCard } from "lucide-react";
import { DashboardShell } from "../components/DashboardShell";

const rows = [
  { id: "TXN-8901", group: "Lagos Traders Circle", type: "Contribution", amount: "EUR500", status: "Completed" },
  { id: "TXN-8902", group: "Women Founders Hub", type: "Payout", amount: "EUR4,000", status: "Processing" },
  { id: "TXN-8903", group: "SME Growth Syndicate", type: "Contribution", amount: "EUR700", status: "Completed" },
];

export function DashboardTransactions() {
  const [selectedTxn, setSelectedTxn] = useState<(typeof rows)[number] | null>(null);

  return (
    <DashboardShell
      title="Transactions"
      subtitle="Review inflows, payouts, and transaction statuses."
    >
      <section className="bg-white rounded-[24px] border border-[#e2e8f0] p-5 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
        <div className="flex items-center gap-2 mb-5">
          <CreditCard className="w-5 h-5 text-[#119c8f]" />
          <h2 className="text-[18px] font-bold text-[#011821]">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="text-[13px] text-[#64748b] border-b border-[#e2e8f0]">
                <th className="py-3">Transaction ID</th>
                <th className="py-3">Group</th>
                <th className="py-3">Type</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-[#e2e8f0]">
                  <td className="py-3 text-[14px] font-medium text-[#011821]">{row.id}</td>
                  <td className="py-3 text-[14px] text-[#475569]">{row.group}</td>
                  <td className="py-3 text-[14px] text-[#475569]">{row.type}</td>
                  <td className="py-3 text-[14px] text-[#011821]">{row.amount}</td>
                  <td className="py-3">
                    <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => setSelectedTxn(row)}
                      className="text-[13px] font-semibold text-[#119c8f] hover:text-[#0e857a] cursor-pointer"
                    >
                      View details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selectedTxn ? (
        <div className="fixed inset-0 z-40 bg-[#011821]/40 grid place-items-center p-4">
          <div className="w-full max-w-[520px] rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_16px_34px_rgba(1,24,33,0.22)]">
            <h3 className="text-[20px] font-bold text-[#011821]">Transaction {selectedTxn.id}</h3>
            <div className="mt-4 space-y-2 text-[14px]">
              <p className="text-[#475569]">Group: <span className="font-semibold text-[#011821]">{selectedTxn.group}</span></p>
              <p className="text-[#475569]">Type: <span className="font-semibold text-[#011821]">{selectedTxn.type}</span></p>
              <p className="text-[#475569]">Amount: <span className="font-semibold text-[#011821]">{selectedTxn.amount}</span></p>
              <p className="text-[#475569]">Status: <span className="font-semibold text-[#0d877f]">{selectedTxn.status}</span></p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedTxn(null)} className="px-4 py-2 rounded-xl bg-[#011821] text-[13px] text-white cursor-pointer hover:bg-[#0d1112]">
                Close
              </button>
              <Link to="/dashboard/reports" onClick={() => setSelectedTxn(null)} className="px-4 py-2 rounded-xl bg-[#119c8f] text-white text-[13px] font-semibold cursor-pointer">
                View Related Report
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </DashboardShell>
  );
}
