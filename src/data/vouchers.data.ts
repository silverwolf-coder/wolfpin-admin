import type { VoucherProduct } from "../types/voucher.types";

export const dummyVoucherProducts: VoucherProduct[] = [
  {
    id: "voucher-stellar-jade",
    gameId: "game-hsr",
    name: "Stellar Jade",
    slug: "stellar-jade",
    description:
      "Produk top up Stellar Jade untuk Honkai: Star Rail. Supplier utama Digiflazz dan cadangan TokoVoucher.",
    imageUrl:
      "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=800&auto=format&fit=crop",
    category: "topup",

    primarySupplier: "DIGIFLAZZ",
    backupSupplier: "TOKOVOUCHER",

    primaryProviderCode: "HSR_STELLAR_JADE",
    backupProviderCode: "TV_HSR_STELLAR_JADE",

    isActive: true,
    sortOrder: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "voucher-diamond-ml",
    gameId: "game-mobile-legends",
    name: "Mobile Legends Diamond",
    slug: "mobile-legends-diamond",
    description:
      "Produk top up diamond Mobile Legends dengan provider code untuk supplier top up.",
    imageUrl:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    category: "topup",

    primarySupplier: "DIGIFLAZZ",
    backupSupplier: "TOKOVOUCHER",

    primaryProviderCode: "ML_DIAMOND",
    backupProviderCode: "TV_ML_DIAMOND",

    isActive: true,
    sortOrder: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];