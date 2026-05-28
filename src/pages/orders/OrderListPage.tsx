import { Eye, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FulfillmentStatusBadge } from "../../components/orders/FulfillmentStatusBadge";
import { OrderStatusBadge } from "../../components/orders/OrderStatusBadge";
import { PaymentStatusBadge } from "../../components/orders/PaymentStatusBadge";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { OrderService } from "../../services/OrderService";
import type { Order } from "../../types/order.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function OrderListPage() {
  const [orders, setOrders] = useState<Order[]>(() => OrderService.getOrders());

  function handleReset() {
    const isConfirmed = confirm("Reset order ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setOrders(OrderService.resetOrders());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Orders"
        title="Order Management"
        description="Kelola order, status payment gateway, status top up supplier, dan simulasi webhook/topup."
        action={
          <Button variant="secondary" onClick={handleReset}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset Orders
            </span>
          </Button>
        }
      />

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Revenue Completed
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(OrderService.getTotalRevenue())}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Completed Orders
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            {OrderService.getCompletedOrdersCount()}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Pending / Processing
          </p>
          <p className="mt-2 text-2xl font-black text-yellow-300">
            {OrderService.getPendingOrdersCount()}
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="Belum ada order"
          description="Order customer akan muncul di halaman ini."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[1fr_1.2fr_1.2fr_1fr_1fr_1fr_100px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Order</div>
            <div>Customer</div>
            <div>Product</div>
            <div>Total</div>
            <div>Payment</div>
            <div>Order Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {orders.map((order) => (
              <div
                key={order.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1fr_1.2fr_1.2fr_1fr_1fr_1fr_100px] xl:items-center"
              >
                <div>
                  <p className="font-black text-cyan-300">
                    {order.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-white">{order.customerName}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {order.customerEmail}
                  </p>
                </div>

                <div>
                  <p className="font-bold text-white">
                    {order.voucherProductName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {order.voucherPackageName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {order.gameName}
                  </p>
                </div>

                <div className="font-black text-white">
                  {formatCurrency(order.totalAmount)}
                </div>

                <div className="space-y-2">
                  <PaymentStatusBadge status={order.paymentStatus} />
                  <div>
                    <FulfillmentStatusBadge status={order.fulfillmentStatus} />
                  </div>
                </div>

                <OrderStatusBadge status={order.orderStatus} />

                <Link
                  to={`/admin/orders/${order.id}`}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                >
                  <Eye className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}