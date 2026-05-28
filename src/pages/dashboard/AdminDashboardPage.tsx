import {
  CreditCard,
  Gift,
  HandCoins,
  Percent,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import { OrderStatusBadge } from "../../components/orders/OrderStatusBadge";
import { PaymentStatusBadge } from "../../components/orders/PaymentStatusBadge";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatCard } from "../../components/ui/StatCard";
import { AdminDashboardService } from "../../services/AdminDashboardService";
import { formatCurrency } from "../../utils/formatCurrency";

export function AdminDashboardPage() {
  const summary = AdminDashboardService.getDashboardSummary();

  const stats = [
    {
      id: "revenue",
      label: "Revenue Completed",
      value: formatCurrency(summary.totalRevenue),
      helper: "Order completed",
      icon: Wallet,
    },
    {
      id: "orders",
      label: "Total Orders",
      value: summary.totalOrders.toString(),
      helper: `${summary.completedOrders} completed`,
      icon: ShoppingBag,
    },
    {
      id: "users",
      label: "Users",
      value: summary.totalUsers.toString(),
      helper: "Customer terdaftar",
      icon: Users,
    },
    {
      id: "vouchers",
      label: "Voucher Products",
      value: summary.totalVouchers.toString(),
      helper: "Voucher dummy",
      icon: Gift,
    },
    {
      id: "promos",
      label: "Active Promos",
      value: summary.totalPromos.toString(),
      helper: "Promo dummy",
      icon: Percent,
    },
    {
      id: "payments",
      label: "Payment Methods",
      value: summary.totalPaymentMethods.toString(),
      helper: "Tripay / Duitku ready",
      icon: CreditCard,
    },
    {
      id: "referral",
      label: "Referral Balance",
      value: formatCurrency(summary.totalReferralBalance),
      helper: "Total saldo referral user",
      icon: HandCoins,
    },
  ];

  return (
    <div>
      <SectionHeader
        eyebrow="Dashboard"
        title="Admin Overview"
        description="Dashboard membaca data dari service dummy: order, user, voucher, promo, payment, dan referral balance."
        action={
          <Link to="/admin/transactions">
            <Button>Lihat Transaction Report</Button>
          </Link>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.id}
            label={item.label}
            value={item.value}
            helper={item.helper}
            icon={item.icon}
          />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
                Recent Orders
              </p>
              <h2 className="mt-2 text-2xl font-black text-white">
                Transaksi Terbaru
              </h2>
            </div>

            <Link to="/admin/orders">
              <Button variant="secondary">All Orders</Button>
            </Link>
          </div>

          <div className="space-y-4">
            {summary.recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 md:flex-row md:items-center"
              >
                <div>
                  <p className="font-black text-cyan-300">
                    {order.orderNumber}
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {order.customerName} • {order.voucherPackageName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <PaymentStatusBadge status={order.paymentStatus} />
                  <OrderStatusBadge status={order.orderStatus} />
                  <p className="font-black text-white">
                    {formatCurrency(order.totalAmount)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">
            Status Summary
          </p>

          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-slate-400">Waiting Payment</p>
              <p className="mt-2 text-3xl font-black text-yellow-300">
                {summary.waitingPaymentCount}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-slate-400">Processing TopUp</p>
              <p className="mt-2 text-3xl font-black text-violet-300">
                {summary.processingTopupCount}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-slate-400">Pending Orders</p>
              <p className="mt-2 text-3xl font-black text-pink-300">
                {summary.pendingOrders}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}