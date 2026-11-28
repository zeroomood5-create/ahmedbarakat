import React from "react";

interface FooterIdentityPillProps {
  name?: string;
  role?: string;
  avatarText?: string;
}

export function FooterIdentityPill({
  name = "Mechanical Engineer",
  role = "CAD & Fabrication",
  avatarText = "ME",
}: FooterIdentityPillProps) {
  return (
    <div className="inline-flex items-center gap-3 px-3 py-2 rounded-full bg-white border border-[#E6E6E3] shadow-xs">
      <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-xs tracking-wider">
        {avatarText}
      </div>
      <div className="flex flex-col pr-2 text-left">
        <span className="text-xs font-semibold text-[#111111] leading-tight">
          {name}
        </span>
        <span className="text-[10px] text-[#666666] font-mono leading-tight">
          {role}
        </span>
      </div>
    </div>
  );
}
