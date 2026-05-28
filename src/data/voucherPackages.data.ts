import type { VoucherPackage } from "../types/voucher.types";

export const dummyVoucherPackages: VoucherPackage[] = [
  {
    id: "package-stellar-60",
    voucherProductId: "voucher-stellar-jade",

    name: "60 Stellar Jade",
    amount: "60",

    primaryProviderPackageCode: "DG_HSR_60",
    backupProviderPackageCode: "TV_HSR_60",

    basePrice: 13000,
    sellingPrice: 15000,

    vatRate: 11,
    vatAmount: 1650,
    finalPrice: 16650,

    rewardPoints: 15,

    isActive: true,
    isPopular: false,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "package-stellar-300",
    voucherProductId: "voucher-stellar-jade",

    name: "300 Stellar Jade",
    amount: "300",

    primaryProviderPackageCode: "DG_HSR_300",
    backupProviderPackageCode: "TV_HSR_300",

    basePrice: 68000,
    sellingPrice: 75000,

    vatRate: 11,
    vatAmount: 8250,
    finalPrice: 83250,

    rewardPoints: 75,

    isActive: true,
    isPopular: true,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "package-ml-86",
    voucherProductId: "voucher-diamond-ml",

    name: "86 Diamonds",
    amount: "86",

    primaryProviderPackageCode: "DG_ML_86",
    backupProviderPackageCode: "TV_ML_86",

    basePrice: 18000,
    sellingPrice: 20000,

    vatRate: 11,
    vatAmount: 2200,
    finalPrice: 22200,

    rewardPoints: 20,

    isActive: true,
    isPopular: false,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "package-ml-172",
    voucherProductId: "voucher-diamond-ml",

    name: "172 Diamonds",
    amount: "172",

    primaryProviderPackageCode: "DG_ML_172",
    backupProviderPackageCode: "TV_ML_172",

    basePrice: 36000,
    sellingPrice: 39000,

    vatRate: 11,
    vatAmount: 4290,
    finalPrice: 43290,

    rewardPoints: 39,

    isActive: true,
    isPopular: true,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];