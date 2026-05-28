import { PromoRepository } from "../repositories/PromoRepository";
import type { Promo, PromoForm, PromoValidationResult } from "../types/promo.types";

function getNow(): string {
  return new Date().toISOString();
}

export class PromoService {
  static getPromos(): Promo[] {
    return PromoRepository.getPromos().sort((firstPromo, secondPromo) =>
      firstPromo.title.localeCompare(secondPromo.title)
    );
  }

  static getActivePromos(): Promo[] {
    return this.getPromos().filter((promo) => promo.isActive);
  }

  static getPromoById(promoId: string): Promo | undefined {
    return PromoRepository.getPromoById(promoId);
  }

  static createPromo(form: PromoForm): Promo {
    const now = getNow();

    const newPromo: Promo = {
      id: `promo-${Date.now()}`,
      title: form.title,
      code: form.code.toUpperCase(),
      description: form.description,

      promoType: form.promoType,
      discountType: form.discountType,
      discountValue: Number(form.discountValue),

      maxDiscountAmount: Number(form.maxDiscountAmount),
      minTransactionAmount: Number(form.minTransactionAmount),

      usageLimit: Number(form.usageLimit),
      usedCount: 0,

      startsAt: form.startsAt,
      endsAt: form.endsAt,

      isActive: form.isActive,

      createdAt: now,
      updatedAt: now,
    };

    return PromoRepository.createPromo(newPromo);
  }

  static updatePromo(promoId: string, form: PromoForm): Promo {
    const currentPromo = PromoRepository.getPromoById(promoId);

    if (!currentPromo) {
      throw new Error("Promo tidak ditemukan.");
    }

    const updatedPromo: Promo = {
      ...currentPromo,
      title: form.title,
      code: form.code.toUpperCase(),
      description: form.description,

      promoType: form.promoType,
      discountType: form.discountType,
      discountValue: Number(form.discountValue),

      maxDiscountAmount: Number(form.maxDiscountAmount),
      minTransactionAmount: Number(form.minTransactionAmount),

      usageLimit: Number(form.usageLimit),

      startsAt: form.startsAt,
      endsAt: form.endsAt,

      isActive: form.isActive,

      updatedAt: getNow(),
    };

    return PromoRepository.updatePromo(promoId, updatedPromo);
  }

  static deletePromo(promoId: string): void {
    PromoRepository.deletePromo(promoId);
  }

  static resetPromos(): Promo[] {
    return PromoRepository.resetPromos();
  }

  static validatePromoForm(
    form: PromoForm,
    ignoredPromoId?: string
  ): PromoValidationResult {
    const errors: PromoValidationResult["errors"] = {};

    if (!form.title.trim()) {
      errors.title = "Judul promo wajib diisi.";
    }

    if (!form.code.trim()) {
      errors.code = "Kode promo wajib diisi.";
    }

    if (form.code && PromoRepository.isCodeExists(form.code, ignoredPromoId)) {
      errors.code = "Kode promo sudah digunakan.";
    }

    if (!form.description.trim()) {
      errors.description = "Deskripsi wajib diisi.";
    }

    if (Number(form.discountValue) <= 0) {
      errors.discountValue = "Nilai diskon harus lebih dari 0.";
    }

    if (Number(form.maxDiscountAmount) < 0) {
      errors.maxDiscountAmount = "Maksimal diskon tidak boleh negatif.";
    }

    if (Number(form.minTransactionAmount) < 0) {
      errors.minTransactionAmount = "Minimal transaksi tidak boleh negatif.";
    }

    if (Number(form.usageLimit) < 0) {
      errors.usageLimit = "Usage limit tidak boleh negatif.";
    }

    if (!form.startsAt) {
      errors.startsAt = "Tanggal mulai wajib diisi.";
    }

    if (!form.endsAt) {
      errors.endsAt = "Tanggal selesai wajib diisi.";
    }

    if (form.startsAt && form.endsAt && form.startsAt > form.endsAt) {
      errors.endsAt = "Tanggal selesai harus setelah tanggal mulai.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}