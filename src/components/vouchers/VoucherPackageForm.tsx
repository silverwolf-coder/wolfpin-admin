import type { FormEvent } from "react";
import type {
  VoucherPackageForm as VoucherPackageFormType,
  VoucherPackageValidationResult,
} from "../../types/voucher.types";
import { calculateFinalPrice, calculateVatAmount } from "../../utils/calculateVat";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface VoucherPackageFormProps {
  form: VoucherPackageFormType;
  errors: VoucherPackageValidationResult["errors"];
  submitLabel: string;
  onChange: (
    field: keyof VoucherPackageFormType,
    value: string | number | boolean
  ) => void;
  onSubmit: () => void;
}

export function VoucherPackageForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: VoucherPackageFormProps) {
  const vatAmount = calculateVatAmount(form.sellingPrice, form.vatRate);
  const finalPrice = calculateFinalPrice(form.sellingPrice, form.vatRate);
  const estimatedProfit = Number(form.sellingPrice) - Number(form.basePrice);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <FormInput
          label="Nama Package"
          placeholder="Contoh: 300 Stellar Jade"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <FormInput
          label="Amount"
          placeholder="Contoh: 300"
          value={form.amount}
          error={errors.amount}
          onChange={(event) => onChange("amount", event.target.value)}
        />

        <FormInput
          label="Primary Provider Package Code"
          placeholder="Contoh: DG_HSR_300"
          value={form.primaryProviderPackageCode}
          error={errors.primaryProviderPackageCode}
          onChange={(event) =>
            onChange("primaryProviderPackageCode", event.target.value.toUpperCase())
          }
        />

        <FormInput
          label="Backup Provider Package Code"
          placeholder="Contoh: TV_HSR_300"
          value={form.backupProviderPackageCode}
          error={errors.backupProviderPackageCode}
          onChange={(event) =>
            onChange("backupProviderPackageCode", event.target.value.toUpperCase())
          }
        />

        <FormInput
          label="Harga Modal"
          type="number"
          value={form.basePrice}
          error={errors.basePrice}
          onChange={(event) => onChange("basePrice", Number(event.target.value))}
        />

        <FormInput
          label="Harga Jual"
          type="number"
          value={form.sellingPrice}
          error={errors.sellingPrice}
          onChange={(event) =>
            onChange("sellingPrice", Number(event.target.value))
          }
        />

        <FormInput
          label="VAT / PPN (%)"
          type="number"
          value={form.vatRate}
          error={errors.vatRate}
          onChange={(event) => onChange("vatRate", Number(event.target.value))}
        />

        <FormInput
          label="Reward Points"
          type="number"
          value={form.rewardPoints}
          error={errors.rewardPoints}
          onChange={(event) =>
            onChange("rewardPoints", Number(event.target.value))
          }
        />

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="packageIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label
            htmlFor="packageIsActive"
            className="text-sm font-bold text-white"
          >
            Package aktif dan tampil di customer website
          </label>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="packageIsPopular"
            type="checkbox"
            checked={form.isPopular}
            onChange={(event) => onChange("isPopular", event.target.checked)}
            className="h-5 w-5"
          />

          <label
            htmlFor="packageIsPopular"
            className="text-sm font-bold text-white"
          >
            Tandai sebagai package populer
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            VAT Amount
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(vatAmount)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Final Price
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            {formatCurrency(finalPrice)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Estimated Profit
          </p>
          <p
            className={`mt-2 text-2xl font-black ${
              estimatedProfit >= 0 ? "text-cyan-300" : "text-pink-300"
            }`}
          >
            {formatCurrency(estimatedProfit)}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300">
          Supplier API Mapping
        </p>
        <p className="mt-2 text-sm leading-6 text-cyan-100">
          Primary provider package code akan dipakai backend untuk Digiflazz.
          Backup provider package code akan dipakai backend untuk TokoVoucher
          jika supplier utama gagal atau stok bermasalah.
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}