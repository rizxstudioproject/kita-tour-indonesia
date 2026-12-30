"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  MapPin,
  Play,
  Search,
  Users,
} from "lucide-react";
import { HERO_SLIDES, WEST_SUMATRA_DESTINATIONS } from "@/features/demo-data/west-sumatra";
import type { HeroSlide, SearchFilterState } from "@/types/travel";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { useParallaxMotion } from "@/hooks/useParallaxMotion";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  evaluateTripSelection,
  formatIndonesianDateRange,
} from "@/features/inventory/demo-schedule-engine";

interface HeroSectionProps {
  searchState: SearchFilterState;
  onSearchChange: (next: SearchFilterState) => void;
  onSearchSubmit: () => void;
  onOpenCalendar: () => void;
  onOpenVideoModal: (slide: HeroSlide) => void;
  destinationSelectRef?: React.RefObject<HTMLSelectElement | null>;
}

export function HeroSection({
  searchState,
  onSearchChange,
  onSearchSubmit,
  onOpenCalendar,
  onOpenVideoModal,
  destinationSelectRef,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  useParallaxMotion({
    containerRef: heroRef,
    targetRef: parallaxRef,
    mouseStrengthX: 26,
    mouseStrengthY: 18,
    scrollStrength: 48,
    baseScale: 1.08,
    disabled: prefersReducedMotion,
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[600px] flex-col justify-end pb-12 pt-24 sm:min-h-[700px] sm:pb-24 sm:pt-28 lg:min-h-[760px] lg:pb-32"
    >
      {/* Background visual layer with restrained parallax */}
      <div className="absolute inset-0 overflow-hidden bg-[#0D0D0D]">
        <div
          ref={parallaxRef}
          className="relative h-[112%] w-full -top-[6%] will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.2, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.2 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: "easeOut" }}
              className="relative h-full w-full"
            >
              <Image
                src={activeSlide.imageSrc}
                alt={activeSlide.imageAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Multi-stop cinematic scrim for high contrast text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/80 via-[#0D0D0D]/42 to-[#0D0D0D]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-[#0D0D0D]/45" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <Badge variant="outline" className="uppercase tracking-[0.18em]">
                {activeSlide.eyebrow}
              </Badge>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#224F10]/85 px-3 py-1 text-xs font-medium text-[#EAFFD0] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#B0E454]" />
                {activeSlide.locationLabel}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
              >
                <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                  <span className="block">{activeSlide.titleLine1}</span>
                  <span className="block text-[#B0E454]">
                    {activeSlide.titleLine2}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg">
                  {activeSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                variant="lime"
                size="lg"
                onClick={() => {
                  document
                    .getElementById("paket-tour")
                    ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
                }}
              >
                <span>Jelajahi Paket Tour</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                variant="ghostLight"
                size="lg"
                onClick={() => onOpenVideoModal(activeSlide)}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <Play className="h-3 w-3 fill-white text-white ml-0.5" />
                </span>
                <span>Tonton Video</span>
              </Button>
            </div>
          </div>

          {/* Right-side vertical slide selector */}
          <div className="flex items-center gap-3 lg:flex-col lg:items-end lg:gap-4">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Tampilkan slide ${slide.indexLabel}: ${slide.locationLabel}`}
                  className={`group flex items-center gap-3 text-xs font-bold tracking-widest transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] rounded-full px-2 py-1 ${
                    isActive
                      ? "text-[#B0E454]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  <span
                    className={`hidden h-px transition-all duration-300 lg:block ${
                      isActive
                        ? "w-8 bg-[#B0E454]"
                        : "w-3 bg-white/35 group-hover:w-5"
                    }`}
                  />
                  <span>{slide.indexLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overlapping Booking Search Panel */}
      <div
        id="search-panel"
        className="relative z-20 mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6 lg:mt-0 lg:px-8 lg:translate-y-1/2 lg:absolute lg:inset-x-0 lg:bottom-0"
      >
        <form
          onSubmit={handleSubmit}
          aria-label="Cari paket perjalanan Sumatera Barat"
          className="grid grid-cols-1 gap-3 rounded-3xl border border-[#224F10]/12 bg-white/97 p-3 shadow-[0_24px_60px_rgba(13,13,13,0.16)] backdrop-blur-xl md:grid-cols-[1.2fr_1.45fr_1fr_auto] md:items-center md:gap-0 md:rounded-full md:p-2.5"
        >
          {/* Destination field */}
          <div className="flex items-center gap-3.5 rounded-2xl px-4 py-2.5 md:rounded-none md:border-r md:border-[#0D0D0D]/10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAFFD0] text-[#224F10]">
              <MapPin className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-destination"
                className="block whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#224F10]"
              >
                Tujuan Perjalanan
              </label>
              <select
                ref={destinationSelectRef}
                id="hero-destination"
                value={searchState.destination}
                onChange={(e) =>
                  onSearchChange({ ...searchState, destination: e.target.value })
                }
                className="mt-0.5 w-full truncate bg-transparent text-sm font-semibold text-[#0D0D0D] focus:outline-none cursor-pointer"
              >
                <option value="all">Semua Destinasi Sumbar</option>
                {WEST_SUMATRA_DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.slug}>
                    {dest.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Range field — Interactive Start-to-End Calendar Trigger */}
          <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5 md:rounded-none md:border-r md:border-[#0D0D0D]/10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAFFD0] text-[#224F10]">
              <Calendar className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <span className="block whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#224F10]">
                Tanggal Mulai – Akhir
              </span>
              <button
                id="hero-date"
                type="button"
                onClick={onOpenCalendar}
                aria-haspopup="dialog"
                className="mt-0.5 flex w-full items-center justify-between gap-1.5 text-left text-sm font-semibold text-[#0D0D0D] transition-colors hover:text-[#224F10] focus:outline-none cursor-pointer"
              >
                {searchState.startDate ? (
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate">
                      {formatIndonesianDateRange(
                        searchState.startDate,
                        searchState.endDate
                      )}
                    </span>
                    {(() => {
                      const evalInfo = evaluateTripSelection({
                        destinationSlug: searchState.destination,
                        startDate: searchState.startDate,
                        endDate: searchState.endDate || searchState.startDate,
                        participants: searchState.participants,
                      });
                      if (!evalInfo.canBook) {
                        return (
                          <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700">
                            Penuh
                          </span>
                        );
                      }
                      if (evalInfo.rangeStatus === "Limited Seats") {
                        return (
                          <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                            {evalInfo.totalDays}H · Sisa{" "}
                            {evalInfo.minAvailableSeats}
                          </span>
                        );
                      }
                      return (
                        <span className="shrink-0 rounded-full bg-[#EAFFD0] px-2 py-0.5 text-[10px] font-extrabold text-[#224F10]">
                          {evalInfo.totalDays}H · {evalInfo.minAvailableSeats}{" "}
                          slot
                        </span>
                      );
                    })()}
                  </span>
                ) : (
                  <span className="truncate text-[#0D0D0D]/65">
                    Pilih tanggal mulai – akhir
                  </span>
                )}
                <ChevronDown className="h-4 w-4 shrink-0 text-[#224F10]/70" />
              </button>
            </div>
          </div>

          {/* Participants field */}
          <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAFFD0] text-[#224F10]">
              <Users className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-participants"
                className="block whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#224F10]"
              >
                Jumlah Peserta
              </label>
              <select
                id="hero-participants"
                value={searchState.participants}
                onChange={(e) =>
                  onSearchChange({
                    ...searchState,
                    participants: Number(e.target.value),
                  })
                }
                className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#0D0D0D] focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                  <option key={count} value={count}>
                    {count} Peserta
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit button */}
          <div className="md:pl-2">
            <Button
              type="submit"
              variant="forest"
              size="lg"
              className="w-full whitespace-nowrap px-7 py-3.5"
            >
              <Search className="h-4 w-4 text-[#B0E454]" />
              <span>Cari Paket</span>
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
