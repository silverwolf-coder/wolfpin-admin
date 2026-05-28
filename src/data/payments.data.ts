import type { PaymentMethod } from "../types/payment.types";

export const dummyPaymentMethods: PaymentMethod[] = [
  {
    id: "payment-qris-tripay",
    name: "QRIS",
    category: "QRIS",

    gateway: "TRIPAY",
    providerChannelCode: "QRIS",

    feeType: "fixed",
    feeValue: 1000,

    iconUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",

    isActive: true,
    isRecommended: true,
    sortOrder: 1,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "payment-bca-va-duitku",
    name: "BCA Virtual Account",
    category: "Bank",

    gateway: "DUITKU",
    providerChannelCode: "BCA",

    feeType: "fixed",
    feeValue: 3500,

    iconUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop",

    isActive: true,
    isRecommended: true,
    sortOrder: 2,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "payment-gopay-tripay",
    name: "GoPay",
    category: "E-Wallet",

    gateway: "TRIPAY",
    providerChannelCode: "GOPAY",

    feeType: "fixed",
    feeValue: 1000,

    iconUrl:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=800&auto=format&fit=crop",

    isActive: true,
    isRecommended: false,
    sortOrder: 3,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "payment-alfamart-duitku",
    name: "Alfamart",
    category: "Retail",

    gateway: "DUITKU",
    providerChannelCode: "FT",

    feeType: "fixed",
    feeValue: 2500,

    iconUrl:
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=800&auto=format&fit=crop",

    isActive: true,
    isRecommended: false,
    sortOrder: 4,

    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];