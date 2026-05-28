import { RotateCcw, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { FormInput } from "../../components/ui/FormInput";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { SettingService } from "../../services/SettingService";
import type { PointSetting } from "../../types/setting.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function PointSettingPage() {
  const [setting, setSetting] = useState<PointSetting>(() =>
    SettingService.getPointSetting()
  );

  function handleSave() {
    setSetting(SettingService.updatePointSetting(setting));
    alert("Point setting berhasil disimpan.");
  }

  function handleReset() {
    setSetting(SettingService.resetPointSetting());
  }

  const sampleOrderAmount = 100000;
  const estimatedPoints =
    Math.floor(sampleOrderAmount / Number(setting.amountStep || 1)) *
    Number(setting.pointsPerStep);

  return (
    <div>
      <SectionHeader
        eyebrow="Settings"
        title="Point Settings"
        description="Atur point yang didapat user ketika order berhasil completed."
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
          <FormInput
            label="Amount Step"
            type="number"
            value={setting.amountStep}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                amountStep: Number(event.target.value),
              }))
            }
          />

          <FormInput
            label="Points Per Step"
            type="number"
            value={setting.pointsPerStep}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                pointsPerStep: Number(event.target.value),
              }))
            }
          />

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
            <input
              id="pointIsActive"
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
              htmlFor="pointIsActive"
              className="text-sm font-bold text-white"
            >
              Point reward aktif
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
              Estimated Points
            </p>
            <p className="mt-2 text-2xl font-black text-cyan-300">
              {estimatedPoints} pts
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Button onClick={handleSave}>
            <span className="inline-flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Point Setting
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}