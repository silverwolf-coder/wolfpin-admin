import { Eye, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { UserService } from "../../services/UserService";
import type { User } from "../../types/user.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function UserListPage() {
  const [users, setUsers] = useState<User[]>(() => UserService.getUsers());

  function refreshUsers() {
    setUsers(UserService.getUsers());
  }

  function handleDelete(userId: string) {
    const isConfirmed = confirm("Yakin ingin menghapus user ini?");

    if (!isConfirmed) {
      return;
    }

    UserService.deleteUser(userId);
    refreshUsers();
  }

  function handleReset() {
    const isConfirmed = confirm("Reset user ke dummy data awal?");

    if (!isConfirmed) {
      return;
    }

    setUsers(UserService.resetUsers());
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Users"
        title="User Management"
        description="Kelola customer user, points balance, referral code, status aktif, dan detail pembelian."
        action={
          <Button variant="secondary" onClick={handleReset}>
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset Users
            </span>
          </Button>
        }
      />

      {users.length === 0 ? (
        <EmptyState
          title="Belum ada user"
          description="User customer akan muncul di sini."
        />
      ) : (
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
          <div className="hidden grid-cols-[90px_1.3fr_1fr_1fr_1fr_110px_120px] border-b border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-black text-slate-300 xl:grid">
            <div>Avatar</div>
            <div>User</div>
            <div>Referral</div>
            <div>Points</div>
            <div>Total Spent</div>
            <div>Status</div>
            <div>Aksi</div>
          </div>

          <div className="divide-y divide-white/10">
            {users.map((user) => (
              <div
                key={user.id}
                className="grid gap-4 px-5 py-5 text-sm xl:grid-cols-[90px_1.3fr_1fr_1fr_1fr_110px_120px] xl:items-center"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />

                <div>
                  <p className="font-black text-white">{user.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{user.email}</p>
                  <p className="mt-1 text-xs text-slate-500">{user.phone}</p>
                </div>

                <div className="font-black text-cyan-300">
                  {user.referralCode}
                </div>

                <div className="font-bold text-violet-300">
                  {user.pointsBalance} pts
                </div>

                <div>
                  <p className="font-bold text-white">
                    {formatCurrency(user.totalSpent)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {user.totalOrders} orders
                  </p>
                </div>

                <StatusBadge isActive={user.isActive} />

                <div className="flex gap-2">
                  <Link
                    to={`/admin/users/${user.id}`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-pink-300 transition hover:border-pink-300 hover:bg-pink-400/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}