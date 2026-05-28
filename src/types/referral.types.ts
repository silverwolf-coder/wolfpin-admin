export interface Referral {
  id: string;
  referrerUserId: string;
  referredUserId: string;
  referralCode: string;
  createdAt: string;
}

export type ReferralCommissionType = "percentage" | "fixed_amount" | "points";

export type ReferralCommissionStatus =
  | "pending"
  | "approved"
  | "paid"
  | "cancelled";

export interface ReferralCommission {
  id: string;
  referrerUserId: string;
  referredUserId: string;
  orderId: string;
  orderNumber: string;
  commissionType: ReferralCommissionType;
  commissionValue: number;
  commissionAmount: number;
  status: ReferralCommissionStatus;
  createdAt: string;
  paidAt?: string;
}