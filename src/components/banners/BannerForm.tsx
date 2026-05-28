import type { FormEvent } from "react";
import type {
  BannerForm as BannerFormType,
  BannerPlacement,
  BannerValidationResult,
} from "../../types/banner.types";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface BannerFormProps {
  form: BannerFormType;
  errors: BannerValidationResult["errors"];
  submitLabel: string;
  onChange: (field: keyof BannerFormType, value: string | number | boolean) => void;
  onSubmit: () => void;
}

const placementOptions: BannerPlacement[] = [
  "home_hero",
  "home_promo",
  "game_detail",
  "checkout",
  "dashboard",
];

export function BannerForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: BannerFormProps) {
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
          label="Judul Banner"
          placeholder="Contoh: Silver Wolf Event"
          value={form.title}
          error={errors.title}
          onChange={(event) => onChange("title", event.target.value)}
        />

        <FormInput
          label="Subtitle"
          placeholder="Contoh: Limited time promo"
          value={form.subtitle}
          error={errors.subtitle}
          onChange={(event) => onChange("subtitle", event.target.value)}
        />

        <FormInput
          label="Image URL"
          placeholder="URL gambar banner"
          value={form.imageUrl}
          error={errors.imageUrl}
          onChange={(event) => onChange("imageUrl", event.target.value)}
        />

        <FormInput
          label="Link URL"
          placeholder="Contoh: /promos/wolf10"
          value={form.linkUrl}
          error={errors.linkUrl}
          onChange={(event) => onChange("linkUrl", event.target.value)}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Placement
          </label>

          <select
            value={form.placement}
            onChange={(event) => onChange("placement", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {placementOptions.map((placement) => (
              <option key={placement} value={placement}>
                {placement}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label="Sort Order"
          type="number"
          value={form.sortOrder}
          error={errors.sortOrder}
          onChange={(event) => onChange("sortOrder", Number(event.target.value))}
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
            id="bannerIsActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label htmlFor="bannerIsActive" className="text-sm font-bold text-white">
            Banner aktif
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
          placeholder="Deskripsi banner..."
          rows={5}
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
        />
      </div>

      {form.imageUrl && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-black text-slate-300">
            Preview Banner
          </p>

          <img
            src={form.imageUrl}
            alt="Banner preview"
            className="h-72 w-full rounded-3xl border border-white/10 object-cover"
          />
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}