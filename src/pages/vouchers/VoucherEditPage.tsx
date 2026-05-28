import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { VoucherForm } from "../../components/vouchers/VoucherForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { VoucherService } from "../../services/VoucherService";
import type {
  VoucherForm as VoucherFormType,
  VoucherValidationResult,
} from "../../types/voucher.types";

export function VoucherEditPage() {
  const navigate = useNavigate();
  const { voucherId } = useParams();

  const voucher = voucherId
    ? VoucherService.getVoucherById(voucherId)
    : undefined;

  const [form, setForm] = useState<VoucherFormType>(() => ({
    gameId: voucher?.gameId ?? "",
    name: voucher?.name ?? "",
    slug: voucher?.slug ?? "",
    description: voucher?.description ?? "",
    imageUrl: voucher?.imageUrl ?? "",
    category: voucher?.category ?? "topup",

    primarySupplier: voucher?.primarySupplier ?? "DIGIFLAZZ",
    backupSupplier: voucher?.backupSupplier ?? "TOKOVOUCHER",

    primaryProviderCode: voucher?.primaryProviderCode ?? "",
    backupProviderCode: voucher?.backupProviderCode ?? "",

    isActive: voucher?.isActive ?? true,
    sortOrder: voucher?.sortOrder ?? 1,
  }));

  const [errors, setErrors] = useState<VoucherValidationResult["errors"]>({});

  function handleChange(
    field: keyof VoucherFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    if (!voucherId) {
      return;
    }

    const validation = VoucherService.validateVoucherForm(form, voucherId);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    VoucherService.updateVoucher(voucherId, form);
    navigate("/admin/vouchers");
  }

  if (!voucher) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Voucher Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Voucher tidak ditemukan
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Voucher mungkin sudah dihapus dari localStorage.
        </p>

        <Link to="/admin/vouchers" className="mt-6 inline-block">
          <Button>Kembali ke Vouchers</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Voucher"
        title={`Edit ${voucher.name}`}
        description="Update voucher product, supplier, provider code, gambar, dan status aktif."
      />

      <VoucherForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}