"use client";

import Link from "next/link";
import { Search } from "lucide-react";

export default function MobileStickyCta() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_16px_rgba(11,31,58,0.08)]">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <Link
          href="/#suppliers"
          className="flex-1 inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white text-[#0B1F3A] text-xs font-semibold py-2.5 px-3 rounded-md"
        >
          <Search className="w-3.5 h-3.5 text-blue-800" />
          Find a Supplier
        </Link>
        <Link
          href="/#rfq"
          className="flex-1 inline-flex items-center justify-center bg-[#0B1F3A] text-white text-xs font-semibold py-2.5 px-3 rounded-md"
        >
          Request Sourcing
        </Link>
      </div>
    </div>
  );
}
