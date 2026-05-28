import { dummyPaymentMethods } from "../data/payments.data";
import type { PaymentMethod } from "../types/payment.types";

const PAYMENT_METHOD_STORAGE_KEY = "wolfpin_admin_payment_methods";

export class PaymentMethodRepository {
  static getPaymentMethods(): PaymentMethod[] {
    const storedPaymentMethods = localStorage.getItem(
      PAYMENT_METHOD_STORAGE_KEY
    );

    if (!storedPaymentMethods) {
      this.seedPaymentMethods();
      return dummyPaymentMethods;
    }

    try {
      return JSON.parse(storedPaymentMethods) as PaymentMethod[];
    } catch {
      this.seedPaymentMethods();
      return dummyPaymentMethods;
    }
  }

  static savePaymentMethods(paymentMethods: PaymentMethod[]): void {
    localStorage.setItem(
      PAYMENT_METHOD_STORAGE_KEY,
      JSON.stringify(paymentMethods)
    );
  }

  static seedPaymentMethods(): void {
    localStorage.setItem(
      PAYMENT_METHOD_STORAGE_KEY,
      JSON.stringify(dummyPaymentMethods)
    );
  }

  static resetPaymentMethods(): PaymentMethod[] {
    this.seedPaymentMethods();
    return dummyPaymentMethods;
  }

  static getPaymentMethodById(
    paymentMethodId: string
  ): PaymentMethod | undefined {
    return this.getPaymentMethods().find(
      (paymentMethod) => paymentMethod.id === paymentMethodId
    );
  }

  static createPaymentMethod(paymentMethod: PaymentMethod): PaymentMethod {
    const paymentMethods = this.getPaymentMethods();

    this.savePaymentMethods([paymentMethod, ...paymentMethods]);

    return paymentMethod;
  }

  static updatePaymentMethod(
    paymentMethodId: string,
    updatedPaymentMethod: PaymentMethod
  ): PaymentMethod {
    const paymentMethods = this.getPaymentMethods();

    const nextPaymentMethods = paymentMethods.map((paymentMethod) => {
      if (paymentMethod.id !== paymentMethodId) {
        return paymentMethod;
      }

      return updatedPaymentMethod;
    });

    this.savePaymentMethods(nextPaymentMethods);

    return updatedPaymentMethod;
  }

  static deletePaymentMethod(paymentMethodId: string): void {
    const nextPaymentMethods = this.getPaymentMethods().filter(
      (paymentMethod) => paymentMethod.id !== paymentMethodId
    );

    this.savePaymentMethods(nextPaymentMethods);
  }

  static isChannelCodeExists(
    providerChannelCode: string,
    ignoredPaymentMethodId?: string
  ): boolean {
    return this.getPaymentMethods().some((paymentMethod) => {
      if (
        ignoredPaymentMethodId &&
        paymentMethod.id === ignoredPaymentMethodId
      ) {
        return false;
      }

      return (
        paymentMethod.providerChannelCode.toUpperCase() ===
        providerChannelCode.toUpperCase()
      );
    });
  }
}