import { BannerRepository } from "../repositories/BannerRepository";
import type {
  Banner,
  BannerForm,
  BannerValidationResult,
} from "../types/banner.types";

function getNow(): string {
  return new Date().toISOString();
}

export class BannerService {
  static getBanners(): Banner[] {
    return BannerRepository.getBanners().sort(
      (firstBanner, secondBanner) => firstBanner.sortOrder - secondBanner.sortOrder
    );
  }

  static getActiveBanners(): Banner[] {
    return this.getBanners().filter((banner) => banner.isActive);
  }

  static getBannerById(bannerId: string): Banner | undefined {
    return BannerRepository.getBannerById(bannerId);
  }

  static createBanner(form: BannerForm): Banner {
    const now = getNow();

    const newBanner: Banner = {
      id: `banner-${Date.now()}`,
      title: form.title,
      subtitle: form.subtitle,
      description: form.description,

      imageUrl: form.imageUrl,
      linkUrl: form.linkUrl,

      placement: form.placement,

      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),

      startsAt: form.startsAt,
      endsAt: form.endsAt,

      createdAt: now,
      updatedAt: now,
    };

    return BannerRepository.createBanner(newBanner);
  }

  static updateBanner(bannerId: string, form: BannerForm): Banner {
    const currentBanner = BannerRepository.getBannerById(bannerId);

    if (!currentBanner) {
      throw new Error("Banner tidak ditemukan.");
    }

    const updatedBanner: Banner = {
      ...currentBanner,
      title: form.title,
      subtitle: form.subtitle,
      description: form.description,

      imageUrl: form.imageUrl,
      linkUrl: form.linkUrl,

      placement: form.placement,

      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),

      startsAt: form.startsAt,
      endsAt: form.endsAt,

      updatedAt: getNow(),
    };

    return BannerRepository.updateBanner(bannerId, updatedBanner);
  }

  static deleteBanner(bannerId: string): void {
    BannerRepository.deleteBanner(bannerId);
  }

  static resetBanners(): Banner[] {
    return BannerRepository.resetBanners();
  }

  static validateBannerForm(form: BannerForm): BannerValidationResult {
    const errors: BannerValidationResult["errors"] = {};

    if (!form.title.trim()) {
      errors.title = "Judul banner wajib diisi.";
    }

    if (!form.imageUrl.trim()) {
      errors.imageUrl = "Image URL wajib diisi.";
    }

    if (Number(form.sortOrder) < 0) {
      errors.sortOrder = "Sort order tidak boleh negatif.";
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