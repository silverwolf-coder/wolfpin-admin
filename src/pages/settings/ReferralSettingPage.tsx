import { RotateCcw, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { FormInput } from "../../components/ui/FormInput";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { SettingService } from "../../services/SettingService";
import type { ReferralSetting } from "../../types/setting.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function ReferralSettingPage() {
  const [setting, setSetting] = useState<ReferralSetting>(() =>
    SettingService.getReferralSetting()
  );

  function handleSave() {
    setSetting(SettingService.updateReferralSetting(setting));
    alert("Referral setting berhasil disimpan.");
  }

  function handleReset() {
    setSetting(SettingService.resetReferralSetting());
  }

  const sampleOrderAmount = 300000;

  const estimatedCommission =
    setting.commissionType === "percentage"
      ? Math.round((sampleOrderAmount * Number(setting.commissionValue)) / 100)
      : Number(setting.commissionValue);

  return (
    <div>
      <SectionHeader
        eyebrow="Settings"
        title="Referral Settings"
        description="Atur komisi referral dan reward point untuk user yang mengajak dan user yang diajak."
        action={
          <Button variant="secondary" onClick={handleReset}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset
            </span>
          </Button>
        }
      />

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-white">
              Commission Type
            </label>

            <select
              value={setting.commissionType}
              onChange={(event) =>
                setSetting((previous) => ({
                  ...previous,
                  commissionType: event.target.value as
                    | "percentage"
                    | "fixed_amount"
                    | "points",
                }))
              }
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              <option value="percentage">percentage</option>
              <option value="fixed_amount">fixed_amount</option>
              <option value="points">points</option>
            </select>
          </div>

          <FormInput
            label="Commission Value"
            type="number"
            value={setting.commissionValue}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                commissionValue: Number(event.target.value),
              }))
            }
          />

          <FormInput
            label="Reward Points For Referrer"
            type="number"
            value={setting.rewardPointsForReferrer}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                rewardPointsForReferrer: Number(event.target.value),
              }))
            }
          />

          <FormInput
            label="Reward Points For Referred User"
            type="number"
            value={setting.rewardPointsForReferred}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                rewardPointsForReferred: Number(event.target.value),
              }))
            }
          />

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
            <input
              id="referralSettingIsActive"
              type="checkbox"
              checked={setting.isActive}
              onChange={(event) =>
                setSetting((previous) => ({
                  ...previous,
                  isActive: event.target.checked,
                }))
              }
              className="h-5 w-5"
            />

            <label
              htmlFor="referralSettingIsActive"
              className="text-sm font-bold text-white"
            >
              Referral reward aktif
            </label>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Sample Order
            </p>
            <p className="mt-2 text-2xl font-black text-white">
              {formatCurrency(sampleOrderAmount)}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Estimated Commission
            </p>
            <p className="mt-2 text-2xl font-black text-cyan-300">
              {setting.commissionType === "points"
                ? `${setting.commissionValue} pts`
                : formatCurrency(estimatedCommission)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Button onClick={handleSave}>
            <span className="inline-flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Referral Setting
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}