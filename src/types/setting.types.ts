export interface TaxSetting {
  id: string;
  name: string;
  rate: number;
  isActive: boolean;
  updatedAt: string;
}

export interface PointSetting {
  id: string;
  amountStep: number;
  pointsPerStep: number;
  isActive: boolean;
  updatedAt: string;
}

export interface ReferralSetting {
  id: string;
  commissionType: "percentage" | "fixed_amount" | "points";
  commissionValue: number;
  rewardPointsForReferrer: number;
  rewardPointsForReferred: number;
  isActive: boolean;
  updatedAt: string;
}