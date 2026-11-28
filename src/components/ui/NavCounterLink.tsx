import React from "react";

interface NavCounterLinkProps {
  label: string;
  count: string | number;
  href?: string;
  isActive?: boolean;
}

export function NavCounterLink({
  label,
  count,
  href = "#",
  isActive = false,
}: NavCounterLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 ${
        isActive ? "text-[#111111] font-semibold" : "text-[#444444] hover:text-[#111111]"
      }`}
    >
      <span>{label}</span>
      <span className="text-xs text-[#888888] font-mono tracking-tight font-normal">
        [{count}]
      </span>
    </a>
  );
}
