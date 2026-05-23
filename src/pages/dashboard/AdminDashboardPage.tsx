import {
  CreditCard,
  Gift,
  Percent,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatCard } from "../../components/ui/StatCard";

const stats = [
  {
    id: "revenue",
    label: "Revenue Dummy",
    value: "Rp 12.450.000",
    helper: "Total revenue dari order completed",
    icon: Wallet,
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "128",
    helper: "Order dummy bulan ini",
    icon: ShoppingBag,
  },
  {
    id: "users",
    label: "Users",
    value: "1.240",
    helper: "Customer terdaftar",
    icon: Users,
  },
  {
    id: "vouchers",
    label: "Voucher Products",
    value: "36",
    helper: "Voucher aktif",
    icon: Gift,
  },
  {
    id: "promos",
    label: "Active Promos",
    value: "8",
    helper: "Promo berjalan",
    icon: Percent,
  },
  {
    id: "payments",
    label: "Payment Methods",
    value: "12",
    helper: "Metode pembayaran aktif",
    icon: CreditCard,
  },
];

export function AdminDashboardPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Dashboard"
        title="Admin Overview"
        description="Ringkasan awal admin panel. Data masih dummy dan nanti akan dihubungkan ke backend."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
            Recent Orders
          </p>

          <div className="mt-5 space-y-4">
            {["TRX-1001", "TRX-1002", "TRX-1003"].map((orderId, index) => (
              <div
                key={orderId}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div>
                  <p className="font-black text-white">{orderId}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Stellar Jade Pack • User #{index + 1}
                  </p>
                </div>

                <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-black text-cyan-300">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">
            Next Modules
          </p>

          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-400">
            <p>Part 3: Game management CRUD dummy.</p>
            <p>Part 4: Voucher product dan package management.</p>
            <p>Part 5: Harga, VAT, point reward, dan final price otomatis.</p>
            <p>Part 6: Promo, banner, payment, user, employee, referral.</p>
          </div>
        </div>
      </div>
    </div>
  );
}