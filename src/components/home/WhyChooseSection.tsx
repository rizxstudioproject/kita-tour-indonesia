"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/features/demo-data/west-sumatra";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";

gsap.registerPlugin(ScrollTrigger);

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".why-card", {
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="keunggulan"
      ref={sectionRef}
      className="border-t border-[#224F10]/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left sticky editorial summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Badge variant="ivory">MENGAPA KITA TOUR INDONESIA</Badge>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0D0D0D] sm:text-4xl">
              Dirancang untuk kenyamanan tamu dan efisiensi mitra perjalanan.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0D0D0D]/70 sm:text-base">
              Kami memadukan kurasi destinasi yang berkarakter dengan pondasi
              teknologi inventaris modern—menghindari selisih kuota, informasi
              buram, dan proses pemesanan yang berbelit.
            </p>
            <a
              href="#travel-agent"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#224F10] hover:underline"
            >
              <span>Lihat skema kemitraan Travel Agent</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right editorial numbered blocks */}
          <div className="space-y-5 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="why-card group rounded-[28px] border border-[#224F10]/12 bg-[#F6FCEB] p-6 transition-colors hover:border-[#224F10]/30 hover:bg-[#EAFFD0]/75 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#224F10] text-sm font-extrabold text-[#B0E454]">
                    {item.number}
                  </span>
                  <span className="rounded-full border border-[#224F10]/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#224F10]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0D0D0D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0D0D0D]/75 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
