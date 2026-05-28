import type { User } from "../types/user.types";

export const dummyUsers: User[] = [
  {
    id: "user-001",
    name: "Silver Wolf",
    email: "silverwolf@wolfpin.dev",
    phone: "081234567890",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
    referralCode: "SILV7K2D9A",

    pointsBalance: 1250,

    referralBalance: 25000,
    totalReferralEarned: 45000,
    totalReferralWithdrawn: 20000,

    totalSpent: 850000,
    totalOrders: 12,

    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "user-002",
    name: "Kafka User",
    email: "kafka@wolfpin.dev",
    phone: "081299988877",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    referralCode: "KAFK8D92PQ",
    referredByUserId: "user-001",

    pointsBalance: 400,

    referralBalance: 10000,
    totalReferralEarned: 10000,
    totalReferralWithdrawn: 0,

    totalSpent: 320000,
    totalOrders: 5,

    isActive: true,
    createdAt: "2026-01-05T00:00:00.000Z",
    updatedAt: "2026-01-05T00:00:00.000Z",
  },
  {
    id: "user-003",
    name: "Blade Main",
    email: "blade@wolfpin.dev",
    phone: "081211122233",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
    referralCode: "BLAD9QWE21",
    referredByUserId: "user-001",

    pointsBalance: 100,

    referralBalance: 0,
    totalReferralEarned: 0,
    totalReferralWithdrawn: 0,

    totalSpent: 90000,
    totalOrders: 2,

    isActive: false,
    createdAt: "2026-01-10T00:00:00.000Z",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
];