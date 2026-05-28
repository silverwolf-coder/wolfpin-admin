import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { VoucherPackageForm } from "../../components/vouchers/VoucherPackageForm";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { VoucherPackageService } from "../../services/VoucherPackageService";
import { VoucherService } from "../../services/VoucherService";
import type {
  VoucherPackage,
  VoucherPackageForm as VoucherPackageFormType,
  VoucherPackageValidationResult,
} from "../../types/voucher.types";
import { formatCurrency } from "../../utils/formatCurrency";

const initialForm: VoucherPackageFormType = {
  name: "",
  amount: "",

  primaryProviderPackageCode: "",
  backupProviderPackageCode: "",

  basePrice: 10000,
  sellingPrice: 12000,

  vatRate: 11,
  rewardPoints: 10,

  isActive: true,
  isPopular: false,
};

export function VoucherPackagePage() {
  const { voucherId } = useParams();

  const voucher = voucherId
    ? VoucherService.getVoucherById(voucherId)
    : undefined;

  const [packages, setPackages] = useState<VoucherPackage[]>(() =>
    voucherId ? VoucherPackageService.getPackagesByVoucherId(voucherId) : []
  );

  const [form, setForm] = useState<VoucherPackageFormType>(initialForm);
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [errors, setErrors] = useState<
    VoucherPackageValidationResult["errors"]
  >({});

  function refreshPackages() {
    if (!voucherId) {
      return;
    }

    setPackages(VoucherPackageService.getPackagesByVoucherId(voucherId));
  }

  function handleChange(
    field: keyof VoucherPackageFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleEdit(packageItem: VoucherPackage) {
    setEditingPackageId(packageItem.id);
    setForm({
      name: packageItem.name,
      amount: packageItem.amount,

      primaryProviderPackageCode: packageItem.primaryProviderPackageCode,
      backupProviderPackageCode: packageItem.backupProviderPackageCode,

      basePrice: packageItem.basePrice,
      sellingPrice: packageItem.sellingPrice,

      vatRate: packageItem.vatRate,
      rewardPoints: packageItem.rewardPoints,

      isActive: packageItem.isActive,
      isPopular: packageItem.isPopular,
    });
    setErrors({});
  }

  function handleCancelEdit() {
    setEditingPackageId(null);
    setForm(initialForm);
    setErrors({});
  }

  function handleSubmit() {
    if (!voucherId) {
      return;
    }

    const validation = VoucherPackageService.validatePackageForm(form);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    if (editingPackageId) {
      VoucherPackageService.updatePackage(editingPackageId, form);
    } else {
      VoucherPackageService.createPackage(voucherId, form);
    }

    refreshPackages();
    handleCancelEdit();
  }

  function handleDelete(packageId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus package ini?");

    if (!isConfirmed) {
      return;
    }

    VoucherPackageService.deletePackage(packageId);
    refreshPackages();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset semua package ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    VoucherPackageService.resetPackages();
    refreshPackages();
    handleCancelEdit();
  }

  if (!voucher || !voucherId) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Voucher Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Voucher tidak ditemukan
        </h1>

        <Link to="/admin/vouchers" className="mt-6 inline-block">
          <Button>Kembali ke Vouchers</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Voucher Packages"
        title={`Packages untuk ${voucher.name}`}
        description="Kelola nominal, harga modal, harga jual, VAT, final price, reward point, dan provider package code."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset Packages
              </span>
            </Button>

            <Link to="/admin/vouchers">
              <Button variant="secondary">Back</Button>
            </Link>
          </div>
        }
      />

      <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
              Primary Supplier
            </p>
            <p className="mt-2 font-black text-cyan-300">
              {voucher.primarySupplier}
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
              Primary Product Code
            </p>
            <p className="mt-2 font-black text-white">
              {voucher.primaryProviderCode}
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
              Backup Supplier
            </p>
            <p className="mt-2 font-black text-violet-300">
              {voucher.backupSupplier}
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
              Backup Product Code
            </p>
            <p className="mt-2 font-black text-white">
              {voucher.backupProviderCode}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <VoucherPackageForm
          form={form}
          errors={errors}
          submitLabel={editingPackageId ? "Save Package" : "Create Package"}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />

        {editingPackageId && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className="mt-4 text-sm font-bold text-slate-400 transition hover:text-cyan-300"
          >
            Cancel edit
          </button>
        )}
      </div>

      {packages.length === 0 ? (
        <EmptyState
          title="Belum ada package"
          description="Tambahkan package pertama untuk voucher ini."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_0.8fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Package</div>
            <div>Amount</div>
            <div>Base</div>
            <div>Selling</div>
            <div>Final</div>
            <div>Points</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {packages.map((packageItem) => (
              <div
                key={packageItem.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_0.8fr_110px_120px] xl:items-center"
              >
                <div>
                  <p className="font-black text-white">{packageItem.name}</p>
                  {packageItem.isPopular && (
                    <span className="mt-2 inline-flex rounded-full bg-violet-300/10 px-3 py-1 text-xs font-black text-violet-300">
                      Popular
                    </span>
                  )}
                  <p className="mt-2 text-xs text-slate-500">
                    Primary: {packageItem.primaryProviderPackageCode}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Backup: {packageItem.backupProviderPackageCode}
                  </p>
                </div>

                <div className="text-slate-400">{packageItem.amount}</div>

                <div className="font-bold text-slate-300">
                  {formatCurrency(packageItem.basePrice)}
                </div>

                <div>
                  <p className="font-bold text-white">
                    {formatCurrency(packageItem.sellingPrice)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    VAT {packageItem.vatRate}%:{" "}
                    {formatCurrency(packageItem.vatAmount)}
                  </p>
                </div>

                <div className="font-black text-cyan-300">
                  {formatCurrency(packageItem.finalPrice)}
                </div>

                <div className="font-bold text-violet-300">
                  {packageItem.rewardPoints} pts
                </div>

                <StatusBadge isActive={packageItem.isActive} />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(packageItem)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(packageItem.id)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-pink-300 transition hover:border-pink-300 hover:bg-pink-400/10"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}