import type { FormEvent } from "react";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";
import type { GameForm as GameFormType, GameValidationResult } from "../../types/game.types";

interface GameFormProps {
  form: GameFormType;
  errors: GameValidationResult["errors"];
  submitLabel: string;
  onChange: (field: keyof GameFormType, value: string | number | boolean) => void;
  onSubmit: () => void;
}

export function GameForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: GameFormProps) {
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
          label="Nama Game"
          placeholder="Contoh: Honkai: Star Rail"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <FormInput
          label="Slug URL"
          placeholder="contoh: honkai-star-rail"
          value={form.slug}
          error={errors.slug}
          onChange={(event) => onChange("slug", event.target.value)}
        />

        <FormInput
          label="Publisher"
          placeholder="Contoh: HoYoverse"
          value={form.publisher}
          error={errors.publisher}
          onChange={(event) => onChange("publisher", event.target.value)}
        />

        <FormInput
          label="Sort Order"
          type="number"
          value={form.sortOrder}
          error={errors.sortOrder}
          onChange={(event) => onChange("sortOrder", Number(event.target.value))}
        />

        <FormInput
          label="Image URL"
          placeholder="URL gambar card game"
          value={form.imageUrl}
          error={errors.imageUrl}
          onChange={(event) => onChange("imageUrl", event.target.value)}
        />

        <FormInput
          label="Banner URL"
          placeholder="URL banner game"
          value={form.bannerUrl}
          error={errors.bannerUrl}
          onChange={(event) => onChange("bannerUrl", event.target.value)}
        />

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
          <input
            id="isActive"
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => onChange("isActive", event.target.checked)}
            className="h-5 w-5"
          />

          <label htmlFor="isActive" className="text-sm font-bold text-white">
            Game aktif dan tampil di customer website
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
          placeholder="Deskripsi game..."
          rows={5}
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
        />

        {errors.description && (
          <p className="mt-2 text-sm font-bold text-pink-400">
            {errors.description}
          </p>
        )}
      </div>

      {(form.imageUrl || form.bannerUrl) && (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {form.imageUrl && (
            <div>
              <p className="mb-2 text-sm font-black text-slate-300">
                Preview Image
              </p>
              <img
                src={form.imageUrl}
                alt="Game preview"
                className="h-48 w-full rounded-3xl border border-white/10 object-cover"
              />
            </div>
          )}

          {form.bannerUrl && (
            <div>
              <p className="mb-2 text-sm font-black text-slate-300">
                Preview Banner
              </p>
              <img
                src={form.bannerUrl}
                alt="Banner preview"
                className="h-48 w-full rounded-3xl border border-white/10 object-cover"
              />
            </div>
          )}
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}