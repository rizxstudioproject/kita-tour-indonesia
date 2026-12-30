import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "lime" | "forest" | "ghostLight" | "outlineDark";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  lime: "bg-[#B0E454] text-[#0D0D0D] hover:bg-[#c1ee6d] active:scale-[0.98] shadow-[0_8px_24px_rgba(176,228,84,0.28)]",
  forest:
    "bg-[#224F10] text-white hover:bg-[#1a3d0c] active:scale-[0.98] shadow-[0_8px_24px_rgba(34,79,16,0.22)]",
  ghostLight:
    "bg-white/12 text-white border border-white/30 backdrop-blur-md hover:bg-white/22 active:scale-[0.98]",
  outlineDark:
    "bg-transparent text-[#0D0D0D] border border-[#0D0D0D]/20 hover:border-[#224F10] hover:bg-[#EAFFD0]/70 active:scale-[0.98]",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs font-semibold",
  md: "px-5 py-2.5 text-sm font-semibold",
  lg: "px-7 py-3.5 text-sm sm:text-base font-bold",
};

export function Button({
  variant = "lime",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
