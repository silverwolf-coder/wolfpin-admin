import type {
  PointSetting,
  ReferralSetting,
  TaxSetting,
} from "../types/setting.types";

export const dummyTaxSettings: TaxSetting[] = [
  {
    id: "tax-ppn",
    name: "PPN Indonesia",
    rate: 11,
    isActive: true,
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

export const dummyPointSettings: PointSetting[] = [
  {
    id: "point-default",
    amountStep: 10000,
    pointsPerStep: 1,
    isActive: true,
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

export const dummyReferralSettings: ReferralSetting[] = [
  {
    id: "referral-default",
    commissionType: "percentage",
    commissionValue: 5,
    rewardPointsForReferrer: 100,
    rewardPointsForReferred: 50,
    isActive: true,
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];