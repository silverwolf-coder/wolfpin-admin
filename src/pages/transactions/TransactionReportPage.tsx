import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { OrderStatusBadge } from "../../components/orders/OrderStatusBadge";
import { PaymentStatusBadge } from "../../components/orders/PaymentStatusBadge";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import {
  TransactionReportService,
  type TransactionReportMode,
} from "../../services/TransactionReportService";
import type { Order } from "../../types/order.types";
import { formatCurrency } from "../../utils/formatCurrency";

const pageSize = 5;

function todayDateValue(): string {
  return new Date().toISOString().slice(0, 10);
}

function currentMonthValue(): string {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function TransactionTable({
  orders,
  page,
  onPageChange,
}: {
  orders: Order[];
  page: number;
  onPageChange: (page: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(orders.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const visibleOrders = orders.slice(startIndex, startIndex + pageSize);

  return (
    <div>
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
        <div className="hidden grid-cols-[1fr_1.2fr_1.2fr_1fr_1fr_100px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
          <div>Order</div>
          <div>Customer</div>
          <div>Product</div>
          <div>Total</div>
          <div>Status</div>
          <div>Detail</div>
        </div>

        <div className="divide-y divide-white/10">
          {visibleOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              Tidak ada transaksi pada periode ini.
            </div>
          ) : (
            visibleOrders.map((order) => (
              <div
                key={order.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[1fr_1.2fr_1.2fr_1fr_1fr_100px] xl:items-center"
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
                </div>

                <div className="font-black text-white">
                  {formatCurrency(order.totalAmount)}
                </div>

                <div className="space-y-2">
                  <PaymentStatusBadge status={order.paymentStatus} />
                  <div>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                </div>

                <Link
                  to={`/admin/orders/${order.id}`}
                  className="rounded-xl border border-white/10 px-3 py-2 text-center text-xs font-black text-cyan-300 transition hover:border-cyan-300 hover:bg-cyan-300/10"
                >
                  Detail
                </Link>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">
          Page {page} dari {totalPages} • {orders.length} transaksi
        </p>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <span className="inline-flex items-center gap-2">
              <ChevronLeft className="h-4 w-4" />
              Prev
            </span>
          </Button>

          <Button
            variant="secondary"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <span className="inline-flex items-center gap-2">
              Next
              <ChevronRight className="h-4 w-4" />
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function TransactionReportPage() {
  const [mode, setMode] = useState<TransactionReportMode>("monthly");
  const [selectedDate, setSelectedDate] = useState(todayDateValue());
  const [selectedMonth, setSelectedMonth] = useState(currentMonthValue());
  const [pageByMonth, setPageByMonth] = useState<Record<string, number>>({});

  const availableMonths = TransactionReportService.getAvailableMonths();

  const filteredOrders = useMemo(() => {
    return TransactionReportService.getFilteredOrders({
      mode,
      selectedDate,
      selectedMonth,
    });
  }, [mode, selectedDate, selectedMonth]);

  const monthlyGroups = useMemo(() => {
    if (mode === "daily") {
      return TransactionReportService.groupOrdersByMonth(filteredOrders);
    }

    return TransactionReportService.groupOrdersByMonth(filteredOrders);
  }, [filteredOrders, mode]);

  const totalAmount = filteredOrders.reduce(
    (total, order) => total + order.totalAmount,
    0
  );

  function getPage(monthKey: string): number {
    return pageByMonth[monthKey] ?? 1;
  }

  function setMonthPage(monthKey: string, page: number) {
    setPageByMonth((current) => ({
      ...current,
      [monthKey]: page,
    }));
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Transaction Report"
        title="Laporan Transaksi Harian & Bulanan"
        description="Transaksi bisa difilter harian atau bulanan. Tabel dipisahkan per bulan dan setiap bulan punya paging sendiri."
      />

      <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr_1fr]">
          <div>
            <label className="mb-2 block text-sm font-bold text-white">
              Mode Report
            </label>

            <select
              value={mode}
              onChange={(event) =>
                setMode(event.target.value as TransactionReportMode)
              }
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
            >
              <option value="daily">Harian</option>
              <option value="monthly">Bulanan</option>
            </select>
          </div>

          {mode === "daily" ? (
            <div>
              <label className="mb-2 block text-sm font-bold text-white">
                Pilih Tanggal
              </label>

              <input
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
              />
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-sm font-bold text-white">
                Pilih Bulan
              </label>

              <select
                value={selectedMonth}
                onChange={(event) => setSelectedMonth(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
              >
                {availableMonths.map((monthKey) => (
                  <option key={monthKey} value={monthKey}>
                    {TransactionReportService.getMonthLabel(monthKey)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Total Periode
            </p>
            <p className="mt-2 text-2xl font-black text-white">
              {formatCurrency(totalAmount)}
            </p>
            <p className="mt-1 text-xs text-cyan-100">
              {filteredOrders.length} transaksi
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {monthlyGroups.length === 0 ? (
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center text-slate-400">
            Tidak ada transaksi untuk filter ini.
          </div>
        ) : (
          monthlyGroups.map((group) => (
            <section key={group.monthKey}>
              <div className="mb-4 flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
                    Monthly Table
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-white">
                    {group.monthLabel}
                  </h2>
                </div>

                <div className="text-sm text-slate-400">
                  <span className="font-black text-cyan-300">
                    {formatCurrency(group.totalAmount)}
                  </span>{" "}
                  • {group.totalOrders} transaksi
                </div>
              </div>

              <TransactionTable
                orders={group.orders}
                page={getPage(group.monthKey)}
                onPageChange={(page) => setMonthPage(group.monthKey, page)}
              />
            </section>
          ))
        )}
      </div>
    </div>
  );
}