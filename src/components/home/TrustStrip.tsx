import { CalendarCheck2, Compass, ShieldCheck, Users } from "lucide-react";
import { TRUST_PROPOSITIONS } from "@/features/demo-data/west-sumatra";
import type { TrustProposition } from "@/types/travel";

function renderIcon(iconName: TrustProposition["iconName"]) {
  const iconClass = "h-5 w-5 text-[#224F10]";
  switch (iconName) {
    case "calendar":
      return <CalendarCheck2 className={iconClass} />;
    case "compass":
      return <Compass className={iconClass} />;
    case "users":
      return <Users className={iconClass} />;
    case "shield":
      return <ShieldCheck className={iconClass} />;
  }
}

export function TrustStrip() {
  return (
    <section
      aria-label="Nilai kepercayaan platform"
      className="border-y border-[#224F10]/10 bg-[#EAFFD0]/55 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PROPOSITIONS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#224F10]/10 bg-white/85 p-6 shadow-[0_8px_24px_rgba(34,79,16,0.04)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B0E454]/35">
                    {renderIcon(item.iconName)}
                  </span>
                  <span className="text-xs font-extrabold tracking-wider text-[#224F10] uppercase">
                    {item.metric}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0D0D0D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#0D0D0D]/70 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
