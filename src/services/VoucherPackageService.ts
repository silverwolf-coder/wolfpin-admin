import { VoucherPackageRepository } from "../repositories/VoucherPackageRepository";
import type {
  VoucherPackage,
  VoucherPackageForm,
  VoucherPackageValidationResult,
} from "../types/voucher.types";
import { calculateFinalPrice, calculateVatAmount } from "../utils/calculateVat";

function getNow(): string {
  return new Date().toISOString();
}

export class VoucherPackageService {
  static getPackages(): VoucherPackage[] {
    return VoucherPackageRepository.getPackages();
  }

  static getPackagesByVoucherId(voucherProductId: string): VoucherPackage[] {
    return VoucherPackageRepository.getPackagesByVoucherId(voucherProductId).sort(
      (firstPackage, secondPackage) => firstPackage.finalPrice - secondPackage.finalPrice
    );
  }

  static getPackageById(packageId: string): VoucherPackage | undefined {
    return VoucherPackageRepository.getPackageById(packageId);
  }

  static createPackage(
    voucherProductId: string,
    form: VoucherPackageForm
  ): VoucherPackage {
    const now = getNow();
    const vatAmount = calculateVatAmount(form.sellingPrice, form.vatRate);
    const finalPrice = calculateFinalPrice(form.sellingPrice, form.vatRate);

    const newPackage: VoucherPackage = {
      id: `package-${Date.now()}`,
      voucherProductId,

      name: form.name,
      amount: form.amount,

      primaryProviderPackageCode: form.primaryProviderPackageCode,
      backupProviderPackageCode: form.backupProviderPackageCode,

      basePrice: Number(form.basePrice),
      sellingPrice: Number(form.sellingPrice),

      vatRate: Number(form.vatRate),
      vatAmount,
      finalPrice,

      rewardPoints: Number(form.rewardPoints),

      isActive: form.isActive,
      isPopular: form.isPopular,

      createdAt: now,
      updatedAt: now,
    };

    return VoucherPackageRepository.createPackage(newPackage);
  }

  static updatePackage(
    packageId: string,
    form: VoucherPackageForm
  ): VoucherPackage {
    const currentPackage = VoucherPackageRepository.getPackageById(packageId);

    if (!currentPackage) {
      throw new Error("Package tidak ditemukan.");
    }

    const vatAmount = calculateVatAmount(form.sellingPrice, form.vatRate);
    const finalPrice = calculateFinalPrice(form.sellingPrice, form.vatRate);

    const updatedPackage: VoucherPackage = {
      ...currentPackage,

      name: form.name,
      amount: form.amount,

      primaryProviderPackageCode: form.primaryProviderPackageCode,
      backupProviderPackageCode: form.backupProviderPackageCode,

      basePrice: Number(form.basePrice),
      sellingPrice: Number(form.sellingPrice),

      vatRate: Number(form.vatRate),
      vatAmount,
      finalPrice,

      rewardPoints: Number(form.rewardPoints),

      isActive: form.isActive,
      isPopular: form.isPopular,

      updatedAt: getNow(),
    };

    return VoucherPackageRepository.updatePackage(packageId, updatedPackage);
  }

  static deletePackage(packageId: string): void {
    VoucherPackageRepository.deletePackage(packageId);
  }

  static resetPackages(): VoucherPackage[] {
    return VoucherPackageRepository.resetPackages();
  }

  static validatePackageForm(
    form: VoucherPackageForm
  ): VoucherPackageValidationResult {
    const errors: VoucherPackageValidationResult["errors"] = {};

    if (!form.name.trim()) {
      errors.name = "Nama package wajib diisi.";
    }

    if (!form.amount.trim()) {
      errors.amount = "Amount wajib diisi.";
    }

    if (!form.primaryProviderPackageCode.trim()) {
      errors.primaryProviderPackageCode =
        "Primary provider package code wajib diisi.";
    }

    if (!form.backupProviderPackageCode.trim()) {
      errors.backupProviderPackageCode =
        "Backup provider package code wajib diisi.";
    }

    if (Number(form.basePrice) <= 0) {
      errors.basePrice = "Harga modal harus lebih dari 0.";
    }

    if (Number(form.sellingPrice) <= 0) {
      errors.sellingPrice = "Harga jual harus lebih dari 0.";
    }

    if (Number(form.sellingPrice) < Number(form.basePrice)) {
      errors.sellingPrice = "Harga jual sebaiknya tidak lebih kecil dari harga modal.";
    }

    if (Number(form.vatRate) < 0) {
      errors.vatRate = "VAT tidak boleh negatif.";
    }

    if (Number(form.rewardPoints) < 0) {
      errors.rewardPoints = "Reward point tidak boleh negatif.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}