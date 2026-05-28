import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PaymentMethodForm } from "../../components/payments/PaymentMethodForm";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { PaymentMethodService } from "../../services/PaymentMethodService";
import type {
  PaymentMethodForm as PaymentMethodFormType,
  PaymentMethodValidationResult,
} from "../../types/payment.types";

const initialForm: PaymentMethodFormType = {
  name: "",
  category: "QRIS",

  gateway: "TRIPAY",
  providerChannelCode: "",

  feeType: "fixed",
  feeValue: 1000,

  iconUrl: "",

  isActive: true,
  isRecommended: false,
  sortOrder: 1,
};

export function PaymentMethodCreatePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState<PaymentMethodFormType>(initialForm);
  const [errors, setErrors] = useState<
    PaymentMethodValidationResult["errors"]
  >({});

  function handleChange(
    field: keyof PaymentMethodFormType,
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
    const validation = PaymentMethodService.validatePaymentMethodForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    PaymentMethodService.createPaymentMethod(form);
    navigate("/admin/payment-methods");
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Create Payment"
        title="Tambah Payment Method"
        description="Tambahkan metode pembayaran baru untuk checkout customer. Gateway bisa Tripay atau Duitku."
      />

      <PaymentMethodForm
        form={form}
        errors={errors}
        submitLabel="Create Payment Method"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}