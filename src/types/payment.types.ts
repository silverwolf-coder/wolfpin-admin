export type PaymentCategory =
  | "QRIS"
  | "E-Wallet"
  | "Bank"
  | "Retail"
  | "Credit Card";

export interface PaymentMethod {
  id: string;
  name: string;
  category: PaymentCategory;
  providerCode: string;
  feeType: "fixed" | "percentage";
  feeValue: number;
  iconUrl: string;
  isActive: boolean;
  isRecommended: boolean;
  sortOrder: number;
}