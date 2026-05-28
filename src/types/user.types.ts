export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;

  referralCode: string;
  referredByUserId?: string;

  pointsBalance: number;

  referralBalance: number;
  totalReferralEarned: number;
  totalReferralWithdrawn: number;

  totalSpent: number;
  totalOrders: number;

  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserForm {
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  pointsBalance: number;
  referralBalance: number;
  isActive: boolean;
}

export interface UserValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof UserForm, string>>;
}