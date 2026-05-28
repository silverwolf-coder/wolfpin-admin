import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { VoucherForm } from "../../components/vouchers/VoucherForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { VoucherService } from "../../services/VoucherService";
import type {
  VoucherForm as VoucherFormType,
  VoucherValidationResult,
} from "../../types/voucher.types";

const initialForm: VoucherFormType = {
  gameId: "",
  name: "",
  slug: "",
  description: "",
  imageUrl: "",
  category: "topup",

  primarySupplier: "DIGIFLAZZ",
  backupSupplier: "TOKOVOUCHER",

  primaryProviderCode: "",
  backupProviderCode: "",

  isActive: true,
  sortOrder: 1,
};

export function VoucherCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<VoucherFormType>(initialForm);
  const [errors, setErrors] = useState<VoucherValidationResult["errors"]>({});

  function handleChange(
    field: keyof VoucherFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => {
      const nextForm = {
        ...previousForm,
        [field]: value,
      };

      if (field === "name") {
        nextForm.slug = VoucherService.generateSlug(String(value));
      }

      return nextForm;
    });

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    const validation = VoucherService.validateVoucherForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    VoucherService.createVoucher(form);
    navigate("/admin/vouchers");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Voucher"
        title="Tambah Voucher Product"
        description="Tambahkan voucher product dan mapping provider code untuk Digiflazz/TokoVoucher."
      />

      <VoucherForm
        form={form}
        errors={errors}
        submitLabel="Create Voucher"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}