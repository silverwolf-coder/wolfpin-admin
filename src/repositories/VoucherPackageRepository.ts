import { dummyVoucherPackages } from "../data/voucherPackages.data";
import type { VoucherPackage } from "../types/voucher.types";

const VOUCHER_PACKAGE_STORAGE_KEY = "wolfpin_admin_voucher_packages";

export class VoucherPackageRepository {
  static getPackages(): VoucherPackage[] {
    const storedPackages = localStorage.getItem(VOUCHER_PACKAGE_STORAGE_KEY);

    if (!storedPackages) {
      this.seedPackages();
      return dummyVoucherPackages;
    }

    try {
      return JSON.parse(storedPackages) as VoucherPackage[];
    } catch {
      this.seedPackages();
      return dummyVoucherPackages;
    }
  }

  static savePackages(packages: VoucherPackage[]): void {
    localStorage.setItem(VOUCHER_PACKAGE_STORAGE_KEY, JSON.stringify(packages));
  }

  static seedPackages(): void {
    localStorage.setItem(
      VOUCHER_PACKAGE_STORAGE_KEY,
      JSON.stringify(dummyVoucherPackages)
    );
  }

  static resetPackages(): VoucherPackage[] {
    this.seedPackages();
    return dummyVoucherPackages;
  }

  static getPackagesByVoucherId(voucherProductId: string): VoucherPackage[] {
    return this.getPackages().filter(
      (packageItem) => packageItem.voucherProductId === voucherProductId
    );
  }

  static getPackageById(packageId: string): VoucherPackage | undefined {
    return this.getPackages().find((packageItem) => packageItem.id === packageId);
  }

  static createPackage(packageItem: VoucherPackage): VoucherPackage {
    const packages = this.getPackages();

    this.savePackages([packageItem, ...packages]);

    return packageItem;
  }

  static updatePackage(
    packageId: string,
    updatedPackage: VoucherPackage
  ): VoucherPackage {
    const packages = this.getPackages();

    const nextPackages = packages.map((packageItem) => {
      if (packageItem.id !== packageId) {
        return packageItem;
      }

      return updatedPackage;
    });

    this.savePackages(nextPackages);

    return updatedPackage;
  }

  static deletePackage(packageId: string): void {
    const nextPackages = this.getPackages().filter(
      (packageItem) => packageItem.id !== packageId
    );

    this.savePackages(nextPackages);
  }

  static deletePackagesByVoucherId(voucherProductId: string): void {
    const nextPackages = this.getPackages().filter(
      (packageItem) => packageItem.voucherProductId !== voucherProductId
    );

    this.savePackages(nextPackages);
  }
}