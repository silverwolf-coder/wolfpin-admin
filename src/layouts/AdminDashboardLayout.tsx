import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { AdminSidebar } from "../components/layout/AdminSidebar";
import { AdminTopbar } from "../components/layout/AdminTopbar";

const mobileAdminMenus = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/admin",
  },
  {
    id: "games",
    label: "Games",
    href: "/admin/games",
  },
  {
    id: "vouchers",
    label: "Vouchers",
    href: "/admin/vouchers",
  },
  {
    id: "banners",
    label: "Banners",
    href: "/admin/banners",
  },
  {
    id: "promos",
    label: "Promos",
    href: "/admin/promos",
  },
  {
    id: "orders",
    label: "Orders",
    href: "/admin/orders",
  },
  {
    id: "transactions",
    label: "Transactions",
    href: "/admin/transactions",
  },
  {
    id: "payments",
    label: "Payments",
    href: "/admin/payment-methods",
  },
  {
    id: "users",
    label: "Users",
    href: "/admin/users",
  },
  {
    id: "employees",
    label: "Employees",
    href: "/admin/employees",
  },
  {
    id: "referrals",
    label: "Referrals",
    href: "/admin/referrals",
  },
  {
    id: "commissions",
    label: "Referral Commissions",
    href: "/admin/referrals/commissions",
  },
  {
    id: "point-settings",
    label: "Point Settings",
    href: "/admin/settings/points",
  },
  {
    id: "referral-settings",
    label: "Referral Settings",
    href: "/admin/settings/referrals",
  },
  {
    id: "settings",
    label: "Settings",
    href: "/admin/settings/tax",
  },
];

export function AdminDashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#070712] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#db277755,transparent_35%),radial-gradient(circle_at_top_right,#06b6d455,transparent_30%),linear-gradient(180deg,#070712,#0d1021)]" />

      <AdminSidebar />

      <section className="min-h-screen lg:pl-72">
        <AdminTopbar />

        <div className="border-b border-white/10 bg-[#080814]/80 px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-black text-white"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
            Admin Menu
          </button>

          {isMobileMenuOpen && (
            <nav className="mt-3 grid gap-2">
              {mobileAdminMenus.map((menu) => (
                <NavLink
                  key={menu.id}
                  to={menu.href}
                  end={menu.href === "/admin"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive
                      ? "border border-pink-300/30 bg-pink-400/10 text-pink-300"
                      : "border border-white/10 bg-white/[0.04] text-slate-300"
                    }`
                  }
                >
                  {menu.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <Outlet />
        </div>
      </section>
    </main>
  );
}