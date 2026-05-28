import { OrderService } from "./OrderService";
import type { Order } from "../types/order.types";

export type TransactionReportMode = "daily" | "monthly";

export interface MonthlyTransactionGroup {
  monthKey: string;
  monthLabel: string;
  totalAmount: number;
  totalOrders: number;
  orders: Order[];
}

function getMonthKey(dateValue: string): string {
  const date = new Date(dateValue);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);

  return date.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}

function getDateOnly(dateValue: string): string {
  return new Date(dateValue).toISOString().slice(0, 10);
}

export class TransactionReportService {
  static getFilteredOrders(params: {
    mode: TransactionReportMode;
    selectedDate: string;
    selectedMonth: string;
  }): Order[] {
    const orders = OrderService.getOrders();

    if (params.mode === "daily") {
      return orders.filter((order) => getDateOnly(order.createdAt) === params.selectedDate);
    }

    return orders.filter((order) => getMonthKey(order.createdAt) === params.selectedMonth);
  }

  static groupOrdersByMonth(orders: Order[]): MonthlyTransactionGroup[] {
    const map = new Map<string, Order[]>();

    orders.forEach((order) => {
      const monthKey = getMonthKey(order.createdAt);
      const currentOrders = map.get(monthKey) ?? [];
      map.set(monthKey, [...currentOrders, order]);
    });

    return Array.from(map.entries())
      .map(([monthKey, monthOrders]) => ({
        monthKey,
        monthLabel: getMonthLabel(monthKey),
        totalAmount: monthOrders.reduce(
          (total, order) => total + order.totalAmount,
          0
        ),
        totalOrders: monthOrders.length,
        orders: monthOrders,
      }))
      .sort((a, b) => b.monthKey.localeCompare(a.monthKey));
  }

  static getAvailableMonths(): string[] {
    const orders = OrderService.getOrders();
    const monthKeys = Array.from(
      new Set(orders.map((order) => getMonthKey(order.createdAt)))
    );

    return monthKeys.sort((a, b) => b.localeCompare(a));
  }

  static getMonthLabel(monthKey: string): string {
    return getMonthLabel(monthKey);
  }
}