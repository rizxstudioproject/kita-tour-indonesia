"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Armchair,
  ArrowRight,
  Clock,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Ticket,
  User,
  Users,
} from "lucide-react";
import {
  DEMO_TOUR_PACKAGES,
  PACKAGE_CATEGORIES,
} from "@/features/demo-data/west-sumatra";
import {
  evaluateTripSelection,
  formatIndonesianDateRange,
} from "@/features/inventory/demo-schedule-engine";
import type {
  PackageCategory,
  SearchFilterState,
  TourPackageItem,
} from "@/types/travel";
import { formatIdr } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface FeaturedPackagesSectionProps {
  activeCategory: PackageCategory;
  onCategoryChange: (category: PackageCategory) => void;
  appliedSearch: SearchFilterState | null;
  claimedPromoCode?: string | null;
  onResetSearch: () => void;
  onSelectPackage: (pkg: TourPackageItem) => void;
}

export function FeaturedPackagesSection({
  activeCategory,
  onCategoryChange,
  appliedSearch,
  claimedPromoCode,
  onResetSearch,
  onSelectPackage,
}: FeaturedPackagesSectionProps) {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleWishlist = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredPackages = DEMO_TOUR_PACKAGES.filter((pkg) => {
    const matchesCategory =
      activeCategory === "Semua" || pkg.category === activeCategory;

    if (!appliedSearch) return matchesCategory;

    const matchesDestination =
      appliedSearch.destination === "all" ||
      pkg.destinationSlug === appliedSearch.destination ||
      (appliedSearch.destination === "istano-basa-pagaruyung" &&
        pkg.destinationSlug === "bukittinggi");

    const matchesSeats = pkg.demoAvailableSeats >= appliedSearch.participants;

    const matchesDepartureRange = !appliedSearch.startDate
      ? true
      : evaluateTripSelection({
          destinationSlug: pkg.destinationSlug,
          startDate: appliedSearch.startDate,
          endDate: appliedSearch.endDate || appliedSearch.startDate,
          participants: appliedSearch.participants,
        }).canBook;

    return (
      matchesCategory &&
      matchesDestination &&
      matchesSeats &&
      matchesDepartureRange
    );
  });

  return (
    <section
      id="paket-tour"
      className="bg-[#F6FCEB] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & category pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#224F10]">
                PAKET PILIHAN
              </p>
              <Badge variant="ivory">
                <Sparkles className="h-3 w-3 text-[#224F10]" />
                <span>Sample Data · Bukan Inventaris Live</span>
              </Badge>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0D0D] sm:text-4xl">
              Paket Tour{" "}
              <span className="text-[#224F10]">Sumatera Barat</span>
            </h2>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter kategori paket tour"
            className="flex flex-wrap items-center gap-2"
          >
            {PACKAGE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] sm:text-sm ${
                    isActive
                      ? "bg-[#224F10] text-white shadow-sm"
                      : "border border-[#224F10]/15 bg-white text-[#0D0D0D]/80 hover:border-[#224F10]/40 hover:bg-[#EAFFD0]/70"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Bar Summary */}
        {appliedSearch && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#224F10]/15 bg-[#EAFFD0]/70 px-4 py-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2 text-[#0D0D0D]">
              <span className="font-bold text-[#224F10]">
                Filter Pencarian Demo:
              </span>
              <span>
                Destinasi:{" "}
                <strong>
                  {appliedSearch.destination === "all"
                    ? "Semua"
                    : appliedSearch.destination}
                </strong>
              </span>
              <span>·</span>
              <span>
                Peserta: <strong>{appliedSearch.participants} orang</strong>
              </span>
              {appliedSearch.startDate && (
                <>
                  <span>·</span>
                  <span>
                    Rentang Tanggal:{" "}
                    <strong>
                      {formatIndonesianDateRange(
                        appliedSearch.startDate,
                        appliedSearch.endDate
                      )}
                    </strong>
                  </span>
                </>
              )}
              {claimedPromoCode && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#224F10] px-2.5 py-0.5 text-xs font-bold text-[#B0E454]">
                    <Ticket className="h-3 w-3" />
                    <span>Kode Demo: {claimedPromoCode}</span>
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onResetSearch}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#224F10] shadow-xs transition-colors hover:bg-[#B0E454] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}

        {/* Cards grid or empty state */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-dashed border-[#224F10]/25 bg-white p-10 text-center">
            <p className="text-lg font-bold text-[#0D0D0D]">
              Belum ada contoh paket untuk kombinasi filter tersebut.
            </p>
            <p className="mt-2 text-sm text-[#0D0D0D]/65">
              Pada tahap preview ini, tersedia 3 contoh paket Sumatera Barat
              (Alam, Budaya, dan Petualangan). Silakan reset filter untuk
              melihat seluruh daftar.
            </p>
            <Button
              variant="forest"
              size="md"
              onClick={() => {
                onCategoryChange("Semua");
                onResetSearch();
              }}
              className="mt-6"
            >
              <RotateCcw className="h-4 w-4 text-[#B0E454]" />
              <span>Tampilkan Semua Contoh Paket</span>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const isSaved = savedIds.includes(pkg.id);
              const isLimited = pkg.availabilityStatus === "Limited Seats";

              return (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-[28px] border border-[#224F10]/10 bg-white shadow-[0_12px_36px_rgba(13,13,13,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(34,79,16,0.12)]"
                >
                  {/* Image container */}
                  <div className="relative h-56 overflow-hidden bg-[#224F10]">
                    <Image
                      src={pkg.imageSrc}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/45 via-transparent to-transparent" />

                    {/* Top badges */}
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      {pkg.badgeLabel && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#B0E454] px-3 py-1 text-xs font-bold text-[#0D0D0D] shadow-sm">
                          <Flame className="h-3.5 w-3.5 text-[#224F10]" />
                          {pkg.badgeLabel}
                        </span>
                      )}
                    </div>

                    {/* Wishlist button */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => toggleWishlist(pkg.id)}
                      aria-label={
                        isSaved
                          ? `Hapus ${pkg.title} dari daftar favorit`
                          : `Simpan ${pkg.title} ke daftar favorit`
                      }
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0D0D0D]/45 text-white backdrop-blur-md transition-colors hover:bg-[#0D0D0D]/70 cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          isSaved
                            ? "fill-[#B0E454] text-[#B0E454]"
                            : "text-white"
                        }`}
                      />
                    </motion.button>

                    <span className="absolute bottom-3 left-4 rounded-full bg-[#0D0D0D]/65 px-2.5 py-0.5 text-[11px] font-medium text-[#EAFFD0] backdrop-blur-sm">
                      {pkg.category} · Contoh Paket
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold tracking-tight text-[#0D0D0D]">
                      {pkg.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#0D0D0D]/65">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#224F10]" />
                        {pkg.durationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#224F10]" />
                        Min. {pkg.minParticipants} Peserta
                      </span>
                    </div>

                    <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#0D0D0D]/72">
                      {pkg.summary}
                    </p>

                    <div className="mt-5 border-t border-[#0D0D0D]/8 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#224F10]/75">
                            Contoh Harga Mulai
                          </span>
                          <div className="mt-0.5 flex items-center gap-1 whitespace-nowrap">
                            <span className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl">
                              {formatIdr(pkg.demoPriceIdr)}
                            </span>
                            <span
                              title="Harga per orang"
                              aria-label="per orang"
                              className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0D0D0D]/60"
                            >
                              <span>/</span>
                              <User className="h-3.5 w-3.5 text-[#224F10]" />
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            title={`Sisa ${pkg.demoAvailableSeats} kursi (sample)`}
                            aria-label={`Sisa ${pkg.demoAvailableSeats} kursi (sample)`}
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-extrabold ${
                              isLimited
                                ? "bg-[#EAFFD0] text-[#224F10] ring-1 ring-[#B0E454]"
                                : "bg-[#F5FCE9] text-[#224F10]"
                            }`}
                          >
                            <Armchair className="h-3.5 w-3.5 text-[#224F10]" />
                            <span>{pkg.demoAvailableSeats}</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => onSelectPackage(pkg)}
                            aria-label={`Lihat rincian ${pkg.title}`}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B0E454] text-[#0D0D0D] transition-transform duration-200 hover:scale-108 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#224F10]"
                          >
                            <ArrowRight className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
