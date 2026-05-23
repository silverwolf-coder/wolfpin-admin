import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  helper?: string;
}

export function StatCard({ label, value, icon: Icon, helper }: StatCardProps) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pink-500/30 to-cyan-400/30">
        <Icon className="h-6 w-6 text-pink-200" />
      </div>

      <p className="mt-5 text-sm text-slate-400">{label}</p>

      <p className="mt-1 text-3xl font-black text-white">{value}</p>

      {helper && <p className="mt-2 text-xs text-slate-500">{helper}</p>}
    </div>
  );
}