import { Shield, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface AdminAuthLayoutProps {
  children: ReactNode;
}

export function AdminAuthLayout({ children }: AdminAuthLayoutProps) {
  return (
    <main className="min-h-screen bg-[#070712] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#db277755,transparent_35%),radial-gradient(circle_at_top_right,#06b6d455,transparent_30%),linear-gradient(180deg,#070712,#0d1021)]" />

      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1fr_480px] lg:px-8">
        <div className="hidden lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-400 shadow-lg shadow-pink-500/30">
              <Sparkles className="h-7 w-7 text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-wide">
                WOLF<span className="text-pink-300">ADMIN</span>
              </h1>
              <p className="text-sm text-slate-400">control panel</p>
            </div>
          </div>

          <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
            Employee Access Only
          </p>

          <h2 className="mt-4 max-w-2xl text-5xl font-black leading-tight">
            Admin panel khusus employee untuk mengatur{" "}
            <span className="bg-gradient-to-r from-pink-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              voucher, promo, user, dan payment
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
            User/customer biasa tidak bisa login ke admin panel. Admin panel ini
            memakai auth employee terpisah dari website customer.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 md:p-8">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-400">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-wide">
                WOLF<span className="text-pink-300">ADMIN</span>
              </h1>
              <p className="text-xs text-slate-400">control panel</p>
            </div>
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-300/20 bg-pink-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-pink-200">
            <Shield className="h-4 w-4" />
            Admin Login
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}