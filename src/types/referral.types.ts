export interface Referral {
  id: string;
  referrerUserId: string;
  referredUserId: string;
  referralCode: string;
  createdAt: string;
}

export interface ReferralCommission {
  id: string;
  referrerUserId: string;
  referredUserId: string;
  orderId: string;
  commissionType: "percentage" | "fixed_amount" | "points";
  commissionValue: number;
  commissionAmount: number;
  status: "pending" | "approved" | "paid" | "cancelled";
  createdAt: string;
  paidAt?: string;
}