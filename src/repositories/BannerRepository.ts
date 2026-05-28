import { dummyBanners } from "../data/banners.data";
import type { Banner } from "../types/banner.types";

const BANNER_STORAGE_KEY = "wolfpin_admin_banners";

export class BannerRepository {
  static getBanners(): Banner[] {
    const storedBanners = localStorage.getItem(BANNER_STORAGE_KEY);

    if (!storedBanners) {
      this.seedBanners();
      return dummyBanners;
    }

    try {
      return JSON.parse(storedBanners) as Banner[];
    } catch {
      this.seedBanners();
      return dummyBanners;
    }
  }

  static saveBanners(banners: Banner[]): void {
    localStorage.setItem(BANNER_STORAGE_KEY, JSON.stringify(banners));
  }

  static seedBanners(): void {
    localStorage.setItem(BANNER_STORAGE_KEY, JSON.stringify(dummyBanners));
  }

  static resetBanners(): Banner[] {
    this.seedBanners();
    return dummyBanners;
  }

  static getBannerById(bannerId: string): Banner | undefined {
    return this.getBanners().find((banner) => banner.id === bannerId);
  }

  static createBanner(banner: Banner): Banner {
    const banners = this.getBanners();
    this.saveBanners([banner, ...banners]);
    return banner;
  }

  static updateBanner(bannerId: string, updatedBanner: Banner): Banner {
    const banners = this.getBanners();

    const nextBanners = banners.map((banner) => {
      if (banner.id !== bannerId) {
        return banner;
      }

      return updatedBanner;
    });

    this.saveBanners(nextBanners);

    return updatedBanner;
  }

  static deleteBanner(bannerId: string): void {
    const nextBanners = this.getBanners().filter(
      (banner) => banner.id !== bannerId
    );

    this.saveBanners(nextBanners);
  }
}