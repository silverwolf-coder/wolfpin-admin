import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BannerForm } from "../../components/banners/BannerForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { BannerService } from "../../services/BannerService";
import type {
  BannerForm as BannerFormType,
  BannerValidationResult,
} from "../../types/banner.types";

const initialForm: BannerFormType = {
  title: "",
  subtitle: "",
  description: "",

  imageUrl: "",
  linkUrl: "",

  placement: "home_hero",

  isActive: true,
  sortOrder: 1,

  startsAt: "2026-01-01",
  endsAt: "2026-12-31",
};

export function BannerCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<BannerFormType>(initialForm);
  const [errors, setErrors] = useState<BannerValidationResult["errors"]>({});

  function handleChange(
    field: keyof BannerFormType,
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
    const validation = BannerService.validateBannerForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    BannerService.createBanner(form);
    navigate("/admin/banners");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Banner"
        title="Tambah Banner Baru"
        description="Tambahkan banner baru untuk homepage, promo, checkout, atau dashboard."
      />

      <BannerForm
        form={form}
        errors={errors}
        submitLabel="Create Banner"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}