import { Copy, HandCoins } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { UserForm } from "../../components/users/UserForm";
import { Button } from "../../components/ui/Button";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { UserService } from "../../services/UserService";
import type {
  User,
  UserForm as UserFormType,
  UserValidationResult,
} from "../../types/user.types";
import { formatCurrency } from "../../utils/formatCurrency";

export function UserDetailPage() {
  const { userId } = useParams();

  const [user, setUser] = useState<User | undefined>(() =>
    userId ? UserService.getUserById(userId) : undefined
  );

  const [form, setForm] = useState<UserFormType>(() => ({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    avatarUrl: user?.avatarUrl ?? "",
    pointsBalance: user?.pointsBalance ?? 0,
    referralBalance: user?.referralBalance ?? 0,
    isActive: user?.isActive ?? true,
  }));

  const [errors, setErrors] = useState<UserValidationResult["errors"]>({});
  const [copied, setCopied] = useState(false);

  const referralUsers = user ? UserService.getReferralUsers(user.id) : [];

  function refreshUser() {
    if (!userId) {
      return;
    }

    const latestUser = UserService.getUserById(userId);
    setUser(latestUser);

    if (latestUser) {
      setForm({
        name: latestUser.name,
        email: latestUser.email,
        phone: latestUser.phone,
        avatarUrl: latestUser.avatarUrl,
        pointsBalance: latestUser.pointsBalance,
        referralBalance: latestUser.referralBalance,
        isActive: latestUser.isActive,
      });
    }
  }

  function handleChange(
    field: keyof UserFormType,
    value: string | number | boolean
  ) {
    setForm((previousForm) => ({
      ...previousForm,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit() {
    if (!userId) {
      return;
    }

    const validation = UserService.validateUserForm(form, userId);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    UserService.updateUser(userId, form);
    refreshUser();
    alert("User berhasil diupdate.");
  }

  function handleWithdrawReferral() {
    if (!userId) {
      return;
    }

    const isConfirmed = confirm(
      "Proses pencairan saldo referral user ini? Saldo referral akan menjadi 0."
    );

    if (!isConfirmed) {
      return;
    }

    try {
      UserService.withdrawReferralBalance(userId);
      refreshUser();
      alert("Saldo referral berhasil dicairkan dan menjadi 0.");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Gagal mencairkan referral.");
    }
  }

  async function handleCopyReferralCode() {
    if (!user) {
      return;
    }

    await navigator.clipboard.writeText(user.referralCode);
    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  }

  if (!user) {
    return (
      <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          User Not Found
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          User tidak ditemukan
        </h1>

        <Link to="/admin/users" className="mt-6 inline-block">
          <Button>Kembali ke Users</Button>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="User Detail"
        title={user.name}
        description="Kelola data customer, status akun, point, referral code, dan saldo referral."
        action={
          <Link to="/admin/users">
            <Button variant="secondary">Back</Button>
          </Link>
        }
      />

      <div className="mb-8 grid gap-5 md:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Points
          </p>
          <p className="mt-2 text-3xl font-black text-violet-300">
            {user.pointsBalance}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Referral Balance
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-300">
            {formatCurrency(user.referralBalance)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Total Withdrawn
          </p>
          <p className="mt-2 text-2xl font-black text-pink-300">
            {formatCurrency(user.totalReferralWithdrawn)}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Status
          </p>
          <div className="mt-3">
            <StatusBadge isActive={user.isActive} />
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">
          Referral Code & Balance
        </p>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-2xl font-black text-white">
            {user.referralCode}
          </div>

          <Button variant="secondary" onClick={handleCopyReferralCode}>
            <span className="inline-flex items-center gap-2">
              <Copy className="h-4 w-4" />
              {copied ? "Copied" : "Copy Code"}
            </span>
          </Button>

          <Button variant="danger" onClick={handleWithdrawReferral}>
            <span className="inline-flex items-center gap-2">
              <HandCoins className="h-4 w-4" />
              Cairkan Referral
            </span>
          </Button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs text-slate-500">Saldo bisa dicairkan</p>
            <p className="mt-1 text-xl font-black text-cyan-300">
              {formatCurrency(user.referralBalance)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs text-slate-500">Total referral earned</p>
            <p className="mt-1 text-xl font-black text-white">
              {formatCurrency(user.totalReferralEarned)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs text-slate-500">Total referral users</p>
            <p className="mt-1 text-xl font-black text-violet-300">
              {referralUsers.length}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <UserForm
          form={form}
          errors={errors}
          submitLabel="Save User"
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
        <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">
          Referral Users
        </p>

        {referralUsers.length === 0 ? (
          <p className="mt-4 text-sm text-slate-400">
            User ini belum memiliki referral.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {referralUsers.map((referralUser) => (
              <div
                key={referralUser.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div>
                  <p className="font-black text-white">{referralUser.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {referralUser.email}
                  </p>
                </div>

                <p className="text-sm font-black text-cyan-300">
                  {referralUser.referralCode}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}