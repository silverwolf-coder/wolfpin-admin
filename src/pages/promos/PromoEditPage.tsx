import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PromoForm } from "../../components/promos/PromoForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { PromoService } from "../../services/PromoService";
import type {
  PromoForm as PromoFormType,
  PromoValidationResult,
} from "../../types/promo.types";

export function PromoEditPage() {
  const navigate = useNavigate();
  const { promoId } = useParams();

  const promo = promoId ? PromoService.getPromoById(promoId) : undefined;

  const [form, setForm] = useState<PromoFormType>(() => ({
    title: promo?.title ?? "",
    code: promo?.code ?? "",
    description: promo?.description ?? "",

    promoType: promo?.promoType ?? "global",
    discountType: promo?.discountType ?? "percentage",
    discountValue: promo?.discountValue ?? 10,

    maxDiscountAmount: promo?.maxDiscountAmount ?? 15000,
    minTransactionAmount: promo?.minTransactionAmount ?? 50000,

    usageLimit: promo?.usageLimit ?? 100,

    startsAt: promo?.startsAt ?? "2026-01-01",
    endsAt: promo?.endsAt ?? "2026-12-31",

    isActive: promo?.isActive ?? true,
  }));

  const [errors, setErrors] = useState<PromoValidationResult["errors"]>({});

  function handleChange(
    field: keyof PromoFormType,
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
    if (!promoId) {
      return;
    }

    const validation = PromoService.validatePromoForm(form, promoId);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    PromoService.updatePromo(promoId, form);
    navigate("/admin/promos");
  }

  if (!promo) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Promo Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Promo tidak ditemukan
        </h1>

        <Link to="/admin/promos" className="mt-6 inline-block">
          <Button>Kembali ke Promos</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Promo"
        title={`Edit ${promo.title}`}
        description="Update promo, diskon, periode, usage limit, dan status aktif."
      />

      <PromoForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}