import type { ReactNode } from "react";

type BadgeVariant = "lime" | "forest" | "ivory" | "outline" | "warning";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  lime: "bg-[#B0E454] text-[#0D0D0D] font-semibold",
  forest: "bg-[#224F10] text-[#EAFFD0] font-semibold",
  ivory: "bg-[#EAFFD0] text-[#224F10] font-semibold border border-[#224F10]/15",
  outline:
    "bg-white/10 text-white border border-white/25 backdrop-blur-md font-medium",
  warning: "bg-[#EAFFD0] text-[#224F10] border border-[#B0E454] font-semibold",
};

export function Badge({
  children,
  variant = "ivory",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs tracking-wide ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
