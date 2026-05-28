import type { FormEvent } from "react";
import type {
  DiscountType,
  PromoForm as PromoFormType,
  PromoType,
  PromoValidationResult,
} from "../../types/promo.types";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface PromoFormProps {
  form: PromoFormType;
  errors: PromoValidationResult["errors"];
  submitLabel: string;
  onChange: (field: keyof PromoFormType, value: string | number | boolean) => void;
  onSubmit: () => void;
}

const promoTypeOptions: PromoType[] = [
  "global",
  "game",
  "voucher_product",
  "voucher_package",
  "user_specific",
];

const discountTypeOptions: DiscountType[] = ["percentage", "fixed_amount"];

export function PromoForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: PromoFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  const sampleTransactionAmount = 100000;

  const estimatedDiscount =
    form.discountType === "percentage"
      ? Math.min(
          Math.round((sampleTransactionAmount * Number(form.discountValue)) / 100),
          Number(form.maxDiscountAmount || sampleTransactionAmount)
        )
      : Number(form.discountValue);

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <FormInput
          label="Judul Promo"
          placeholder="Contoh: Wolf Discount 10%"
          value={form.title}
          error={errors.title}
          onChange={(event) => onChange("title", event.target.value)}
        />

        <FormInput
          label="Kode Promo"
          placeholder="Contoh: WOLF10"
          value={form.code}
          error={errors.code}
          onChange={(event) => onChange("code", event.target.value.toUpperCase())}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Promo Type
          </label>

          <select
            value={form.promoType}
            onChange={(event) => onChange("promoType", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {promoTypeOptions.map((promoType) => (
              <option key={promoType} value={promoType}>
                {promoType}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Discount Type
          </label>

          <select
            value={form.discountType}
            onChange={(event) => onChange("discountType", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {discountTypeOptions.map((discountType) => (
              <option key={discountType} value={discountType}>
                {discountType}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label={
            form.discountType === "percentage"
              ? "Discount Value (%)"
              : "Discount Value (IDR)"
          }
          type="number"
          value={form.discountValue}
          error={errors.discountValue}
          onChange={(event) => onChange("discountValue", Number(event.target.value))}
        />

        <FormInput
          label="Max Discount Amount"
          type="number"
          value={form.maxDiscountAmount}
          error={errors.maxDiscountAmount}
          onChange={(event) =>
            onChange("maxDiscountAmount", Number(event.target.value))
          }
        />

        <FormInput
          label="Min Transaction Amount"
          type="number"
          value={form.minTransactionAmount}
          error={errors.minTransactionAmount}
          onChange={(event) =>
            onChange("minTransactionAmount", Number(event.target.value))
          }
        />

        <FormInput
          label="Usage Limit"
          type="number"
          value={form.usageLimit}
          error={errors.usageLimit}
          onChange={(event) => onChange("usageLimit", Number(event.target.value))}
        />

        <FormInput
          label="Starts At"
          type="date"
          value={form.startsAt}
          error={errors.startsAt}
          onChange={(event) => onChange("startsAt", event.target.value)}
        />

        <FormInput
          label="Ends At"
          type="date"
          value={form.endsAt}
          error={errors.endsAt}
          onChange={(event) => onChange("endsAt", event.target.value)}
        />

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="promoIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label htmlFor="promoIsActive" className="text-sm font-bold text-white">
            Promo aktif
          </label>
        </div>
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-bold text-white">
          Deskripsi
        </label>

        <textarea
          value={form.description}
          onChange={(event) => onChange("description", event.target.value)}
          placeholder="Deskripsi promo..."
          rows={5}
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
        />

        {errors.description && (
          <p className="mt-2 text-sm font-bold text-pink-400">
            {errors.description}
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Sample Transaction
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            {formatCurrency(sampleTransactionAmount)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Estimated Discount
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(estimatedDiscount)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Final After Discount
          </p>
          <p className="mt-2 text-2xl font-black text-pink-300">
            {formatCurrency(sampleTransactionAmount - estimatedDiscount)}
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}