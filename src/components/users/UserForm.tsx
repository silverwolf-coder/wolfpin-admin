import type { FormEvent } from "react";
import type {
  UserForm as UserFormType,
  UserValidationResult,
} from "../../types/user.types";
import { formatCurrency } from "../../utils/formatCurrency";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface UserFormProps {
  form: UserFormType;
  errors: UserValidationResult["errors"];
  submitLabel: string;
  onChange: (field: keyof UserFormType, value: string | number | boolean) => void;
  onSubmit: () => void;
}

export function UserForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: UserFormProps) {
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
          label="Nama User"
          placeholder="Contoh: Silver Wolf"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <FormInput
          label="Email"
          type="email"
          placeholder="user@wolfpin.dev"
          value={form.email}
          error={errors.email}
          onChange={(event) => onChange("email", event.target.value)}
        />

        <FormInput
          label="Phone"
          placeholder="081234567890"
          value={form.phone}
          error={errors.phone}
          onChange={(event) => onChange("phone", event.target.value)}
        />

        <FormInput
          label="Avatar URL"
          placeholder="URL avatar user"
          value={form.avatarUrl}
          error={errors.avatarUrl}
          onChange={(event) => onChange("avatarUrl", event.target.value)}
        />

        <FormInput
          label="Points Balance"
          type="number"
          value={form.pointsBalance}
          error={errors.pointsBalance}
          onChange={(event) =>
            onChange("pointsBalance", Number(event.target.value))
          }
        />

        <FormInput
          label="Referral Balance"
          type="number"
          value={form.referralBalance}
          error={errors.referralBalance}
          onChange={(event) =>
            onChange("referralBalance", Number(event.target.value))
          }
        />

        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
            Referral Balance Preview
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            {formatCurrency(Number(form.referralBalance))}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="userIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label htmlFor="userIsActive" className="text-sm font-bold text-white">
            User aktif
          </label>
        </div>
      </div>

      {form.avatarUrl && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-black text-slate-300">
            Preview Avatar
          </p>

          <img
            src={form.avatarUrl}
            alt="User avatar preview"
            className="h-32 w-32 rounded-3xl border border-white/10 object-cover"
          />
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}