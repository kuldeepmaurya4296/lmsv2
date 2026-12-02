import React from "react";
import Link from "next/link";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function NavLink({ href, icon, text, isActive, isSideBarOpen }) {
  const activeClass = isActive ? "text-[#047857]" : "text-[#475569]";
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          className={`flex items-center rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-[#ecfdf5] hover:text-[#047857] ${
            isActive ? "bg-[#ecfdf5] text-[#047857] font-semibold" : "text-[#475569]"
          }`}
          href={href}
        >
          {icon && React.cloneElement(icon, { className: `h-6 w-6 ${activeClass}` })}
          {isSideBarOpen && <span className={`ml-4 ${activeClass}`}>{text}</span>}
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right">
        <p>{text}</p>
      </TooltipContent>
    </Tooltip>
  );
}
