import { dummyOrders } from "../data/orders.data";
import type { Order } from "../types/order.types";

const ORDER_STORAGE_KEY = "wolfpin_admin_orders";

export class OrderRepository {
  static getOrders(): Order[] {
    const storedOrders = localStorage.getItem(ORDER_STORAGE_KEY);

    if (!storedOrders) {
      this.seedOrders();
      return dummyOrders;
    }

    try {
      return JSON.parse(storedOrders) as Order[];
    } catch {
      this.seedOrders();
      return dummyOrders;
    }
  }

  static saveOrders(orders: Order[]): void {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
  }

  static seedOrders(): void {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(dummyOrders));
  }

  static resetOrders(): Order[] {
    this.seedOrders();
    return dummyOrders;
  }

  static getOrderById(orderId: string): Order | undefined {
    return this.getOrders().find((order) => order.id === orderId);
  }

  static updateOrder(orderId: string, updatedOrder: Order): Order {
    const orders = this.getOrders();

    const nextOrders = orders.map((order) => {
      if (order.id !== orderId) {
        return order;
      }

      return updatedOrder;
    });

    this.saveOrders(nextOrders);

    return updatedOrder;
  }
}