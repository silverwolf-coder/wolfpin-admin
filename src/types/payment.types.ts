import type { PaymentGateway } from "./provider.types";

export type PaymentCategory =
  | "QRIS"
  | "E-Wallet"
  | "Bank"
  | "Retail"
  | "Credit Card";

export type PaymentFeeType = "fixed" | "percentage";

export interface PaymentMethod {
  id: string;
  name: string;
  category: PaymentCategory;

  gateway: PaymentGateway;
  providerChannelCode: string;

  feeType: PaymentFeeType;
  feeValue: number;

  iconUrl: string;

  isActive: boolean;
  isRecommended: boolean;
  sortOrder: number;

  createdAt: string;
  updatedAt: string;
}

export interface PaymentMethodForm {
  name: string;
  category: PaymentCategory;

  gateway: PaymentGateway;
  providerChannelCode: string;

  feeType: PaymentFeeType;
  feeValue: number;

  iconUrl: string;

  isActive: boolean;
  isRecommended: boolean;
  sortOrder: number;
}

export interface PaymentMethodValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof PaymentMethodForm, string>>;
}