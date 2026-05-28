import { OrderService } from "./OrderService";
import { PaymentMethodService } from "./PaymentMethodService";
import { PromoService } from "./PromoService";
import { UserService } from "./UserService";
import { VoucherService } from "./VoucherService";

export class AdminDashboardService {
  static getDashboardSummary() {
    const orders = OrderService.getOrders();
    const users = UserService.getUsers();
    const vouchers = VoucherService.getVouchers();
    const paymentMethods = PaymentMethodService.getPaymentMethods();
    const promos = PromoService.getPromos();

    const totalReferralBalance = users.reduce(
      (total, user) => total + user.referralBalance,
      0
    );

    const waitingPaymentCount = orders.filter(
      (order) => order.paymentStatus === "waiting_payment"
    ).length;

    const processingTopupCount = orders.filter(
      (order) => order.fulfillmentStatus === "processing"
    ).length;

    return {
      totalRevenue: OrderService.getTotalRevenue(),
      totalOrders: orders.length,
      completedOrders: OrderService.getCompletedOrdersCount(),
      pendingOrders: OrderService.getPendingOrdersCount(),
      totalUsers: users.length,
      totalVouchers: vouchers.length,
      totalPaymentMethods: paymentMethods.length,
      totalPromos: promos.length,
      totalReferralBalance,
      waitingPaymentCount,
      processingTopupCount,
      recentOrders: orders.slice(0, 5),
    };
  }
}