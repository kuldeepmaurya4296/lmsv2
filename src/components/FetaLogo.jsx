import React from "react";

export default function FetaLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className="flex h-9 w-14 items-center justify-center rounded-lg bg-[#047857] text-xs font-black tracking-wider text-white shadow-sm"
        aria-hidden="true"
      >
        FETA
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-tight text-[#0f172a]">
            FETA LMS
          </span>
          <span className="text-[10px] font-medium text-[#64748b]">
            Fakhri eCommerce Training Academy
          </span>
        </span>
      )}
    </span>
  );
}
