import { createBrowserRouter, Navigate } from "react-router-dom";
import { AdminProtectedRoute } from "../components/router/AdminProtectedRoute";
import { AdminAuthService } from "../services/AdminAuthService";
import { AdminDashboardLayout } from "../layouts/AdminDashboardLayout";
import { AdminLoginPage } from "../pages/auth/AdminLoginPage";
import { AdminDashboardPage } from "../pages/dashboard/AdminDashboardPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";
import { GameCreatePage } from "../pages/games/GameCreatePage";
import { GameEditPage } from "../pages/games/GameEditPage";
import { GameListPage } from "../pages/games/GameListPage";
import { VoucherCreatePage } from "../pages/vouchers/VoucherCreatePage";
import { VoucherEditPage } from "../pages/vouchers/VoucherEditPage";
import { VoucherListPage } from "../pages/vouchers/VoucherListPage";
import { VoucherPackagePage } from "../pages/vouchers/VoucherPackagePage";
import { PaymentMethodCreatePage } from "../pages/payments/PaymentMethodCreatePage";
import { PaymentMethodEditPage } from "../pages/payments/PaymentMethodEditPage";
import { PaymentMethodListPage } from "../pages/payments/PaymentMethodListPage";
import { BannerCreatePage } from "../pages/banners/BannerCreatePage";
import { BannerEditPage } from "../pages/banners/BannerEditPage";
import { BannerListPage } from "../pages/banners/BannerListPage";
import { PromoCreatePage } from "../pages/promos/PromoCreatePage";
import { PromoEditPage } from "../pages/promos/PromoEditPage";
import { PromoListPage } from "../pages/promos/PromoListPage";
import { EmployeeCreatePage } from "../pages/employees/EmployeeCreatePage";
import { EmployeeEditPage } from "../pages/employees/EmployeeEditPage";
import { EmployeeListPage } from "../pages/employees/EmployeeListPage";
import { UserDetailPage } from "../pages/users/UserDetailPage";
import { UserListPage } from "../pages/users/UserListPage";
import { ReferralCommissionPage } from "../pages/referrals/ReferralCommissionPage";
import { ReferralListPage } from "../pages/referrals/ReferralListPage";
import { PointSettingPage } from "../pages/settings/PointSettingPage";
import { ReferralSettingPage } from "../pages/settings/ReferralSettingPage";
import { TaxSettingPage } from "../pages/settings/TaxSettingPage";
import { OrderDetailPage } from "../pages/orders/OrderDetailPage";
import { OrderListPage } from "../pages/orders/OrderListPage";
import { TransactionReportPage } from "../pages/transactions/TransactionReportPage";

function PublicLoginRoute() {
  const isAuthenticated = AdminAuthService.isAuthenticated();

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <AdminLoginPage />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/admin" replace />,
  },
  {
    path: "/login",
    element: <PublicLoginRoute />,
  },
  {
    element: <AdminProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminDashboardLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
          {
            path: "games",
            element: <GameListPage />,
          },
          {
            path: "games/create",
            element: <GameCreatePage />,
          },
          {
            path: "games/:gameId/edit",
            element: <GameEditPage />,
          },
          {
            path: "vouchers",
            element: <VoucherListPage />,
          },
          {
            path: "vouchers/create",
            element: <VoucherCreatePage />,
          },
          {
            path: "vouchers/:voucherId/edit",
            element: <VoucherEditPage />,
          },
          {
            path: "vouchers/:voucherId/packages",
            element: <VoucherPackagePage />,
          },
          {
            path: "banners",
            element: <BannerListPage />,
          },
          {
            path: "banners/create",
            element: <BannerCreatePage />,
          },
          {
            path: "banners/:bannerId/edit",
            element: <BannerEditPage />,
          },
          {
            path: "promos",
            element: <PromoListPage />,
          },
          {
            path: "promos/create",
            element: <PromoCreatePage />,
          },
          {
            path: "promos/:promoId/edit",
            element: <PromoEditPage />,
          },
          {
            path: "orders",
            element: <OrderListPage />,
          },
          {
            path: "orders/:orderId",
            element: <OrderDetailPage />,
          },
          {
            path: "transactions",
            element: <TransactionReportPage />,
          },
          {
            path: "payment-methods",
            element: <PaymentMethodListPage />,
          },
          {
            path: "payment-methods/create",
            element: <PaymentMethodCreatePage />,
          },
          {
            path: "payment-methods/:paymentMethodId/edit",
            element: <PaymentMethodEditPage />,
          },
          {
            path: "users",
            element: <UserListPage />,
          },
          {
            path: "users/:userId",
            element: <UserDetailPage />,
          },
          {
            path: "employees",
            element: <EmployeeListPage />,
          },
          {
            path: "employees/create",
            element: <EmployeeCreatePage />,
          },
          {
            path: "employees/:employeeId/edit",
            element: <EmployeeEditPage />,
          },
          {
            path: "referrals",
            element: <ReferralListPage />,
          },
          {
            path: "referrals/commissions",
            element: <ReferralCommissionPage />,
          },
          {
            path: "settings/tax",
            element: <TaxSettingPage />,
          },
          {
            path: "settings/points",
            element: <PointSettingPage />,
          },
          {
            path: "settings/referrals",
            element: <ReferralSettingPage />,
          },
        ],
      },
    ],
  },
]);