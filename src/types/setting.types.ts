export interface TaxSetting {
  id: string;
  name: string;
  rate: number;
  isActive: boolean;
}

export interface PointSetting {
  id: string;
  pointsPerAmount: number;
  amountStep: number;
  isActive: boolean;
}

export interface ReferralSetting {
  id: string;
  commissionType: "percentage" | "fixed_amount" | "points";
  commissionValue: number;
  rewardPointsForReferrer: number;
  rewardPointsForReferred: number;
  isActive: boolean;
}