export type BannerPlacement =
  | "home_hero"
  | "home_promo"
  | "game_detail"
  | "checkout"
  | "dashboard";

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  linkUrl?: string;
  placement: BannerPlacement;
  isActive: boolean;
  sortOrder: number;
  startsAt?: string;
  endsAt?: string;
}