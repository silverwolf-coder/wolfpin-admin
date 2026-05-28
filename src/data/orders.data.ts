import type { Order } from "../types/order.types";

export const dummyOrders: Order[] = [
  {
    id: "order-001",
    orderNumber: "TRX-1001",

    userId: "user-001",
    customerName: "Silver Wolf",
    customerEmail: "silverwolf@wolfpin.dev",

    gameId: "game-hsr",
    gameName: "Honkai: Star Rail",

    voucherProductId: "voucher-stellar-jade",
    voucherProductName: "Stellar Jade",

    voucherPackageId: "package-stellar-300",
    voucherPackageName: "300 Stellar Jade",

    gameUserId: "801234567",
    serverId: "Asia",

    paymentMethodId: "payment-qris-tripay",
    paymentMethodName: "QRIS",

    primarySupplier: "DIGIFLAZZ",
    backupSupplier: "TOKOVOUCHER",

    itemPrice: 75000,
    vatRate: 11,
    vatAmount: 8250,
    paymentFee: 1000,
    discountAmount: 5000,
    totalAmount: 79250,

    paymentStatus: "paid",
    fulfillmentStatus: "success",
    orderStatus: "completed",

    paymentTransaction: {
      id: "payment-transaction-001",
      orderId: "order-001",

      gateway: "TRIPAY",
      providerReference: "TRIPAY-TRX-1001",
      providerChannelCode: "QRIS",

      paymentUrl: "https://dummy-payment.local/tripay/TRX-1001",
      qrString: "DUMMY-QRIS-TRX-1001",

      amount: 79250,
      status: "paid",

      rawResponse: JSON.stringify(
        {
          provider: "TRIPAY",
          status: "PAID",
          reference: "TRIPAY-TRX-1001",
        },
        null,
        2
      ),
      expiredAt: "2026-01-01T23:59:59.000Z",
      paidAt: "2026-01-01T10:15:00.000Z",

      createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-01-01T10:15:00.000Z",
    },

    topupTransaction: {
      id: "topup-transaction-001",
      orderId: "order-001",

      supplier: "DIGIFLAZZ",
      providerTransactionId: "DG-TRX-1001",
      providerProductCode: "HSR_STELLAR_JADE",
      providerPackageCode: "DG_HSR_300",

      gameUserId: "801234567",
      serverId: "Asia",

      status: "success",
      message: "Top up berhasil dikirim oleh Digiflazz.",
      rawResponse: JSON.stringify(
        {
          supplier: "DIGIFLAZZ",
          status: "SUCCESS",
          transactionId: "DG-TRX-1001",
        },
        null,
        2
      ),

      createdAt: "2026-01-01T10:16:00.000Z",
      updatedAt: "2026-01-01T10:17:00.000Z",
    },

    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:17:00.000Z",
  },
  {
    id: "order-002",
    orderNumber: "TRX-1002",

    userId: "user-002",
    customerName: "Kafka User",
    customerEmail: "kafka@wolfpin.dev",

    gameId: "game-mobile-legends",
    gameName: "Mobile Legends",

    voucherProductId: "voucher-diamond-ml",
    voucherProductName: "Mobile Legends Diamond",

    voucherPackageId: "package-ml-172",
    voucherPackageName: "172 Diamonds",

    gameUserId: "99887766",
    serverId: "2201",

    paymentMethodId: "payment-bca-va-duitku",
    paymentMethodName: "BCA Virtual Account",

    primarySupplier: "DIGIFLAZZ",
    backupSupplier: "TOKOVOUCHER",

    itemPrice: 39000,
    vatRate: 11,
    vatAmount: 4290,
    paymentFee: 3500,
    discountAmount: 0,
    totalAmount: 46790,

    paymentStatus: "waiting_payment",
    fulfillmentStatus: "not_started",
    orderStatus: "pending_payment",

    paymentTransaction: {
      id: "payment-transaction-002",
      orderId: "order-002",

      gateway: "DUITKU",
      providerReference: "DUITKU-TRX-1002",
      providerChannelCode: "BCA",

      paymentUrl: "https://dummy-payment.local/duitku/TRX-1002",
      virtualAccountNumber: "88081234567890",

      amount: 46790,
      status: "waiting_payment",

      rawResponse: JSON.stringify(
        {
          provider: "DUITKU",
          status: "WAITING_PAYMENT",
          reference: "DUITKU-TRX-1002",
          vaNumber: "88081234567890",
        },
        null,
        2
      ),
      expiredAt: "2026-01-02T23:59:59.000Z",

      createdAt: "2026-01-02T10:00:00.000Z",
      updatedAt: "2026-01-02T10:00:00.000Z",
    },

    createdAt: "2026-01-02T10:00:00.000Z",
    updatedAt: "2026-01-02T10:00:00.000Z",
  },
];