import type { TopupSupplier } from "./provider.types";

export type VoucherCategory = "topup" | "voucher" | "pass";

export interface VoucherProduct {
  id: string;
  gameId: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  category: VoucherCategory;

  primarySupplier: TopupSupplier;
  backupSupplier: TopupSupplier;

  primaryProviderCode: string;
  backupProviderCode: string;

  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface VoucherForm {
  gameId: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  category: VoucherCategory;

  primarySupplier: TopupSupplier;
  backupSupplier: TopupSupplier;

  primaryProviderCode: string;
  backupProviderCode: string;

  isActive: boolean;
  sortOrder: number;
}

export interface VoucherValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof VoucherForm, string>>;
}

export interface VoucherPackage {
  id: string;
  voucherProductId: string;

  name: string;
  amount: string;

  primaryProviderPackageCode: string;
  backupProviderPackageCode: string;

  basePrice: number;
  sellingPrice: number;

  vatRate: number;
  vatAmount: number;
  finalPrice: number;

  rewardPoints: number;

  isActive: boolean;
  isPopular: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface VoucherPackageForm {
  name: string;
  amount: string;

  primaryProviderPackageCode: string;
  backupProviderPackageCode: string;

  basePrice: number;
  sellingPrice: number;

  vatRate: number;
  rewardPoints: number;

  isActive: boolean;
  isPopular: boolean;
}

export interface VoucherPackageValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof VoucherPackageForm, string>>;
}