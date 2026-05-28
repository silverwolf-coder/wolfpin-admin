import type { PaymentGateway, TopupSupplier } from "./provider.types";

export type PaymentStatus =
  | "waiting_payment"
  | "paid"
  | "expired"
  | "cancelled"
  | "refunded";

export type FulfillmentStatus =
  | "not_started"
  | "processing"
  | "success"
  | "failed";

export type OrderStatus =
  | "pending_payment"
  | "processing_topup"
  | "completed"
  | "failed"
  | "cancelled";

export interface PaymentTransaction {
  id: string;
  orderId: string;

  gateway: PaymentGateway;
  providerReference: string;
  providerChannelCode: string;

  paymentUrl?: string;
  qrString?: string;
  virtualAccountNumber?: string;

  amount: number;
  status: PaymentStatus;

  rawResponse: string;
  expiredAt: string;
  paidAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface TopupTransaction {
  id: string;
  orderId: string;

  supplier: TopupSupplier;
  providerTransactionId: string;
  providerProductCode: string;
  providerPackageCode: string;

  gameUserId: string;
  serverId?: string;

  status: FulfillmentStatus;
  message: string;
  rawResponse: string;

  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;

  userId: string;
  customerName: string;
  customerEmail: string;

  gameId: string;
  gameName: string;

  voucherProductId: string;
  voucherProductName: string;

  voucherPackageId: string;
  voucherPackageName: string;

  gameUserId: string;
  serverId?: string;

  paymentMethodId: string;
  paymentMethodName: string;

  primarySupplier: TopupSupplier;
  backupSupplier: TopupSupplier;

  itemPrice: number;
  vatRate: number;
  vatAmount: number;
  paymentFee: number;
  discountAmount: number;
  totalAmount: number;

  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  orderStatus: OrderStatus;

  paymentTransaction?: PaymentTransaction;
  topupTransaction?: TopupTransaction;

  createdAt: string;
  updatedAt: string;
}