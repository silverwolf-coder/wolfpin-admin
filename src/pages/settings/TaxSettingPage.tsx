import { RotateCcw, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { FormInput } from "../../components/ui/FormInput";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { SettingService } from "../../services/SettingService";
import type { TaxSetting } from "../../types/setting.types";

export function TaxSettingPage() {
  const [setting, setSetting] = useState<TaxSetting>(() =>
    SettingService.getTaxSetting()
  );

  function handleSave() {
    setSetting(SettingService.updateTaxSetting(setting));
    alert("Tax setting berhasil disimpan.");
  }

  function handleReset() {
    setSetting(SettingService.resetTaxSetting());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Settings"
        title="Tax / VAT Settings"
        description="Atur VAT global. Nilai ini nanti bisa dipakai sebagai default VAT saat admin membuat voucher package."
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
            label="Tax Name"
            value={setting.name}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                name: event.target.value,
              }))
            }
          />

          <FormInput
            label="VAT Rate (%)"
            type="number"
            value={setting.rate}
            onChange={(event) =>
              setSetting((previous) => ({
                ...previous,
                rate: Number(event.target.value),
              }))
            }
          />

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
            <input
              id="taxIsActive"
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

            <label htmlFor="taxIsActive" className="text-sm font-bold text-white">
              Tax setting aktif
            </label>
          </div>
        </div>

        <div className="mt-6">
          <Button onClick={handleSave}>
            <span className="inline-flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Tax Setting
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}