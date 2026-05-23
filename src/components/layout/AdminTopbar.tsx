import { LogOut, Shield, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../contexts/AdminAuthContext";

export function AdminTopbar() {
  const navigate = useNavigate();
  const { employee, logout } = useAdminAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080814]/90 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-5 lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-pink-300">
            Admin Control Panel
          </p>
          <h1 className="mt-1 text-xl font-black text-white">WolfPin Admin</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 md:flex">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pink-500 to-cyan-400">
              <User className="h-5 w-5 text-white" />
            </div>

            <div>
              <p className="text-sm font-black text-white">
                {employee?.name ?? "Admin"}
              </p>
              <p className="text-xs text-slate-400">
                {employee?.email ?? "admin@wolfpin.dev"}
              </p>
            </div>
          </div>

          <div className="hidden rounded-2xl border border-pink-300/20 bg-pink-300/10 px-4 py-3 text-sm font-black text-pink-200 md:flex md:items-center md:gap-2">
            <Shield className="h-4 w-4" />
            {employee?.role ?? "admin"}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-black text-slate-300 transition hover:border-pink-300 hover:bg-pink-400/10 hover:text-pink-300"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}