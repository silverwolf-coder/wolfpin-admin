import { PaymentMethodRepository } from "../repositories/PaymentMethodRepository";
import type {
  PaymentMethod,
  PaymentMethodForm,
  PaymentMethodValidationResult,
} from "../types/payment.types";

function getNow(): string {
  return new Date().toISOString();
}

export class PaymentMethodService {
  static getPaymentMethods(): PaymentMethod[] {
    return PaymentMethodRepository.getPaymentMethods().sort(
      (firstMethod, secondMethod) => firstMethod.sortOrder - secondMethod.sortOrder
    );
  }

  static getActivePaymentMethods(): PaymentMethod[] {
    return this.getPaymentMethods().filter((paymentMethod) => paymentMethod.isActive);
  }

  static getPaymentMethodById(
    paymentMethodId: string
  ): PaymentMethod | undefined {
    return PaymentMethodRepository.getPaymentMethodById(paymentMethodId);
  }

  static createPaymentMethod(form: PaymentMethodForm): PaymentMethod {
    const now = getNow();

    const newPaymentMethod: PaymentMethod = {
      id: `payment-${Date.now()}`,
      name: form.name,
      category: form.category,

      gateway: form.gateway,
      providerChannelCode: form.providerChannelCode,

      feeType: form.feeType,
      feeValue: Number(form.feeValue),

      iconUrl: form.iconUrl,

      isActive: form.isActive,
      isRecommended: form.isRecommended,
      sortOrder: Number(form.sortOrder),

      createdAt: now,
      updatedAt: now,
    };

    return PaymentMethodRepository.createPaymentMethod(newPaymentMethod);
  }

  static updatePaymentMethod(
    paymentMethodId: string,
    form: PaymentMethodForm
  ): PaymentMethod {
    const currentPaymentMethod =
      PaymentMethodRepository.getPaymentMethodById(paymentMethodId);

    if (!currentPaymentMethod) {
      throw new Error("Payment method tidak ditemukan.");
    }

    const updatedPaymentMethod: PaymentMethod = {
      ...currentPaymentMethod,
      name: form.name,
      category: form.category,

      gateway: form.gateway,
      providerChannelCode: form.providerChannelCode,

      feeType: form.feeType,
      feeValue: Number(form.feeValue),

      iconUrl: form.iconUrl,

      isActive: form.isActive,
      isRecommended: form.isRecommended,
      sortOrder: Number(form.sortOrder),

      updatedAt: getNow(),
    };

    return PaymentMethodRepository.updatePaymentMethod(
      paymentMethodId,
      updatedPaymentMethod
    );
  }

  static deletePaymentMethod(paymentMethodId: string): void {
    PaymentMethodRepository.deletePaymentMethod(paymentMethodId);
  }

  static resetPaymentMethods(): PaymentMethod[] {
    return PaymentMethodRepository.resetPaymentMethods();
  }

  static validatePaymentMethodForm(
    form: PaymentMethodForm,
    ignoredPaymentMethodId?: string
  ): PaymentMethodValidationResult {
    const errors: PaymentMethodValidationResult["errors"] = {};

    if (!form.name.trim()) {
      errors.name = "Nama payment method wajib diisi.";
    }

    if (!form.providerChannelCode.trim()) {
      errors.providerChannelCode = "Provider channel code wajib diisi.";
    }

    if (
      form.providerChannelCode &&
      PaymentMethodRepository.isChannelCodeExists(
        form.providerChannelCode,
        ignoredPaymentMethodId
      )
    ) {
      errors.providerChannelCode =
        "Provider channel code sudah digunakan payment method lain.";
    }

    if (Number(form.feeValue) < 0) {
      errors.feeValue = "Fee tidak boleh negatif.";
    }

    if (!form.iconUrl.trim()) {
      errors.iconUrl = "Icon URL wajib diisi.";
    }

    if (Number(form.sortOrder) < 0) {
      errors.sortOrder = "Sort order tidak boleh negatif.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}