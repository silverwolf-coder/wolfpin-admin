export interface Game {
  id: string;
  name: string;
  slug: string;
  publisher: string;
  description: string;
  imageUrl: string;
  bannerUrl: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface GameForm {
  name: string;
  slug: string;
  publisher: string;
  description: string;
  imageUrl: string;
  bannerUrl: string;
  isActive: boolean;
  sortOrder: number;
}

export interface GameValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof GameForm, string>>;
}