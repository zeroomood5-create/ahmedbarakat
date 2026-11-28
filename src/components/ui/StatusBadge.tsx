import React from "react";

interface StatusBadgeProps {
  statusText?: string;
  className?: string;
  quiet?: boolean;
}

export function StatusBadge({
  statusText = "Available for New Opportunities",
  className = "",
  quiet = false,
}: StatusBadgeProps) {
  if (quiet) {
    return (
      <div className={`inline-flex items-center gap-2 rounded-lg border border-[#dbe7e3] bg-[#f1f7f4] px-3 py-2 text-xs font-semibold text-[#28584d] ${className}`}>
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#36856d]" />
        <span>{statusText}</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E6E6E3] shadow-xs text-xs font-medium text-[#111111] select-none ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span>{statusText}</span>
    </div>
  );
}
