import { Edit, PlusCircle, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { PaymentMethodService } from "../../services/PaymentMethodService";
import type { PaymentMethod } from "../../types/payment.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function PaymentMethodListPage() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(() =>
    PaymentMethodService.getPaymentMethods()
  );

  function refreshPaymentMethods() {
    setPaymentMethods(PaymentMethodService.getPaymentMethods());
  }

  function handleDelete(paymentMethodId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus payment method ini?");

    if (!isConfirmed) {
      return;
    }

    PaymentMethodService.deletePaymentMethod(paymentMethodId);
    refreshPaymentMethods();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset payment method ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setPaymentMethods(PaymentMethodService.resetPaymentMethods());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Payments"
        title="Payment Method Management"
        description="Kelola payment method, gateway Tripay/Duitku, channel code, fee, dan status aktif untuk checkout."
        action={
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleReset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </span>
            </Button>

            <Link to="/admin/payment-methods/create">
              <Button>
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Create Payment
                </span>
              </Button>
            </Link>
          </div>
        }
      />

      {paymentMethods.length === 0 ? (
        <EmptyState
          title="Belum ada payment method"
          description="Tambahkan metode pembayaran pertama untuk checkout customer."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[90px_1.2fr_1fr_1fr_1fr_1fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Icon</div>
            <div>Name</div>
            <div>Category</div>
            <div>Gateway</div>
            <div>Channel</div>
            <div>Fee</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {paymentMethods.map((paymentMethod) => (
              <div
                key={paymentMethod.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[90px_1.2fr_1fr_1fr_1fr_1fr_110px_120px] xl:items-center"
              >
                <img
                  src={paymentMethod.iconUrl}
                  alt={paymentMethod.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{paymentMethod.name}</p>

                  {paymentMethod.isRecommended && (
                    <span className="mt-2 inline-flex rounded-full bg-violet-300/10 px-3 py-1 text-xs font-black text-violet-300">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="text-slate-400">{paymentMethod.category}</div>

                <div
                  className={
                    paymentMethod.gateway === "TRIPAY"
                      ? "font-black text-cyan-300"
                      : "font-black text-pink-300"
                  }
                >
                  {paymentMethod.gateway}
                </div>

                <div className="font-bold text-white">
                  {paymentMethod.providerChannelCode}
                </div>

                <div>
                  <p className="font-bold text-white">
                    {paymentMethod.feeType === "fixed"
                      ? formatCurrency(paymentMethod.feeValue)
                      : `${paymentMethod.feeValue}%`}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {paymentMethod.feeType}
                  </p>
                </div>

                <StatusBadge isActive={paymentMethod.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/payment-methods/${paymentMethod.id}/edit`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(paymentMethod.id)}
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