import type {
  Referral,
  ReferralCommission,
} from "../types/referral.types";

export const dummyReferrals: Referral[] = [
  {
    id: "referral-001",
    referrerUserId: "user-001",
    referredUserId: "user-002",
    referralCode: "SILV7K2D9A",
    createdAt: "2026-01-05T00:00:00.000Z",
  },
  {
    id: "referral-002",
    referrerUserId: "user-001",
    referredUserId: "user-003",
    referralCode: "SILV7K2D9A",
    createdAt: "2026-01-10T00:00:00.000Z",
  },
];

export const dummyReferralCommissions: ReferralCommission[] = [
  {
    id: "commission-001",
    referrerUserId: "user-001",
    referredUserId: "user-002",
    orderId: "order-001",
    orderNumber: "TRX-1001",
    commissionType: "percentage",
    commissionValue: 5,
    commissionAmount: 15000,
    status: "pending",
    createdAt: "2026-01-08T00:00:00.000Z",
  },
  {
    id: "commission-002",
    referrerUserId: "user-001",
    referredUserId: "user-003",
    orderId: "order-002",
    orderNumber: "TRX-1002",
    commissionType: "fixed_amount",
    commissionValue: 10000,
    commissionAmount: 10000,
    status: "approved",
    createdAt: "2026-01-12T00:00:00.000Z",
  },
];