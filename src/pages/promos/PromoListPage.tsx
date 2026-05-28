import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { PromoService } from "../../services/PromoService";
import type { Promo } from "../../types/promo.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function PromoListPage() {
  const [promos, setPromos] = useState<Promo[]>(() => PromoService.getPromos());

  function refreshPromos() {
    setPromos(PromoService.getPromos());
  }

  function handleDelete(promoId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus promo ini?");

    if (!isConfirmed) {
      return;
    }

    PromoService.deletePromo(promoId);
    refreshPromos();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset promo ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setPromos(PromoService.resetPromos());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Promos"
        title="Promo Management"
        description="Kelola kode promo, diskon percentage/fixed, periode promo, usage limit, dan status aktif."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/promos/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Promo
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {promos.length === 0 ? (
        <EmptyState
          title="Belum ada promo"
          description="Tambahkan promo pertama untuk customer website."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Promo</div>
            <div>Code</div>
            <div>Discount</div>
            <div>Min Transaction</div>
            <div>Period</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {promos.map((promo) => (
              <div
                key={promo.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1.2fr_0.8fr_1fr_1fr_1fr_110px_120px] xl:items-center"
              >
                <div>
                  <p className="font-black text-white">{promo.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {promo.promoType}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                    {promo.description}
                  </p>
                </div>

                <div className="font-black text-cyan-300">{promo.code}</div>

                <div>
                  <p className="font-bold text-white">
                    {promo.discountType === "percentage"
                      ? `${promo.discountValue}%`
                      : formatCurrency(promo.discountValue)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Max: {formatCurrency(promo.maxDiscountAmount)}
                  </p>
                </div>

                <div className="font-bold text-white">
                  {formatCurrency(promo.minTransactionAmount)}
                </div>

                <div className="text-slate-400">
                  <p>{promo.startsAt}</p>
                  <p>{promo.endsAt}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Used {promo.usedCount}/{promo.usageLimit}
                  </p>
                </div>

                <StatusBadge isActive={promo.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/promos/${promo.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(promo.id)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-pink-300 transition hover:border-pink-300 hover:bg-pink-400/10"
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