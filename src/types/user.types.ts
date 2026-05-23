export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  referralCode: string;
  referredByUserId?: string;
  pointsBalance: number;
  isActive: boolean;
  createdAt: string;
}