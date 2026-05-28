import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BannerForm } from "../../components/banners/BannerForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { BannerService } from "../../services/BannerService";
import type {
  BannerForm as BannerFormType,
  BannerValidationResult,
} from "../../types/banner.types";

export function BannerEditPage() {
  const navigate = useNavigate();
  const { bannerId } = useParams();

  const banner = bannerId ? BannerService.getBannerById(bannerId) : undefined;

  const [form, setForm] = useState<BannerFormType>(() => ({
    title: banner?.title ?? "",
    subtitle: banner?.subtitle ?? "",
    description: banner?.description ?? "",

    imageUrl: banner?.imageUrl ?? "",
    linkUrl: banner?.linkUrl ?? "",

    placement: banner?.placement ?? "home_hero",

    isActive: banner?.isActive ?? true,
    sortOrder: banner?.sortOrder ?? 1,

    startsAt: banner?.startsAt ?? "2026-01-01",
    endsAt: banner?.endsAt ?? "2026-12-31",
  }));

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
    if (!bannerId) {
      return;
    }

    const validation = BannerService.validateBannerForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    BannerService.updateBanner(bannerId, form);
    navigate("/admin/banners");
  }

  if (!banner) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Banner Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Banner tidak ditemukan
        </h1>

        <Link to="/admin/banners" className="mt-6 inline-block">
          <Button>Kembali ke Banners</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Banner"
        title={`Edit ${banner.title}`}
        description="Update banner image, placement, link, periode, dan status aktif."
      />

      <BannerForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}