import { dummyPromos } from "../data/promos.data";
import type { Promo } from "../types/promo.types";

const PROMO_STORAGE_KEY = "wolfpin_admin_promos";

export class PromoRepository {
  static getPromos(): Promo[] {
    const storedPromos = localStorage.getItem(PROMO_STORAGE_KEY);

    if (!storedPromos) {
      this.seedPromos();
      return dummyPromos;
    }

    try {
      return JSON.parse(storedPromos) as Promo[];
    } catch {
      this.seedPromos();
      return dummyPromos;
    }
  }

  static savePromos(promos: Promo[]): void {
    localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(promos));
  }

  static seedPromos(): void {
    localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(dummyPromos));
  }

  static resetPromos(): Promo[] {
    this.seedPromos();
    return dummyPromos;
  }

  static getPromoById(promoId: string): Promo | undefined {
    return this.getPromos().find((promo) => promo.id === promoId);
  }

  static createPromo(promo: Promo): Promo {
    const promos = this.getPromos();
    this.savePromos([promo, ...promos]);
    return promo;
  }

  static updatePromo(promoId: string, updatedPromo: Promo): Promo {
    const promos = this.getPromos();

    const nextPromos = promos.map((promo) => {
      if (promo.id !== promoId) {
        return promo;
      }

      return updatedPromo;
    });

    this.savePromos(nextPromos);

    return updatedPromo;
  }

  static deletePromo(promoId: string): void {
    const nextPromos = this.getPromos().filter((promo) => promo.id !== promoId);
    this.savePromos(nextPromos);
  }

  static isCodeExists(code: string, ignoredPromoId?: string): boolean {
    return this.getPromos().some((promo) => {
      if (ignoredPromoId && promo.id === ignoredPromoId) {
        return false;
      }

      return promo.code.toUpperCase() === code.toUpperCase();
    });
  }
}