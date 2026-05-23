import { createBrowserRouter, Navigate } from "react-router-dom";
import { AdminProtectedRoute } from "../components/router/AdminProtectedRoute";
import { AdminAuthService } from "../services/AdminAuthService";
import { AdminDashboardLayout } from "../layouts/AdminDashboardLayout";
import { AdminLoginPage } from "../pages/auth/AdminLoginPage";
import { AdminDashboardPage } from "../pages/dashboard/AdminDashboardPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";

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
            element: (
              <PlaceholderPage
                title="Game Management"
                description="CRUD game, gambar game, banner game, status aktif, dan sort order."
              />
            ),
          },
          {
            path: "games/create",
            element: (
              <PlaceholderPage
                title="Create Game"
                description="Form tambah game baru."
              />
            ),
          },
          {
            path: "games/:gameId/edit",
            element: (
              <PlaceholderPage
                title="Edit Game"
                description="Form edit game."
              />
            ),
          },
          {
            path: "vouchers",
            element: (
              <PlaceholderPage
                title="Voucher Management"
                description="CRUD voucher product dan package nominal."
              />
            ),
          },
          {
            path: "vouchers/create",
            element: (
              <PlaceholderPage
                title="Create Voucher"
                description="Form tambah voucher product."
              />
            ),
          },
          {
            path: "vouchers/:voucherId/edit",
            element: (
              <PlaceholderPage
                title="Edit Voucher"
                description="Form edit voucher product."
              />
            ),
          },
          {
            path: "vouchers/:voucherId/packages",
            element: (
              <PlaceholderPage
                title="Voucher Packages"
                description="Kelola nominal, harga, VAT, point, dan provider package code."
              />
            ),
          },
          {
            path: "banners",
            element: (
              <PlaceholderPage
                title="Banner Management"
                description="CRUD banner homepage, promo, checkout, dan dashboard."
              />
            ),
          },
          {
            path: "promos",
            element: (
              <PlaceholderPage
                title="Promo Management"
                description="CRUD promo, kode voucher, diskon percentage/fixed, limit, dan periode."
              />
            ),
          },
          {
            path: "orders",
            element: (
              <PlaceholderPage
                title="Order Management"
                description="Kelola order, payment status, dan top up provider status."
              />
            ),
          },
          {
            path: "payment-methods",
            element: (
              <PlaceholderPage
                title="Payment Method Management"
                description="CRUD payment method, provider code, fee, dan active status."
              />
            ),
          },
          {
            path: "users",
            element: (
              <PlaceholderPage
                title="User Management"
                description="CRUD user customer, points, referral code, dan status akun."
              />
            ),
          },
          {
            path: "employees",
            element: (
              <PlaceholderPage
                title="Employee Management"
                description="CRUD employee/admin, role, dan status aktif."
              />
            ),
          },
          {
            path: "referrals",
            element: (
              <PlaceholderPage
                title="Referral Management"
                description="Lihat referral user, referral code, dan referred users."
              />
            ),
          },
          {
            path: "settings/tax",
            element: (
              <PlaceholderPage
                title="Tax / VAT Settings"
                description="Atur VAT global yang dipakai untuk harga voucher."
              />
            ),
          },
        ],
      },
    ],
  },
]);