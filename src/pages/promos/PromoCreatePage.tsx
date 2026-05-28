import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PromoForm } from "../../components/promos/PromoForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { PromoService } from "../../services/PromoService";
import type {
  PromoForm as PromoFormType,
  PromoValidationResult,
} from "../../types/promo.types";

const initialForm: PromoFormType = {
  title: "",
  code: "",
  description: "",

  promoType: "global",
  discountType: "percentage",
  discountValue: 10,

  maxDiscountAmount: 15000,
  minTransactionAmount: 50000,

  usageLimit: 100,

  startsAt: "2026-01-01",
  endsAt: "2026-12-31",

  isActive: true,
};

export function PromoCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<PromoFormType>(initialForm);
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
    const validation = PromoService.validatePromoForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    PromoService.createPromo(form);
    navigate("/admin/promos");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Promo"
        title="Tambah Promo Baru"
        description="Tambahkan kode promo, tipe diskon, periode promo, dan usage limit."
      />

      <PromoForm
        form={form}
        errors={errors}
        submitLabel="Create Promo"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}