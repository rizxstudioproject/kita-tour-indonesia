"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { WEST_SUMATRA_DESTINATIONS } from "@/features/demo-data/west-sumatra";
import type { DestinationItem } from "@/types/travel";
import { Badge } from "@/components/ui/Badge";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { useParallaxMotion } from "@/hooks/useParallaxMotion";

interface FeaturedDestinationsSectionProps {
  onSelectDestination: (destination: DestinationItem) => void;
}

type RegionFilter = "Semua" | "Sumatera Barat" | "Bandung" | "Jakarta";

const REGION_FILTERS: RegionFilter[] = [
  "Semua",
  "Sumatera Barat",
  "Bandung",
  "Jakarta",
];

export function FeaturedDestinationsSection({
  onSelectDestination,
}: FeaturedDestinationsSectionProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("Semua");
  const filteredDestinations = WEST_SUMATRA_DESTINATIONS.filter((item) => {
    if (regionFilter === "Semua") return true;
    if (regionFilter === "Sumatera Barat")
      return item.province === "Sumatera Barat";
    if (regionFilter === "Bandung") return item.slug === "bandung";
    return item.slug === "jakarta";
  });

  const [activeId, setActiveId] = useState<string>(
    WEST_SUMATRA_DESTINATIONS[0].id
  );
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useParallaxMotion({
    containerRef: sectionRef,
    targetRef: backdropRef,
    mouseStrengthX: 20,
    mouseStrengthY: 14,
    scrollStrength: 34,
    baseScale: 1.08,
    disabled: prefersReducedMotion,
  });

  const handleSelectRegion = (region: RegionFilter) => {
    setRegionFilter(region);
    const nextList = WEST_SUMATRA_DESTINATIONS.filter((item) => {
      if (region === "Semua") return true;
      if (region === "Sumatera Barat") return item.province === "Sumatera Barat";
      if (region === "Bandung") return item.slug === "bandung";
      return item.slug === "jakarta";
    });
    if (nextList[0]) {
      setActiveId(nextList[0].id);
    }
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleStep = (direction: "prev" | "next") => {
    if (filteredDestinations.length === 0) return;
    const currentIndex = filteredDestinations.findIndex(
      (item) => item.id === activeId
    );
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex =
      direction === "next"
        ? (safeIndex + 1) % filteredDestinations.length
        : (safeIndex - 1 + filteredDestinations.length) %
          filteredDestinations.length;

    const nextItem = filteredDestinations[nextIndex];
    setActiveId(nextItem.id);

    if (railRef.current) {
      const cardWidth = Math.max(240, railRef.current.clientWidth / 4);
      railRef.current.scrollBy({
        left: direction === "next" ? cardWidth : -cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="destinasi"
      className="relative overflow-hidden bg-[#224F10] py-14 text-white sm:py-20 lg:py-24"
    >
      {/* Atmospheric misty West Sumatra landscape backdrop */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/destinations/sianok-canyon.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-28 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#224F10]/92 via-[#224F10]/78 to-[#17360a]/96" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EAFFD0]/85">
                DESTINASI UNGGULAN
              </p>
              <Badge variant="outline" className="text-[11px]">
                Sample Showcase · Sumbar, Bandung &amp; Jakarta
              </Badge>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Jelajahi{" "}
              <span className="text-[#B0E454]">Destinasi Pilihan</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#EAFFD0]/80 sm:text-base">
              Pilihan destinasi terbaik mulai dari pesona alam &amp; budaya
              Sumatera Barat, kesejukan dataran tinggi Bandung, hingga ikon
              metropolitan Jakarta.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <div className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-sm">
              {REGION_FILTERS.map((region) => {
                const isActive = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => handleSelectRegion(region)}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer sm:px-3.5 sm:text-xs ${
                      isActive
                        ? "bg-[#B0E454] text-[#0D0D0D]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep("prev")}
                aria-label="Destinasi sebelumnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep("next")}
                aria-label="Destinasi berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#B0E454] text-[#0D0D0D] shadow-lg transition-transform hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Destination Cards */}
        <div
          ref={railRef}
          className="no-scrollbar mt-10 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {filteredDestinations.map((destination) => {
            const isSelected = destination.id === activeId;
            return (
              <button
                key={destination.id}
                type="button"
                onClick={() => {
                  setActiveId(destination.id);
                  onSelectDestination(destination);
                }}
                className={`group relative flex h-[280px] min-w-[235px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[26px] text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] sm:min-w-[240px] lg:w-[calc((100%-64px)/5)] lg:min-w-[215px] ${
                  isSelected
                    ? "ring-2 ring-[#B0E454] shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
                    : "ring-1 ring-white/15 hover:ring-[#B0E454]/70"
                }`}
              >
                <Image
                  src={destination.imageSrc}
                  alt={destination.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 240px, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/88 via-[#0D0D0D]/20 to-transparent" />

                <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-white/20 bg-[#0D0D0D]/55 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#EAFFD0] backdrop-blur-md">
                  {destination.province}
                </span>

                <div className="relative z-10 flex items-end justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B0E454]">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{destination.name}</span>
                    </span>
                    <p className="mt-0.5 truncate text-xs text-white/80">
                      {destination.region}
                    </p>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isSelected
                        ? "bg-[#B0E454] text-[#0D0D0D]"
                        : "bg-white/90 text-[#0D0D0D] group-hover:bg-[#B0E454]"
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
