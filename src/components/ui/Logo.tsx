import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className = "" }: LogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#0D0D0D]";
  const subColor =
    variant === "light" ? "text-white/85" : "text-[#224F10]";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] rounded-lg ${className}`}
      aria-label="Kita Tour Indonesia — Beranda"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#224F10] shadow-sm ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Mountain peak + horizon arc symbolizing West Sumatra highlands */}
          <path
            d="M3 20.5L10.2 8.5L15.4 16.4L19.1 11.4L25 20.5H3Z"
            fill="#B0E454"
          />
          <path
            d="M15.4 16.4L19.1 11.4L25 20.5H13.2L15.4 16.4Z"
            fill="#EAFFD0"
            fillOpacity="0.85"
          />
          <circle cx="20.5" cy="6.5" r="2.2" fill="#B0E454" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-bold tracking-tight transition-colors ${titleColor}`}
        >
          Kita Tour
        </span>
        <span
          className={`text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${subColor}`}
        >
          Indonesia
        </span>
      </span>
    </Link>
  );
}
