import { dummyVoucherProducts } from "../data/vouchers.data";
import type { VoucherProduct } from "../types/voucher.types";

const VOUCHER_STORAGE_KEY = "wolfpin_admin_vouchers";

export class VoucherRepository {
  static getVouchers(): VoucherProduct[] {
    const storedVouchers = localStorage.getItem(VOUCHER_STORAGE_KEY);

    if (!storedVouchers) {
      this.seedVouchers();
      return dummyVoucherProducts;
    }

    try {
      return JSON.parse(storedVouchers) as VoucherProduct[];
    } catch {
      this.seedVouchers();
      return dummyVoucherProducts;
    }
  }

  static saveVouchers(vouchers: VoucherProduct[]): void {
    localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify(vouchers));
  }

  static seedVouchers(): void {
    localStorage.setItem(
      VOUCHER_STORAGE_KEY,
      JSON.stringify(dummyVoucherProducts)
    );
  }

  static resetVouchers(): VoucherProduct[] {
    this.seedVouchers();
    return dummyVoucherProducts;
  }

  static getVoucherById(voucherId: string): VoucherProduct | undefined {
    return this.getVouchers().find((voucher) => voucher.id === voucherId);
  }

  static createVoucher(voucher: VoucherProduct): VoucherProduct {
    const vouchers = this.getVouchers();

    this.saveVouchers([voucher, ...vouchers]);

    return voucher;
  }

  static updateVoucher(
    voucherId: string,
    updatedVoucher: VoucherProduct
  ): VoucherProduct {
    const vouchers = this.getVouchers();

    const nextVouchers = vouchers.map((voucher) => {
      if (voucher.id !== voucherId) {
        return voucher;
      }

      return updatedVoucher;
    });

    this.saveVouchers(nextVouchers);

    return updatedVoucher;
  }

  static deleteVoucher(voucherId: string): void {
    const nextVouchers = this.getVouchers().filter(
      (voucher) => voucher.id !== voucherId
    );

    this.saveVouchers(nextVouchers);
  }

  static isSlugExists(slug: string, ignoredVoucherId?: string): boolean {
    return this.getVouchers().some((voucher) => {
      if (ignoredVoucherId && voucher.id === ignoredVoucherId) {
        return false;
      }

      return voucher.slug === slug;
    });
  }
}