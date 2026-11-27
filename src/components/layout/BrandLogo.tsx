import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

export default function BrandLogo({ variant = "light", href = "/" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link href={href} className="inline-flex items-center gap-3 group shrink-0">
      <div
        className={`w-9 h-9 rounded-md flex items-center justify-center border transition-colors ${
          isDark
            ? "bg-white/10 border-white/20 text-white"
            : "bg-[#0B1F3A] border-[#0B1F3A] text-white"
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M4 7.5L12 12M12 12L20 7.5M12 12V21"
            stroke={isDark ? "#93C5FD" : "#60A5FA"}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-[0.12em] text-sm ${
            isDark ? "text-white" : "text-[#0B1F3A]"
          }`}
        >
          SUPPLY HUB
        </span>
        <span
          className={`text-[10px] tracking-[0.24em] font-semibold mt-1 ${
            isDark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          INDONESIA
        </span>
      </div>
    </Link>
  );
}
