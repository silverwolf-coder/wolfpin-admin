interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center">
      <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">
        Empty
      </p>

      <h2 className="mt-3 text-3xl font-black text-white">{title}</h2>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  );
}