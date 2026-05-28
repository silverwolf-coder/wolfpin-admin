import type { FormEvent } from "react";
import type { PaymentGateway } from "../../types/provider.types";
import type {
  PaymentCategory,
  PaymentFeeType,
  PaymentMethodForm as PaymentMethodFormType,
  PaymentMethodValidationResult,
} from "../../types/payment.types";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface PaymentMethodFormProps {
  form: PaymentMethodFormType;
  errors: PaymentMethodValidationResult["errors"];
  submitLabel: string;
  onChange: (
    field: keyof PaymentMethodFormType,
    value: string | number | boolean
  ) => void;
  onSubmit: () => void;
}

const categoryOptions: PaymentCategory[] = [
  "QRIS",
  "E-Wallet",
  "Bank",
  "Retail",
  "Credit Card",
];

const gatewayOptions: PaymentGateway[] = ["TRIPAY", "DUITKU"];

const feeTypeOptions: PaymentFeeType[] = ["fixed", "percentage"];

export function PaymentMethodForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: PaymentMethodFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  const sampleTransactionAmount = 100000;

  const estimatedFee =
    form.feeType === "percentage"
      ? Math.round((sampleTransactionAmount * Number(form.feeValue)) / 100)
      : Number(form.feeValue);

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <FormInput
          label="Nama Payment Method"
          placeholder="Contoh: QRIS"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Payment Category
          </label>

          <select
            value={form.category}
            onChange={(event) => onChange("category", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Payment Gateway
          </label>

          <select
            value={form.gateway}
            onChange={(event) => onChange("gateway", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {gatewayOptions.map((gateway) => (
              <option key={gateway} value={gateway}>
                {gateway}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label="Provider Channel Code"
          placeholder="Contoh Tripay: QRIS / BRIVA / BCA"
          value={form.providerChannelCode}
          error={errors.providerChannelCode}
          onChange={(event) =>
            onChange("providerChannelCode", event.target.value.toUpperCase())
          }
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Fee Type
          </label>

          <select
            value={form.feeType}
            onChange={(event) => onChange("feeType", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {feeTypeOptions.map((feeType) => (
              <option key={feeType} value={feeType}>
                {feeType}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label={
            form.feeType === "percentage"
              ? "Fee Value (%)"
              : "Fee Value (Fixed IDR)"
          }
          type="number"
          value={form.feeValue}
          error={errors.feeValue}
          onChange={(event) => onChange("feeValue", Number(event.target.value))}
        />

        <FormInput
          label="Icon URL"
          placeholder="URL icon payment"
          value={form.iconUrl}
          error={errors.iconUrl}
          onChange={(event) => onChange("iconUrl", event.target.value)}
        />

        <FormInput
          label="Sort Order"
          type="number"
          value={form.sortOrder}
          error={errors.sortOrder}
          onChange={(event) => onChange("sortOrder", Number(event.target.value))}
        />

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="paymentIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label
            htmlFor="paymentIsActive"
            className="text-sm font-bold text-white"
          >
            Payment method aktif di checkout
          </label>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="paymentIsRecommended"
            type="checkbox"
            checked={form.isRecommended}
            onChange={(event) =>
              onChange("isRecommended", event.target.checked)
            }
            className="h-5 w-5"
          />

          <label
            htmlFor="paymentIsRecommended"
            className="text-sm font-bold text-white"
          >
            Tandai sebagai recommended
          </label>
        </div>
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
            Estimated Fee
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(estimatedFee)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
            Gateway
          </p>
          <p className="mt-2 text-2xl font-black text-pink-300">
            {form.gateway}
          </p>
        </div>
      </div>

      {form.iconUrl && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-black text-slate-300">
            Preview Icon
          </p>
          <img
            src={form.iconUrl}
            alt="Payment icon preview"
            className="h-40 w-full rounded-3xl border border-white/10 object-cover"
          />
        </div>
      )}

      <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300">
          Payment Gateway Ready
        </p>
        <p className="mt-2 text-sm leading-6 text-cyan-100">
          Channel code ini nanti dikirim ke backend. Backend yang akan memanggil
          API Tripay atau Duitku. API key, merchant code, private key, dan
          callback signature tidak boleh disimpan di React admin.
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}