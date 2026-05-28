import { CheckCircle2, Clock, RotateCcw, XCircle, Zap } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FulfillmentStatusBadge } from "../../components/orders/FulfillmentStatusBadge";
import { OrderStatusBadge } from "../../components/orders/OrderStatusBadge";
import { PaymentStatusBadge } from "../../components/orders/PaymentStatusBadge";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { OrderService } from "../../services/OrderService";
import type { Order } from "../../types/order.types";
import { formatCurrency } from "../../utils/formatCurrency";

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/10 py-3 text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="text-right font-bold text-white">{value ?? "-"}</span>
    </div>
  );
}

export function OrderDetailPage() {
  const { orderId } = useParams();

  const [order, setOrder] = useState<Order | undefined>(() =>
    orderId ? OrderService.getOrderById(orderId) : undefined
  );

  function refreshOrder() {
    if (!orderId) {
      return;
    }

    setOrder(OrderService.getOrderById(orderId));
  }

  function runAction(action: () => void) {
    try {
      action();
      refreshOrder();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Action gagal.");
    }
  }

  if (!order || !orderId) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Order Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Order tidak ditemukan
        </h1>

        <Link to="/admin/orders" className="mt-6 inline-block">
          <Button>Kembali ke Orders</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Order Detail"
        title={order.orderNumber}
        description="Detail order, payment gateway transaction, supplier topup transaction, dan simulasi status."
        action={
          <Link to="/admin/orders">
            <Button variant="secondary">Back</Button>
          </Link>
        }
      />

      <div className="mb-8 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={() =>
            runAction(() => {
              OrderService.simulatePaymentPaid(order.id);
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Simulate Paid
          </span>
        </Button>

        <Button
          variant="secondary"
          onClick={() =>
            runAction(() => {
              OrderService.simulatePaymentExpired(order.id);
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Simulate Expired
          </span>
        </Button>

        <Button
          onClick={() =>
            runAction(() => {
              OrderService.simulateTopupSuccess(order.id);
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4" />
            TopUp Success
          </span>
        </Button>

        <Button
          variant="danger"
          onClick={() =>
            runAction(() => {
              OrderService.simulateTopupFailed(order.id);
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <XCircle className="h-4 w-4" />
            TopUp Failed
          </span>
        </Button>

        <Button
          variant="secondary"
          onClick={() =>
            runAction(() => {
              OrderService.simulateTopupFallbackSuccess(order.id);
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Fallback Success
          </span>
        </Button>
      </div>

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Payment Status
          </p>
          <div className="mt-3">
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            TopUp Status
          </p>
          <div className="mt-3">
            <FulfillmentStatusBadge status={order.fulfillmentStatus} />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Order Status
          </p>
          <div className="mt-3">
            <OrderStatusBadge status={order.orderStatus} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-black text-white">Customer</h2>

          <div className="mt-4">
            <DetailRow label="Name" value={order.customerName} />
            <DetailRow label="Email" value={order.customerEmail} />
            <DetailRow label="Game User ID" value={order.gameUserId} />
            <DetailRow label="Server ID" value={order.serverId} />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-black text-white">Product</h2>

          <div className="mt-4">
            <DetailRow label="Game" value={order.gameName} />
            <DetailRow label="Voucher" value={order.voucherProductName} />
            <DetailRow label="Package" value={order.voucherPackageName} />
            <DetailRow label="Primary Supplier" value={order.primarySupplier} />
            <DetailRow label="Backup Supplier" value={order.backupSupplier} />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-black text-white">Pricing</h2>

          <div className="mt-4">
            <DetailRow label="Item Price" value={formatCurrency(order.itemPrice)} />
            <DetailRow label="VAT Rate" value={`${order.vatRate}%`} />
            <DetailRow label="VAT Amount" value={formatCurrency(order.vatAmount)} />
            <DetailRow
              label="Payment Fee"
              value={formatCurrency(order.paymentFee)}
            />
            <DetailRow
              label="Discount"
              value={formatCurrency(order.discountAmount)}
            />
            <DetailRow
              label="Total"
              value={formatCurrency(order.totalAmount)}
            />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-black text-white">Payment Gateway</h2>

          <div className="mt-4">
            <DetailRow
              label="Gateway"
              value={order.paymentTransaction?.gateway}
            />
            <DetailRow
              label="Reference"
              value={order.paymentTransaction?.providerReference}
            />
            <DetailRow
              label="Channel Code"
              value={order.paymentTransaction?.providerChannelCode}
            />
            <DetailRow
              label="Payment URL"
              value={order.paymentTransaction?.paymentUrl}
            />
            <DetailRow
              label="VA Number"
              value={order.paymentTransaction?.virtualAccountNumber}
            />
            <DetailRow
              label="Expired At"
              value={
                order.paymentTransaction?.expiredAt
                  ? new Date(order.paymentTransaction.expiredAt).toLocaleString(
                      "id-ID"
                    )
                  : "-"
              }
            />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
          <h2 className="text-2xl font-black text-white">TopUp Supplier</h2>

          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div>
              <DetailRow
                label="Supplier"
                value={order.topupTransaction?.supplier}
              />
              <DetailRow
                label="Provider Transaction ID"
                value={order.topupTransaction?.providerTransactionId}
              />
              <DetailRow
                label="Provider Product Code"
                value={order.topupTransaction?.providerProductCode}
              />
              <DetailRow
                label="Provider Package Code"
                value={order.topupTransaction?.providerPackageCode}
              />
              <DetailRow
                label="Message"
                value={order.topupTransaction?.message}
              />
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                TopUp Raw Response
              </p>

              <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-black/40 p-4 text-xs leading-5 text-cyan-100">
                {order.topupTransaction?.rawResponse ?? "No topup response yet."}
              </pre>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
          <h2 className="text-2xl font-black text-white">
            Payment Raw Response
          </h2>

          <pre className="mt-4 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-black/40 p-4 text-xs leading-5 text-cyan-100">
            {order.paymentTransaction?.rawResponse ??
              "No payment response available."}
          </pre>
        </div>
      </div>
    </div>
  );
}