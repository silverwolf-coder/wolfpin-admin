import { VoucherRepository } from "../repositories/VoucherRepository";
import type {
  VoucherForm,
  VoucherProduct,
  VoucherValidationResult,
} from "../types/voucher.types";
import { slugify } from "../utils/slugify";
import { VoucherPackageRepository } from "../repositories/VoucherPackageRepository";

function getNow(): string {
  return new Date().toISOString();
}

export class VoucherService {
  static getVouchers(): VoucherProduct[] {
    return VoucherRepository.getVouchers().sort(
      (firstVoucher, secondVoucher) =>
        firstVoucher.sortOrder - secondVoucher.sortOrder
    );
  }

  static getActiveVouchers(): VoucherProduct[] {
    return this.getVouchers().filter((voucher) => voucher.isActive);
  }

  static getVoucherById(voucherId: string): VoucherProduct | undefined {
    return VoucherRepository.getVoucherById(voucherId);
  }

  static createVoucher(form: VoucherForm): VoucherProduct {
    const now = getNow();

    const newVoucher: VoucherProduct = {
      id: `voucher-${Date.now()}`,
      gameId: form.gameId,
      name: form.name,
      slug: form.slug,
      description: form.description,
      imageUrl: form.imageUrl,
      category: form.category,

      primarySupplier: form.primarySupplier,
      backupSupplier: form.backupSupplier,

      primaryProviderCode: form.primaryProviderCode,
      backupProviderCode: form.backupProviderCode,

      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),
      createdAt: now,
      updatedAt: now,
    };

    return VoucherRepository.createVoucher(newVoucher);
  }

  static updateVoucher(voucherId: string, form: VoucherForm): VoucherProduct {
    const currentVoucher = VoucherRepository.getVoucherById(voucherId);

    if (!currentVoucher) {
      throw new Error("Voucher tidak ditemukan.");
    }

    const updatedVoucher: VoucherProduct = {
      ...currentVoucher,
      gameId: form.gameId,
      name: form.name,
      slug: form.slug,
      description: form.description,
      imageUrl: form.imageUrl,
      category: form.category,

      primarySupplier: form.primarySupplier,
      backupSupplier: form.backupSupplier,

      primaryProviderCode: form.primaryProviderCode,
      backupProviderCode: form.backupProviderCode,

      isActive: form.isActive,
      sortOrder: Number(form.sortOrder),
      updatedAt: getNow(),
    };

    return VoucherRepository.updateVoucher(voucherId, updatedVoucher);
  }

  static deleteVoucher(voucherId: string): void {
    VoucherPackageRepository.deletePackagesByVoucherId(voucherId);
    VoucherRepository.deleteVoucher(voucherId);
  }

  static resetVouchers(): VoucherProduct[] {
    return VoucherRepository.resetVouchers();
  }

  static generateSlug(value: string): string {
    return slugify(value);
  }

  static validateVoucherForm(
    form: VoucherForm,
    ignoredVoucherId?: string
  ): VoucherValidationResult {
    const errors: VoucherValidationResult["errors"] = {};

    if (!form.gameId.trim()) {
      errors.gameId = "Game wajib dipilih.";
    }

    if (!form.name.trim()) {
      errors.name = "Nama voucher wajib diisi.";
    }

    if (!form.slug.trim()) {
      errors.slug = "Slug wajib diisi.";
    }

    if (
      form.slug &&
      VoucherRepository.isSlugExists(form.slug, ignoredVoucherId)
    ) {
      errors.slug = "Slug sudah digunakan voucher lain.";
    }

    if (!form.description.trim()) {
      errors.description = "Deskripsi wajib diisi.";
    }

    if (!form.imageUrl.trim()) {
      errors.imageUrl = "Image URL wajib diisi.";
    }

    if (!form.primaryProviderCode.trim()) {
      errors.primaryProviderCode = "Primary provider code wajib diisi.";
    }

    if (!form.backupProviderCode.trim()) {
      errors.backupProviderCode = "Backup provider code wajib diisi.";
    }

    if (form.primarySupplier === form.backupSupplier) {
      errors.backupSupplier =
        "Backup supplier sebaiknya berbeda dari supplier utama.";
    }

    if (Number(form.sortOrder) < 0) {
      errors.sortOrder = "Sort order tidak boleh negatif.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}