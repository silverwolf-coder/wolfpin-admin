import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { ReferralService } from "../../services/ReferralService";
import { UserService } from "../../services/UserService";
import type {
  ReferralCommission,
  ReferralCommissionStatus,
} from "../../types/referral.types";
import { formatCurrency } from "../../utils/formatCurrency";

const statusOptions: ReferralCommissionStatus[] = [
  "pending",
  "approved",
  "paid",
  "cancelled",
];

function getStatusClass(status: ReferralCommissionStatus): string {
  if (status === "paid") {
    return "bg-cyan-300/10 text-cyan-300";
  }

  if (status === "approved") {
    return "bg-violet-300/10 text-violet-300";
  }

  if (status === "pending") {
    return "bg-yellow-300/10 text-yellow-300";
  }

  return "bg-pink-400/10 text-pink-300";
}

export function ReferralCommissionPage() {
  const [commissions, setCommissions] = useState<ReferralCommission[]>(() =>
    ReferralService.getCommissions()
  );

  function refreshCommissions() {
    setCommissions(ReferralService.getCommissions());
  }

  function handleReset() {
    const isConfirmed = confirm("Reset referral commission ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setCommissions(ReferralService.resetCommissions());
  }

  function handleUpdateStatus(
    commissionId: string,
    status: ReferralCommissionStatus
  ) {
    ReferralService.updateCommissionStatus(commissionId, status);
    refreshCommissions();
  }

  function getUserName(userId: string): string {
    return UserService.getUserById(userId)?.name ?? "Unknown User";
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Commissions"
        title="Referral Commission Management"
        description="Kelola komisi referral dari pembelian user referral. Status ini nanti akan diproses backend setelah order completed."
        action={
          <Button variant="secondary" onClick={handleReset}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset Commissions
            </span>
          </Button>
        }
      />

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Total Commission
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            {formatCurrency(ReferralService.getTotalCommissionAmount())}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Paid Commission
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(ReferralService.getPaidCommissionAmount())}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Total Records
          </p>
          <p className="mt-2 text-2xl font-black text-pink-300">
            {commissions.length}
          </p>
        </div>
      </div>

      {commissions.length === 0 ? (
        <EmptyState
          title="Belum ada commission"
          description="Komisi referral akan muncul saat referred user berhasil melakukan pembelian."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Order</div>
            <div>Referrer</div>
            <div>Referred</div>
            <div>Commission</div>
            <div>Status</div>
            <div>Update</div>
          </div>

          <div className="divide-y divide-white/10">
            {commissions.map((commission) => (
              <div
                key={commission.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] xl:items-center"
              >
                <div>
                  <p className="font-black text-cyan-300">
                    {commission.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {commission.orderId}
                  </p>
                </div>

                <div className="font-bold text-white">
                  {getUserName(commission.referrerUserId)}
                </div>

                <div className="font-bold text-white">
                  {getUserName(commission.referredUserId)}
                </div>

                <div>
                  <p className="font-black text-white">
                    {formatCurrency(commission.commissionAmount)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {commission.commissionType}: {commission.commissionValue}
                  </p>
                </div>

                <div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${getStatusClass(
                      commission.status
                    )}`}
                  >
                    {commission.status}
                  </span>
                </div>

                <select
                  value={commission.status}
                  onChange={(event) =>
                    handleUpdateStatus(
                      commission.id,
                      event.target.value as ReferralCommissionStatus
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs font-bold text-white outline-none focus:border-cyan-300"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}