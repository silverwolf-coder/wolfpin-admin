import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { ReferralService } from "../../services/ReferralService";
import { UserService } from "../../services/UserService";
import type { Referral } from "../../types/referral.types";

export function ReferralListPage() {
  const [referrals, setReferrals] = useState<Referral[]>(() =>
    ReferralService.getReferrals()
  );

  function handleReset() {
    const isConfirmed = confirm("Reset referral ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setReferrals(ReferralService.resetReferrals());
  }

  function getUserName(userId: string): string {
    return UserService.getUserById(userId)?.name ?? "Unknown User";
  }

  function getUserEmail(userId: string): string {
    return UserService.getUserById(userId)?.email ?? "-";
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Referrals"
        title="Referral Management"
        description="Lihat relasi referral antara referrer dan user yang mendaftar menggunakan referral code."
        action={
          <Button variant="secondary" onClick={handleReset}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset Referrals
            </span>
          </Button>
        }
      />

      {referrals.length === 0 ? (
        <EmptyState
          title="Belum ada referral"
          description="Data referral user akan muncul di sini."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[1.2fr_1.2fr_1fr_1fr] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Referrer</div>
            <div>Referred User</div>
            <div>Referral Code</div>
            <div>Created</div>
          </div>

          <div className="divide-y divide-white/10">
            {referrals.map((referral) => (
              <div
                key={referral.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1.2fr_1.2fr_1fr_1fr] xl:items-center"
              >
                <div>
                  <p className="font-black text-white">
                    {getUserName(referral.referrerUserId)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {getUserEmail(referral.referrerUserId)}
                  </p>
                </div>

                <div>
                  <p className="font-black text-white">
                    {getUserName(referral.referredUserId)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {getUserEmail(referral.referredUserId)}
                  </p>
                </div>

                <div className="font-black text-cyan-300">
                  {referral.referralCode}
                </div>

                <div className="text-slate-400">
                  {new Date(referral.createdAt).toLocaleDateString("id-ID")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}