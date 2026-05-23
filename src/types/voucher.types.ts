export interface VoucherProduct {
  id: string;
  gameId: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  category: "topup" | "voucher" | "pass";
  providerCode: string;
  isActive: boolean;
  sortOrder: number;
}

export interface VoucherPackage {
  id: string;
  voucherProductId: string;
  name: string;
  amount: string;
  providerPackageCode: string;
  basePrice: number;
  sellingPrice: number;
  vatRate: number;
  vatAmount: number;
  finalPrice: number;
  rewardPoints: number;
  isActive: boolean;
  isPopular: boolean;
}