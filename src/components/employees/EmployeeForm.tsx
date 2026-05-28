import type { FormEvent } from "react";
import type {
  EmployeeForm as EmployeeFormType,
  EmployeeRole,
  EmployeeValidationResult,
} from "../../types/employee.types";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface EmployeeFormProps {
  form: EmployeeFormType;
  errors: EmployeeValidationResult["errors"];
  submitLabel: string;
  onChange: (
    field: keyof EmployeeFormType,
    value: string | number | boolean
  ) => void;
  onSubmit: () => void;
}

const roleOptions: EmployeeRole[] = [
  "owner",
  "admin",
  "finance",
  "support",
  "content",
  "staff",
];

export function EmployeeForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: EmployeeFormProps) {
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
          label="Nama Employee"
          placeholder="Contoh: Admin WolfPin"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <FormInput
          label="Email"
          type="email"
          placeholder="admin@wolfpin.dev"
          value={form.email}
          error={errors.email}
          onChange={(event) => onChange("email", event.target.value)}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Role
          </label>

          <select
            value={form.role}
            onChange={(event) => onChange("role", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label="Avatar URL"
          placeholder="URL avatar employee"
          value={form.avatarUrl}
          error={errors.avatarUrl}
          onChange={(event) => onChange("avatarUrl", event.target.value)}
        />

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="employeeIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label
            htmlFor="employeeIsActive"
            className="text-sm font-bold text-white"
          >
            Employee aktif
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
            alt="Employee avatar preview"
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