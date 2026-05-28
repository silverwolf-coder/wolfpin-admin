import {
  Boxes,
  CreditCard,
  Gift,
  Image,
  LayoutDashboard,
  Percent,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  UserCog,
  Coins,
  HandCoins,
  FileText,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const adminMenus = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    id: "games",
    label: "Games",
    href: "/admin/games",
    icon: Boxes,
  },
  {
    id: "vouchers",
    label: "Vouchers",
    href: "/admin/vouchers",
    icon: Gift,
  },
  {
    id: "banners",
    label: "Banners",
    href: "/admin/banners",
    icon: Image,
  },
  {
    id: "promos",
    label: "Promos",
    href: "/admin/promos",
    icon: Percent,
  },
  {
    id: "orders",
    label: "Orders",
    href: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    id: "transactions",
    label: "Transactions",
    href: "/admin/transactions",
    icon: FileText,
  },
  {
    id: "payments",
    label: "Payments",
    href: "/admin/payment-methods",
    icon: CreditCard,
  },
  {
    id: "users",
    label: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    id: "employees",
    label: "Employees",
    href: "/admin/employees",
    icon: UserCog,
  },
  {
    id: "referrals",
    label: "Referrals",
    href: "/admin/referrals",
    icon: Sparkles,
  },
  {
    id: "commissions",
    label: "Commissions",
    href: "/admin/referrals/commissions",
    icon: HandCoins,
  },
  {
    id: "points",
    label: "Point Settings",
    href: "/admin/settings/points",
    icon: Coins,
  },
  {
    id: "referral-settings",
    label: "Referral Settings",
    href: "/admin/settings/referrals",
    icon: Sparkles,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/admin/settings/tax",
    icon: Settings,
  },
];

export function AdminSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 border-r border-white/10 bg-[#050510] lg:block">
      <div className="flex h-full flex-col">
        <div className="border-b border-white/10 p-6">
          <a href="/admin" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-400 shadow-lg shadow-pink-500/30">
              <Sparkles className="h-6 w-6 text-white" />
            </div>

            <div>
              <h2 className="text-xl font-black tracking-wide text-white">
                WOLF<span className="text-pink-300">ADMIN</span>
              </h2>
              <p className="text-xs text-slate-500">control panel</p>
            </div>
          </a>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <p className="px-4 text-xs font-black uppercase tracking-[0.25em] text-pink-300">
            Main Menu
          </p>

          <nav className="mt-4 space-y-2">
            {adminMenus.map((menu) => {
              const Icon = menu.icon;

              return (
                <NavLink
                  key={menu.id}
                  to={menu.href}
                  end={menu.href === "/admin"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive
                      ? "border border-pink-300/30 bg-pink-400/10 text-pink-300 shadow-lg shadow-pink-950/20"
                      : "text-slate-400 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  {menu.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Data Mode
            </p>
            <p className="mt-2 text-sm font-bold text-white">Local Dummy</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Nanti repository akan diganti ke backend API.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}