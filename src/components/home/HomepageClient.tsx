"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { PackageCategory, SearchFilterState } from "@/types/travel";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedDestinationsSection } from "@/components/home/FeaturedDestinationsSection";
import { PromoBannerCarousel } from "@/components/home/PromoBannerCarousel";
import { FeaturedPackagesSection } from "@/components/home/FeaturedPackagesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { AgentCtaAndTestimonialsSection } from "@/components/home/AgentCtaAndTestimonialsSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import {
  InteractiveModal,
  type ActiveModalState,
} from "@/components/home/InteractiveModal";
import { WelcomePromoPopup } from "@/components/home/WelcomePromoPopup";
import { DepartureCalendarModal } from "@/components/home/DepartureCalendarModal";
import { AuthModal } from "@/components/auth/AuthModal";
import type {
  AccountRoleChoice,
  AuthMode,
} from "@/components/auth/AuthExperience";

export function HomepageClient() {
  const router = useRouter();
  const [searchState, setSearchState] = useState<SearchFilterState>({
    destination: "all",
    startDate: "",
    endDate: "",
    participants: 2,
  });
  const [appliedSearch, setAppliedSearch] = useState<SearchFilterState | null>(
    null
  );
  const [activeCategory, setActiveCategory] =
    useState<PackageCategory>("Semua");
  const [modal, setModal] = useState<ActiveModalState>(null);

  // Welcome promo popup opens automatically on initial visit
  const [promoPopupOpen, setPromoPopupOpen] = useState(false);
  const [claimedPromoCode, setClaimedPromoCode] = useState<string | null>(null);

  // Custom 2-month departure calendar with slot availability
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Interactive Login / Sign Up Modal
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    tab: AuthMode;
    role: AccountRoleChoice;
    view: "entry" | "email_form";
  }>({
    open: false,
    tab: "login",
    role: "customer",
    view: "entry",
  });

  const destinationSelectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPromoPopupOpen(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToPackages = () => {
    document
      .getElementById("paket-tour")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchSubmit = () => {
    setAppliedSearch({ ...searchState });
    scrollToPackages();
  };

  const handleResetSearch = () => {
    setAppliedSearch(null);
    setSearchState({
      destination: "all",
      startDate: "",
      endDate: "",
      participants: 2,
    });
  };

  const handleFilterByDestination = (slug: string) => {
    const nextSearch: SearchFilterState = {
      ...searchState,
      destination: slug,
    };
    setSearchState(nextSearch);
    setAppliedSearch(nextSearch);
    setActiveCategory("Semua");
    scrollToPackages();
  };

  const handleFocusSearch = () => {
    document
      .getElementById("search-panel")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      destinationSelectRef.current?.focus();
    }, 350);
  };

  const handleClaimPromoAndOpenCalendar = (promoCode: string) => {
    setClaimedPromoCode(promoCode);
    setPromoPopupOpen(false);
    document
      .getElementById("search-panel")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      setCalendarOpen(true);
    }, 220);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FCEB] text-[#0D0D0D]">
      <Navbar
        onOpenPromoPopup={() => setPromoPopupOpen(true)}
        onOpenPortalPreview={(mode) =>
          setAuthModal({
            open: true,
            tab: mode === "agent" ? "signup" : "login",
            role: mode === "agent" ? "agent" : "customer",
            view: mode === "agent" ? "email_form" : "entry",
          })
        }
      />

      <main className="flex-1">
        <HeroSection
          searchState={searchState}
          onSearchChange={setSearchState}
          onSearchSubmit={handleSearchSubmit}
          onOpenCalendar={() => setCalendarOpen(true)}
          onOpenVideoModal={(slide) => setModal({ type: "video", slide })}
          destinationSelectRef={destinationSelectRef}
        />

        <AboutSection />

        <TrustStrip />

        <FeaturedDestinationsSection
          onSelectDestination={(destination) =>
            setModal({ type: "destination", destination })
          }
        />

        <PromoBannerCarousel />

        <FeaturedPackagesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          appliedSearch={appliedSearch}
          claimedPromoCode={claimedPromoCode}
          onResetSearch={handleResetSearch}
          onSelectPackage={(pkg) => setModal({ type: "package", pkg })}
        />

        <WhyChooseSection />

        <AgentCtaAndTestimonialsSection
          onOpenAgentModal={() =>
            setAuthModal({
              open: true,
              tab: "signup",
              role: "agent",
              view: "email_form",
            })
          }
        />

        <BlogPreviewSection />
      </main>

      <Footer />

      {/* Initial Entry Promo Popup */}
      <WelcomePromoPopup
        open={promoPopupOpen}
        onClose={() => setPromoPopupOpen(false)}
        onClaimAndOpenCalendar={handleClaimPromoAndOpenCalendar}
      />

      {/* Interactive 2-Month Start-to-End Date Range & Slot Availability Calendar */}
      <DepartureCalendarModal
        open={calendarOpen}
        startDate={searchState.startDate}
        endDate={searchState.endDate}
        destination={searchState.destination}
        participants={searchState.participants}
        activePromoCode={claimedPromoCode}
        onDestinationChange={(slug) =>
          setSearchState((prev) => ({ ...prev, destination: slug }))
        }
        onSelectRange={(startDate, endDate) => {
          setSearchState((prev) => ({ ...prev, startDate, endDate }));
          if (startDate && endDate) {
            const params = new URLSearchParams({
              dest: searchState.destination || "all",
              start: startDate,
              end: endDate,
              pax: String(searchState.participants || 2),
              promo: claimedPromoCode || "FREEDRONE",
            });
            router.push(`/booking?${params.toString()}`);
          }
        }}
        onClose={() => setCalendarOpen(false)}
      />

      <AuthModal
        open={authModal.open}
        initialTab={authModal.tab}
        initialRole={authModal.role}
        initialView={authModal.view}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />

      <InteractiveModal
        modal={modal}
        onClose={() => setModal(null)}
        onFilterByDestination={handleFilterByDestination}
        onBookPackage={(pkgSlug) => {
          const defaultDatesByPkg: Record<
            string,
            { dest: string; start: string; end: string }
          > = {
            "harau-valley-escape": {
              dest: "lembah-harau",
              start: "2026-12-15",
              end: "2026-12-17",
            },
            "minangkabau-heritage-trip": {
              dest: "bukittinggi",
              start: "2026-12-15",
              end: "2026-12-16",
            },
            "mentawai-island-adventure": {
              dest: "kepulauan-mentawai",
              start: "2027-01-05",
              end: "2027-01-08",
            },
          };
          const fallback = defaultDatesByPkg[pkgSlug] ?? {
            dest: "all",
            start: "2026-12-15",
            end: "2026-12-18",
          };
          const params = new URLSearchParams({
            pkg: pkgSlug,
            dest: fallback.dest,
            start: searchState.startDate || fallback.start,
            end: searchState.endDate || fallback.end,
            pax: String(searchState.participants || 2),
            promo: claimedPromoCode || "FREEDRONE",
          });
          setModal(null);
          router.push(`/booking?${params.toString()}`);
        }}
      />
    </div>
  );
}
