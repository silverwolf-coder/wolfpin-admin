interface StatusBadgeProps {
  isActive: boolean;
}

export function StatusBadge({ isActive }: StatusBadgeProps) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-black ${
        isActive
          ? "bg-cyan-300/10 text-cyan-300"
          : "bg-pink-400/10 text-pink-300"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}