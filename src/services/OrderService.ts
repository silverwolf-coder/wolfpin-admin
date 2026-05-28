import { OrderRepository } from "../repositories/OrderRepository";
import type {
  FulfillmentStatus,
  Order,
  OrderStatus,
  PaymentStatus,
  TopupTransaction,
} from "../types/order.types";

function getNow(): string {
  return new Date().toISOString();
}

function resolveOrderStatus(
  paymentStatus: PaymentStatus,
  fulfillmentStatus: FulfillmentStatus
): OrderStatus {
  if (paymentStatus === "expired" || paymentStatus === "cancelled") {
    return "cancelled";
  }

  if (paymentStatus === "waiting_payment") {
    return "pending_payment";
  }

  if (paymentStatus === "paid" && fulfillmentStatus === "success") {
    return "completed";
  }

  if (paymentStatus === "paid" && fulfillmentStatus === "failed") {
    return "failed";
  }

  if (paymentStatus === "paid") {
    return "processing_topup";
  }

  return "pending_payment";
}

export class OrderService {
  static getOrders(): Order[] {
    return OrderRepository.getOrders().sort(
      (firstOrder, secondOrder) =>
        new Date(secondOrder.createdAt).getTime() -
        new Date(firstOrder.createdAt).getTime()
    );
  }

  static getOrderById(orderId: string): Order | undefined {
    return OrderRepository.getOrderById(orderId);
  }

  static resetOrders(): Order[] {
    return OrderRepository.resetOrders();
  }

  static getTotalRevenue(): number {
    return this.getOrders()
      .filter((order) => order.orderStatus === "completed")
      .reduce((total, order) => total + order.totalAmount, 0);
  }

  static getPendingOrdersCount(): number {
    return this.getOrders().filter(
      (order) =>
        order.orderStatus === "pending_payment" ||
        order.orderStatus === "processing_topup"
    ).length;
  }

  static getCompletedOrdersCount(): number {
    return this.getOrders().filter((order) => order.orderStatus === "completed")
      .length;
  }

  static simulatePaymentPaid(orderId: string): Order {
    const order = OrderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error("Order tidak ditemukan.");
    }

    const now = getNow();

    const paymentStatus: PaymentStatus = "paid";
    const fulfillmentStatus: FulfillmentStatus = "processing";

    const updatedOrder: Order = {
      ...order,
      paymentStatus,
      fulfillmentStatus,
      orderStatus: resolveOrderStatus(paymentStatus, fulfillmentStatus),
      paymentTransaction: order.paymentTransaction
        ? {
            ...order.paymentTransaction,
            status: "paid",
            paidAt: now,
            rawResponse: JSON.stringify(
              {
                gateway: order.paymentTransaction.gateway,
                event: "PAYMENT_PAID_WEBHOOK_SIMULATION",
                reference: order.paymentTransaction.providerReference,
                status: "PAID",
              },
              null,
              2
            ),
            updatedAt: now,
          }
        : undefined,
      updatedAt: now,
    };

    return OrderRepository.updateOrder(orderId, updatedOrder);
  }

  static simulatePaymentExpired(orderId: string): Order {
    const order = OrderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error("Order tidak ditemukan.");
    }

    const now = getNow();

    const paymentStatus: PaymentStatus = "expired";
    const fulfillmentStatus: FulfillmentStatus = order.fulfillmentStatus;

    const updatedOrder: Order = {
      ...order,
      paymentStatus,
      fulfillmentStatus,
      orderStatus: resolveOrderStatus(paymentStatus, fulfillmentStatus),
      paymentTransaction: order.paymentTransaction
        ? {
            ...order.paymentTransaction,
            status: "expired",
            rawResponse: JSON.stringify(
              {
                gateway: order.paymentTransaction.gateway,
                event: "PAYMENT_EXPIRED_SIMULATION",
                reference: order.paymentTransaction.providerReference,
                status: "EXPIRED",
              },
              null,
              2
            ),
            updatedAt: now,
          }
        : undefined,
      updatedAt: now,
    };

    return OrderRepository.updateOrder(orderId, updatedOrder);
  }

  static simulateTopupSuccess(orderId: string): Order {
    const order = OrderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error("Order tidak ditemukan.");
    }

    if (order.paymentStatus !== "paid") {
      throw new Error("Top up hanya bisa diproses setelah payment paid.");
    }

    const now = getNow();

    const topupTransaction: TopupTransaction = {
      id: order.topupTransaction?.id ?? `topup-${Date.now()}`,
      orderId: order.id,

      supplier: order.primarySupplier,
      providerTransactionId:
        order.topupTransaction?.providerTransactionId ??
        `${order.primarySupplier}-${order.orderNumber}`,
      providerProductCode: order.voucherProductId,
      providerPackageCode: order.voucherPackageId,

      gameUserId: order.gameUserId,
      serverId: order.serverId,

      status: "success",
      message: `Top up sukses via ${order.primarySupplier}.`,
      rawResponse: JSON.stringify(
        {
          supplier: order.primarySupplier,
          event: "TOPUP_SUCCESS_SIMULATION",
          status: "SUCCESS",
          orderNumber: order.orderNumber,
        },
        null,
        2
      ),

      createdAt: order.topupTransaction?.createdAt ?? now,
      updatedAt: now,
    };

    const paymentStatus: PaymentStatus = "paid";
    const fulfillmentStatus: FulfillmentStatus = "success";

    const updatedOrder: Order = {
      ...order,
      paymentStatus,
      fulfillmentStatus,
      orderStatus: resolveOrderStatus(paymentStatus, fulfillmentStatus),
      topupTransaction,
      updatedAt: now,
    };

    return OrderRepository.updateOrder(orderId, updatedOrder);
  }

  static simulateTopupFailed(orderId: string): Order {
    const order = OrderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error("Order tidak ditemukan.");
    }

    if (order.paymentStatus !== "paid") {
      throw new Error("Top up hanya bisa diproses setelah payment paid.");
    }

    const now = getNow();

    const topupTransaction: TopupTransaction = {
      id: order.topupTransaction?.id ?? `topup-${Date.now()}`,
      orderId: order.id,

      supplier: order.primarySupplier,
      providerTransactionId:
        order.topupTransaction?.providerTransactionId ??
        `${order.primarySupplier}-${order.orderNumber}`,
      providerProductCode: order.voucherProductId,
      providerPackageCode: order.voucherPackageId,

      gameUserId: order.gameUserId,
      serverId: order.serverId,

      status: "failed",
      message: `Top up gagal via ${order.primarySupplier}. Bisa fallback ke ${order.backupSupplier} di backend nanti.`,
      rawResponse: JSON.stringify(
        {
          supplier: order.primarySupplier,
          event: "TOPUP_FAILED_SIMULATION",
          status: "FAILED",
          fallbackSupplier: order.backupSupplier,
          orderNumber: order.orderNumber,
        },
        null,
        2
      ),

      createdAt: order.topupTransaction?.createdAt ?? now,
      updatedAt: now,
    };

    const paymentStatus: PaymentStatus = "paid";
    const fulfillmentStatus: FulfillmentStatus = "failed";

    const updatedOrder: Order = {
      ...order,
      paymentStatus,
      fulfillmentStatus,
      orderStatus: resolveOrderStatus(paymentStatus, fulfillmentStatus),
      topupTransaction,
      updatedAt: now,
    };

    return OrderRepository.updateOrder(orderId, updatedOrder);
  }

  static simulateTopupFallbackSuccess(orderId: string): Order {
    const order = OrderRepository.getOrderById(orderId);

    if (!order) {
      throw new Error("Order tidak ditemukan.");
    }

    if (order.paymentStatus !== "paid") {
      throw new Error("Fallback top up hanya bisa setelah payment paid.");
    }

    const now = getNow();

    const topupTransaction: TopupTransaction = {
      id: order.topupTransaction?.id ?? `topup-${Date.now()}`,
      orderId: order.id,

      supplier: order.backupSupplier,
      providerTransactionId: `${order.backupSupplier}-${order.orderNumber}`,
      providerProductCode: order.voucherProductId,
      providerPackageCode: order.voucherPackageId,

      gameUserId: order.gameUserId,
      serverId: order.serverId,

      status: "success",
      message: `Top up sukses via backup supplier ${order.backupSupplier}.`,
      rawResponse: JSON.stringify(
        {
          supplier: order.backupSupplier,
          event: "TOPUP_FALLBACK_SUCCESS_SIMULATION",
          status: "SUCCESS",
          orderNumber: order.orderNumber,
        },
        null,
        2
      ),

      createdAt: order.topupTransaction?.createdAt ?? now,
      updatedAt: now,
    };

    const paymentStatus: PaymentStatus = "paid";
    const fulfillmentStatus: FulfillmentStatus = "success";

    const updatedOrder: Order = {
      ...order,
      paymentStatus,
      fulfillmentStatus,
      orderStatus: resolveOrderStatus(paymentStatus, fulfillmentStatus),
      topupTransaction,
      updatedAt: now,
    };

    return OrderRepository.updateOrder(orderId, updatedOrder);
  }
}