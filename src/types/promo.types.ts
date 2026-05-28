export type PromoType =
  | "global"
  | "game"
  | "voucher_product"
  | "voucher_package"
  | "user_specific";

export type DiscountType = "percentage" | "fixed_amount";

export interface Promo {
  id: string;
  title: string;
  code: string;
  description: string;

  promoType: PromoType;
  discountType: DiscountType;
  discountValue: number;

  maxDiscountAmount: number;
  minTransactionAmount: number;

  usageLimit: number;
  usedCount: number;

  startsAt: string;
  endsAt: string;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface PromoForm {
  title: string;
  code: string;
  description: string;

  promoType: PromoType;
  discountType: DiscountType;
  discountValue: number;

  maxDiscountAmount: number;
  minTransactionAmount: number;

  usageLimit: number;

  startsAt: string;
  endsAt: string;

  isActive: boolean;
}

export interface PromoValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof PromoForm, string>>;
}