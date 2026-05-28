import type { FormEvent } from "react";
import { GameService } from "../../services/GameService";
import type { TopupSupplier } from "../../types/provider.types";
import type {
  VoucherCategory,
  VoucherForm as VoucherFormType,
  VoucherValidationResult,
} from "../../types/voucher.types";
import { Button } from "../ui/Button";
import { FormInput } from "../ui/FormInput";

interface VoucherFormProps {
  form: VoucherFormType;
  errors: VoucherValidationResult["errors"];
  submitLabel: string;
  onChange: (
    field: keyof VoucherFormType,
    value: string | number | boolean
  ) => void;
  onSubmit: () => void;
}

const categoryOptions: VoucherCategory[] = ["topup", "voucher", "pass"];
const supplierOptions: TopupSupplier[] = ["DIGIFLAZZ", "TOKOVOUCHER"];

export function VoucherForm({
  form,
  errors,
  submitLabel,
  onChange,
  onSubmit,
}: VoucherFormProps) {
  const games = GameService.getGames();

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
        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Game
          </label>

          <select
            value={form.gameId}
            onChange={(event) => onChange("gameId", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            <option value="">Pilih game</option>
            {games.map((game) => (
              <option key={game.id} value={game.id}>
                {game.name}
              </option>
            ))}
          </select>

          {errors.gameId && (
            <p className="mt-2 text-sm font-bold text-pink-400">
              {errors.gameId}
            </p>
          )}
        </div>

        <FormInput
          label="Nama Voucher"
          placeholder="Contoh: Stellar Jade"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />

        <FormInput
          label="Slug URL"
          placeholder="contoh: stellar-jade"
          value={form.slug}
          error={errors.slug}
          onChange={(event) => onChange("slug", event.target.value)}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Kategori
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

        <FormInput
          label="Image URL Voucher"
          placeholder="URL gambar voucher"
          value={form.imageUrl}
          error={errors.imageUrl}
          onChange={(event) => onChange("imageUrl", event.target.value)}
        />

        <FormInput
          label="Sort Order"
          type="number"
          value={form.sortOrder}
          error={errors.sortOrder}
          onChange={(event) => onChange("sortOrder", Number(event.target.value))}
        />

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Supplier Utama
          </label>

          <select
            value={form.primarySupplier}
            onChange={(event) =>
              onChange("primarySupplier", event.target.value)
            }
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {supplierOptions.map((supplier) => (
              <option key={supplier} value={supplier}>
                {supplier}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            Supplier Cadangan
          </label>

          <select
            value={form.backupSupplier}
            onChange={(event) => onChange("backupSupplier", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
          >
            {supplierOptions.map((supplier) => (
              <option key={supplier} value={supplier}>
                {supplier}
              </option>
            ))}
          </select>

          {errors.backupSupplier && (
            <p className="mt-2 text-sm font-bold text-pink-400">
              {errors.backupSupplier}
            </p>
          )}
        </div>

        <FormInput
          label="Primary Provider Code"
          placeholder="Contoh: HSR_STELLAR_JADE"
          value={form.primaryProviderCode}
          error={errors.primaryProviderCode}
          onChange={(event) =>
            onChange("primaryProviderCode", event.target.value.toUpperCase())
          }
        />

        <FormInput
          label="Backup Provider Code"
          placeholder="Contoh: TV_HSR_STELLAR_JADE"
          value={form.backupProviderCode}
          error={errors.backupProviderCode}
          onChange={(event) =>
            onChange("backupProviderCode", event.target.value.toUpperCase())
          }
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
            Voucher aktif dan tampil di customer website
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
          placeholder="Deskripsi voucher..."
          rows={5}
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
        />

        {errors.description && (
          <p className="mt-2 text-sm font-bold text-pink-400">
            {errors.description}
          </p>
        )}
      </div>

      {form.imageUrl && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-black text-slate-300">
            Preview Image
          </p>
          <img
            src={form.imageUrl}
            alt="Voucher preview"
            className="h-56 w-full rounded-3xl border border-white/10 object-cover"
          />
        </div>
      )}

      <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300">
          3rd Party Ready
        </p>
        <p className="mt-2 text-sm leading-6 text-cyan-100">
          Field supplier dan provider code ini nantinya akan dikirim ke backend.
          Backend yang akan memanggil API Digiflazz / TokoVoucher. Frontend
          admin tidak menyimpan API key.
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}