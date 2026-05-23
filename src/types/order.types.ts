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

  itemPrice: number;
  vatRate: number;
  vatAmount: number;
  paymentFee: number;
  discountAmount: number;
  totalAmount: number;

  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  orderStatus: OrderStatus;

  createdAt: string;
  updatedAt: string;
}