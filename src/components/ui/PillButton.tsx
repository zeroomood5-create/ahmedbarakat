import React from "react";
import { ArrowUpRight } from "lucide-react";

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ReactNode;
  showArrow?: boolean;
  children: React.ReactNode;
  href?: string;
}

export function PillButton({
  variant = "primary",
  icon,
  showArrow = false,
  children,
  className = "",
  ...props
}: PillButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium text-sm transition-all duration-200 cursor-pointer select-none active:scale-95";

  const variantStyles = {
    primary:
      "bg-[#111111] text-white hover:bg-[#222222] hover:scale-[1.03] shadow-sm px-6 py-2.5",
    secondary:
      "bg-white text-[#111111] border border-[#E6E6E3] hover:border-[#111111] hover:scale-[1.03] shadow-xs px-6 py-2.5",
    outline:
      "bg-transparent text-[#111111] border border-[#CCCCCC] hover:border-[#111111] hover:bg-black/5 px-5 py-2",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      <span>{children}</span>
      {showArrow && <ArrowUpRight className="w-4 h-4" />}
    </button>
  );
}
