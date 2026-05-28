import { Edit, PackagePlus, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { GameService } from "../../services/GameService";
import { VoucherService } from "../../services/VoucherService";
import type { VoucherProduct } from "../../types/voucher.types";

export function VoucherListPage() {
  const [vouchers, setVouchers] = useState<VoucherProduct[]>(() =>
    VoucherService.getVouchers()
  );

  function refreshVouchers() {
    setVouchers(VoucherService.getVouchers());
  }

  function handleDelete(voucherId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus voucher ini?");

    if (!isConfirmed) {
      return;
    }

    VoucherService.deleteVoucher(voucherId);
    refreshVouchers();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset voucher ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setVouchers(VoucherService.resetVouchers());
  }

  function getGameName(gameId: string): string {
    return GameService.getGameById(gameId)?.name ?? "Unknown Game";
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Vouchers"
        title="Voucher Product Management"
        description="Kelola voucher product, gambar voucher, supplier utama, supplier cadangan, dan provider code untuk API topup."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/vouchers/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Voucher
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {vouchers.length === 0 ? (
        <EmptyState
          title="Belum ada voucher"
          description="Tambahkan voucher product pertama untuk mulai membuat package nominal."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[90px_1.3fr_1fr_1fr_1fr_110px_160px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Image</div>
            <div>Voucher</div>
            <div>Game</div>
            <div>Primary</div>
            <div>Backup</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {vouchers.map((voucher) => (
              <div
                key={voucher.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[90px_1.3fr_1fr_1fr_1fr_110px_160px] xl:items-center"
              >
                <img
                  src={voucher.imageUrl}
                  alt={voucher.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{voucher.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    /{voucher.slug}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                    {voucher.description}
                  </p>
                </div>

                <div className="text-slate-400">
                  {getGameName(voucher.gameId)}
                </div>

                <div>
                  <p className="font-bold text-cyan-300">
                    {voucher.primarySupplier}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {voucher.primaryProviderCode}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-violet-300">
                    {voucher.backupSupplier}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {voucher.backupProviderCode}
                  </p>
                </div>

                <StatusBadge isActive={voucher.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/vouchers/${voucher.id}/packages`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-violet-300 hover:text-violet-300"
                    title="Packages"
                  >
                    <PackagePlus className="h-4 w-4" />
                  </Link>

                  <Link
                    to={`/admin/vouchers/${voucher.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(voucher.id)}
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