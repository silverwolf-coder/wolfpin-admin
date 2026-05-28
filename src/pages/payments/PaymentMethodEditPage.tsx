import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PaymentMethodForm } from "../../components/payments/PaymentMethodForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { PaymentMethodService } from "../../services/PaymentMethodService";
import type {
  PaymentMethodForm as PaymentMethodFormType,
  PaymentMethodValidationResult,
} from "../../types/payment.types";

export function PaymentMethodEditPage() {
  const navigate = useNavigate();
  const { paymentMethodId } = useParams();

  const paymentMethod = paymentMethodId
    ? PaymentMethodService.getPaymentMethodById(paymentMethodId)
    : undefined;

  const [form, setForm] = useState<PaymentMethodFormType>(() => ({
    name: paymentMethod?.name ?? "",
    category: paymentMethod?.category ?? "QRIS",

    gateway: paymentMethod?.gateway ?? "TRIPAY",
    providerChannelCode: paymentMethod?.providerChannelCode ?? "",

    feeType: paymentMethod?.feeType ?? "fixed",
    feeValue: paymentMethod?.feeValue ?? 1000,

    iconUrl: paymentMethod?.iconUrl ?? "",

    isActive: paymentMethod?.isActive ?? true,
    isRecommended: paymentMethod?.isRecommended ?? false,
    sortOrder: paymentMethod?.sortOrder ?? 1,
  }));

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
    if (!paymentMethodId) {
      return;
    }

    const validation = PaymentMethodService.validatePaymentMethodForm(
      form,
      paymentMethodId
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    PaymentMethodService.updatePaymentMethod(paymentMethodId, form);
    navigate("/admin/payment-methods");
  }

  if (!paymentMethod) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Payment Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Payment method tidak ditemukan
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Payment method mungkin sudah dihapus dari localStorage.
        </p>

        <Link to="/admin/payment-methods" className="mt-6 inline-block">
          <Button>Kembali ke Payment Methods</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Edit Payment"
        title={`Edit ${paymentMethod.name}`}
        description="Update gateway, channel code, fee, icon, dan status aktif payment method."
      />

      <PaymentMethodForm
        form={form}
        errors={errors}
        submitLabel="Save Changes"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}