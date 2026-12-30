"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  PROMO_ADS_BANNERS,
  type PromoAdBanner,
} from "@/features/demo-data/west-sumatra";

interface PromoBannerCarouselProps {
  onSelectBanner?: (banner: PromoAdBanner) => void;
}

const SLIDE_INTERVAL_MS = 4200;

export function PromoBannerCarousel({
  onSelectBanner,
}: PromoBannerCarouselProps) {
  const slides = [...PROMO_ADS_BANNERS, PROMO_ADS_BANNERS[0]];
  const [slideIndex, setSlideIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setWithTransition(true);
      setSlideIndex((prev) => prev + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTransitionEnd = () => {
    if (slideIndex >= PROMO_ADS_BANNERS.length) {
      setWithTransition(false);
      setSlideIndex(0);
    }
  };

  const activeDotIndex = slideIndex % PROMO_ADS_BANNERS.length;

  return (
    <section
      aria-label="Promo Paket Wisata Pilihan"
      className="bg-[#EAFFD0] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[26px] border border-[#224F10]/15 shadow-[0_18px_45px_rgba(34,79,16,0.14)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Seamless forward-looping track */}
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(-${slideIndex * 100}%)`,
            }}
            className={`flex ${
              withTransition
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
          >
            {slides.map((banner, idx) => {
              const bookingHref = banner.promoCode
                ? `/booking?dest=${banner.destinationSlug}&promo=${banner.promoCode}`
                : `/booking?dest=${banner.destinationSlug}`;

              return (
                <div
                  key={`${banner.id}-${idx}`}
                  className="relative min-h-[220px] w-full min-w-full shrink-0 overflow-hidden bg-[#224F10] px-6 pb-14 pt-7 text-white sm:min-h-[230px] sm:px-10 sm:py-8"
                >
                  {/* Full-bleed background photo */}
                  <Image
                    src={banner.imageSrc}
                    alt={banner.imageAlt}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    className="object-cover object-center"
                  />
                  {/* Balanced gradient scrim so center photo shines while text stays crisp */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/88 via-[#224F10]/45 to-[#0D0D0D]/85" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/55 via-transparent to-[#0D0D0D]/25" />

                  <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    {/* Left: Promo Copy */}
                    <div className="max-w-xl min-w-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B0E454] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0D0D0D] shadow-sm">
                        <Sparkles className="h-3 w-3" />
                        {banner.badge}
                      </span>

                      <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-2xl lg:text-[30px] lg:leading-tight">
                        {banner.headline}
                      </h3>

                      <div className="mt-2.5 inline-flex max-w-full items-center rounded-2xl bg-white/95 px-3.5 py-1.5 text-[11px] font-bold leading-snug text-[#224F10] shadow-sm backdrop-blur-sm sm:rounded-xl sm:text-xs">
                        <span>{banner.subheadline}</span>
                      </div>

                      <p className="mt-2 text-[11px] font-medium text-[#EAFFD0]/90 drop-shadow-sm sm:text-xs">
                        {banner.periodText}
                      </p>
                    </div>

                    {/* Right: Offer Highlight + CTA */}
                    <div className="flex shrink-0 flex-col items-start justify-between gap-3 border-t border-white/20 pt-4 md:items-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
                      <div className="flex w-full items-center justify-between gap-4 md:flex-col md:items-end md:gap-2">
                        <div className="md:text-right">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EAFFD0]/85">
                            {banner.highlightLabel}
                          </p>
                          <p className="text-2xl font-black tracking-tight text-[#B0E454] drop-shadow-sm sm:text-3xl">
                            {banner.highlightValue}
                          </p>
                        </div>

                        <div className="hidden h-px w-full bg-white/20 md:block" />

                        <div className="text-right">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EAFFD0]/85">
                            {banner.secondaryLabel}
                          </p>
                          <p className="text-lg font-extrabold tracking-tight text-white drop-shadow-sm sm:text-xl">
                            {banner.secondaryValue}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={bookingHref}
                        onClick={(e) => {
                          if (onSelectBanner) {
                            e.preventDefault();
                            onSelectBanner(banner);
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#B0E454] px-5 py-2 text-xs font-extrabold text-[#0D0D0D] shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        Pesan Promo Ini
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom indicator dots */}
          <div
            className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0D0D0D]/40 px-2.5 py-1 backdrop-blur-sm"
            role="tablist"
            aria-label="Navigasi banner promo"
          >
            {PROMO_ADS_BANNERS.map((banner, idx) => {
              const isActive = idx === activeDotIndex;
              return (
                <button
                  key={banner.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan promo ${idx + 1}: ${banner.headline}`}
                  onClick={() => {
                    setWithTransition(true);
                    setSlideIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? "w-6 bg-[#B0E454]"
                      : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
