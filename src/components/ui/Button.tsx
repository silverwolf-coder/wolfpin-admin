import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-pink-500 to-cyan-400 text-white shadow-lg shadow-pink-500/20 hover:scale-[1.01]",
  secondary:
    "border border-white/10 bg-white/[0.06] text-white hover:border-cyan-300 hover:text-cyan-300",
  ghost:
    "bg-transparent text-slate-300 hover:bg-white/10 hover:text-white",
  danger:
    "border border-pink-400/30 bg-pink-400/10 text-pink-300 hover:bg-pink-400/20",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`rounded-2xl px-5 py-3 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}