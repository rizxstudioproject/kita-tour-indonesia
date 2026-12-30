"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Edit3,
  Info,
  MapPin,
  Sparkles,
  Ticket,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { PaymentFlowSection } from "@/components/booking/PaymentFlowSection";
import { AuthModal } from "@/components/auth/AuthModal";
import { WELCOME_PROMO_DEMO } from "@/features/demo-data/west-sumatra";
import {
  calculatePricePerPax,
  evaluateTripSelection,
  formatIndonesianDateRange,
  formatIndonesianShortDate,
  getAllRouteOptions,
  resolveRoutePlan,
} from "@/features/inventory/demo-schedule-engine";
import { formatIdr } from "@/lib/utils/format";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type Honorific = "Tuan" | "Nyonya" | "Nona";

const COUNTRY_DIAL_CODES = [
  { code: "+62", country: "ID", label: "ID (+62) — Indonesia" },
  { code: "+60", country: "MY", label: "MY (+60) — Malaysia" },
  { code: "+65", country: "SG", label: "SG (+65) — Singapura" },
  { code: "+66", country: "TH", label: "TH (+66) — Thailand" },
  { code: "+673", country: "BN", label: "BN (+673) — Brunei" },
  { code: "+61", country: "AU", label: "AU (+61) — Australia" },
  { code: "+81", country: "JP", label: "JP (+81) — Jepang" },
  { code: "+82", country: "KR", label: "KR (+82) — Korea Selatan" },
  { code: "+44", country: "GB", label: "GB (+44) — Inggris" },
  { code: "+1", country: "US", label: "US (+1) — Amerika Serikat" },
] as const;

interface BookerData {
  title: Honorific;
  fullName: string;
  dialCode: string;
  phone: string;
  email: string;
}

interface ParticipantData {
  title: Honorific;
  firstName: string;
  lastName: string;
  notes: string;
}

interface ExtraAddon {
  id: string;
  title: string;
  description: string;
  priceIdr: number;
  perPax: boolean;
  badge?: string;
}

const DEMO_EXTRA_ADDONS: ExtraAddon[] = [
  {
    id: "addon-airport-pickup",
    title: "Penjemputan Privat Bandara Minangkabau (BIM)",
    description:
      "Layanan antar-jemput privat langsung dari Bandara Internasional Minangkabau ke titik kumpul / hotel.",
    priceIdr: 150000,
    perPax: false,
  },
  {
    id: "addon-room-upgrade",
    title: "Upgrade Kamar Valley / Lake View",
    description:
      "Upgrade kamar dengan pemandangan langsung ke lembah atau danau sesuai ketersediaan akomodasi mitra.",
    priceIdr: 225000,
    perPax: true,
    badge: "Favorit Tamu",
  },
  {
    id: "addon-travel-protection",
    title: "Proteksi Perjalanan Domestik Plus (Contoh)",
    description:
      "Perlindungan perjalanan wisata domestik & keterlambatan transportasi selama durasi tour.",
    priceIdr: 35000,
    perPax: true,
    badge: "Direkomendasikan",
  },
];

interface BookingCheckoutClientProps {
  initialDestination: string;
  initialPackageSlug: string;
  initialStartDate: string;
  initialEndDate: string;
  initialParticipants: number;
  initialPromoCode: string;
}

function splitFullName(fullName: string): {
  firstName: string;
  lastName: string;
} {
  const trimmed = fullName.trim();
  if (!trimmed) return { firstName: "", lastName: "" };
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return {
    firstName: parts.slice(0, -1).join(" "),
    lastName: parts[parts.length - 1],
  };
}

export function BookingCheckoutClient({
  initialDestination,
  initialPackageSlug,
  initialStartDate,
  initialEndDate,
  initialParticipants,
  initialPromoCode,
}: BookingCheckoutClientProps) {
  const startDate = initialStartDate || "2026-12-15";
  const endDate = initialEndDate || "2026-12-18";
  const participantsCount = Math.max(1, Math.min(12, initialParticipants || 2));

  const initialResolvedPlan = useMemo(
    () => resolveRoutePlan(initialDestination, initialPackageSlug),
    [initialDestination, initialPackageSlug]
  );

  const [selectedDestSlug, setSelectedDestSlug] = useState<string>(
    initialResolvedPlan.destinationSlug
  );
  const [showRouteSwitcher, setShowRouteSwitcher] = useState(false);

  const [step, setStep] = useState<"form" | "payment">("form");
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Booker state
  const [booker, setBooker] = useState<BookerData>({
    title: "Tuan",
    fullName: "",
    dialCode: "+62",
    phone: "",
    email: "",
  });

  // "Sama dengan pemesan" toggle for Participant 1
  const [sameAsBooker, setSameAsBooker] = useState(true);

  // Participants state
  const [participants, setParticipants] = useState<ParticipantData[]>(() =>
    Array.from({ length: participantsCount }, () => ({
      title: "Tuan",
      firstName: "",
      lastName: "",
      notes: "",
    }))
  );

  // Add-ons & Promo
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [promoCodeInput, setPromoCodeInput] = useState(
    initialPromoCode || WELCOME_PROMO_DEMO.code
  );
  const [freeDroneIncluded, setFreeDroneIncluded] = useState(true);

  const evaluation = useMemo(
    () =>
      evaluateTripSelection({
        destinationSlug: selectedDestSlug,
        startDate,
        endDate,
        participants: participantsCount,
      }),
    [selectedDestSlug, startDate, endDate, participantsCount]
  );

  const totalDays = evaluation.totalDays;
  const routeOptions = useMemo(() => getAllRouteOptions(), []);

  // Sync participant 1 view when sameAsBooker is enabled
  const effectiveParticipants: ParticipantData[] = useMemo(() => {
    return participants.map((p, idx) => {
      if (idx === 0 && sameAsBooker) {
        const { firstName, lastName } = splitFullName(booker.fullName);
        return {
          ...p,
          title: booker.title,
          firstName,
          lastName,
        };
      }
      return p;
    });
  }, [participants, sameAsBooker, booker]);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Price calculation (100% synchronized with calendar schedule engine)
  const baseSubtotal = evaluation.baseSubtotalIdr;
  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = DEMO_EXTRA_ADDONS.find((a) => a.id === id);
    if (!addon) return sum;
    return (
      sum + (addon.perPax ? addon.priceIdr * participantsCount : addon.priceIdr)
    );
  }, 0);
  const grandTotal = baseSubtotal + addonsTotal;

  const isPromoValid =
    promoCodeInput.trim().toUpperCase() === WELCOME_PROMO_DEMO.code;

  const handleOpenReviewModal = () => {
    if (!booker.fullName.trim()) {
      setFormError("Mohon lengkapi Nama Lengkap pada bagian Detail Pemesan.");
      document
        .getElementById("booker-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!booker.phone.trim() || !booker.email.trim()) {
      setFormError(
        "Mohon lengkapi Nomor Telepon dan Alamat Email pada bagian Detail Pemesan."
      );
      document
        .getElementById("booker-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const missingParticipantIndex = effectiveParticipants.findIndex(
      (p) => !p.firstName.trim()
    );
    if (missingParticipantIndex !== -1) {
      setFormError(
        `Mohon isi nama lengkap untuk Peserta ${missingParticipantIndex + 1}.`
      );
      document
        .getElementById(`participant-card-${missingParticipantIndex}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setFormError(null);
    setReviewModalOpen(true);
  };

  const handleConfirmParticipantsAndProceed = () => {
    setReviewModalOpen(false);
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F6FCEB] text-[#0D0D0D]">
      {/* Checkout Header */}
      <header className="sticky top-0 z-40 border-b border-[#224F10]/10 bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Logo variant="dark" />
            <span className="hidden h-5 w-px bg-[#0D0D0D]/12 sm:inline-block" />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#224F10] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Ubah Pencarian</span>
            </Link>
          </div>

          {/* Stepper Indicator */}
          <ol className="flex items-center gap-2 text-xs font-bold sm:gap-3">
            <li
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                step === "form"
                  ? "bg-[#224F10] text-[#B0E454]"
                  : "bg-[#EAFFD0] text-[#224F10]"
              }`}
            >
              <span>1. Isi Data</span>
            </li>
            <ChevronRight className="h-3.5 w-3.5 text-[#0D0D0D]/35" />
            <li
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                reviewModalOpen
                  ? "bg-[#224F10] text-[#B0E454]"
                  : "bg-[#0D0D0D]/6 text-[#0D0D0D]/65"
              }`}
            >
              <span>2. Periksa Peserta</span>
            </li>
            <ChevronRight className="h-3.5 w-3.5 text-[#0D0D0D]/35" />
            <li
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                step === "payment"
                  ? "bg-[#224F10] text-[#B0E454]"
                  : "bg-[#0D0D0D]/6 text-[#0D0D0D]/65"
              }`}
            >
              <span>3. Pembayaran</span>
            </li>
          </ol>

          <div className="hidden items-center gap-2.5 md:flex">
            <Badge variant="ivory">
              <Ticket className="h-3.5 w-3.5 text-[#224F10]" />
              <span>Promo: {WELCOME_PROMO_DEMO.code}</span>
            </Badge>
            <Button
              variant="lime"
              size="sm"
              onClick={() => setAuthModalOpen(true)}
            >
              Masuk / Daftar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
        {/* Sample Data Notice */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#224F10]/15 bg-[#EAFFD0]/75 px-4 py-2.5 text-xs text-[#224F10] print:hidden">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>
              Simulasi Alur Pemesanan & Pembayaran (Sample Data Sumatera Barat).
              Belum melakukan penagihan nyata sebelum payment gateway pemilik
              diaktifkan.
            </span>
          </span>
        </div>

        {step === "payment" ? (
          <PaymentFlowSection
            tripTitle={evaluation.route.title}
            locationBadge={evaluation.route.locationBadge}
            durationLabel={evaluation.durationLabel}
            pricePerPaxIdr={evaluation.pricePerPaxIdr}
            startDate={startDate}
            endDate={endDate}
            totalDays={totalDays}
            participantsCount={participantsCount}
            bookerSummary={`${booker.title} ${booker.fullName} (${booker.dialCode}${booker.phone})`}
            participantNames={effectiveParticipants.map(
              (p) => `${p.title} ${p.firstName} ${p.lastName}`.trim()
            )}
            baseSubtotal={baseSubtotal}
            addonsTotal={addonsTotal}
            grandTotal={grandTotal}
            promoCode={WELCOME_PROMO_DEMO.code}
            freeDroneActive={isPromoValid && freeDroneIncluded}
            onEditCustomerData={() => {
              setStep("form");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* LEFT MAIN COLUMN */}
            <div className="space-y-6 lg:col-span-8">
              <>
                {/* 0. Synchronized Route & Date Range Summary */}
                <section className="rounded-[26px] border border-[#224F10]/12 bg-white p-6 shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Badge variant="ivory" className="mb-2">
                        TERSINKRON DENGAN PILIHAN PENCARIAN
                      </Badge>
                      <h1 className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl">
                        {evaluation.route.title}
                      </h1>
                      <p className="mt-1 text-xs text-[#0D0D0D]/70">
                        Rute:{" "}
                        <strong className="text-[#224F10]">
                          {evaluation.route.locationBadge}
                        </strong>{" "}
                        · Rentang:{" "}
                        <strong className="text-[#224F10]">
                          {formatIndonesianDateRange(startDate, endDate)} (
                          {evaluation.durationLabel})
                        </strong>{" "}
                        · <strong>{participantsCount} Peserta</strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowRouteSwitcher((prev) => !prev)}
                      className="rounded-full border border-[#224F10]/20 bg-[#F6FCEB] px-3.5 py-1.5 text-xs font-extrabold text-[#224F10] hover:bg-[#EAFFD0] cursor-pointer"
                    >
                      {showRouteSwitcher ? "Tutup Pilihan Rute" : "Ganti Fokus Rute"}
                    </button>
                  </div>

                  {showRouteSwitcher && (
                    <div className="mt-4 grid gap-3 border-t border-[#0D0D0D]/8 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                      {routeOptions.map((opt) => {
                        const isSelected = opt.slug === selectedDestSlug;
                        const optPrice = calculatePricePerPax(
                          opt.plan,
                          totalDays
                        );
                        return (
                          <button
                            key={opt.slug}
                            type="button"
                            onClick={() => {
                              setSelectedDestSlug(opt.slug);
                              setShowRouteSwitcher(false);
                            }}
                            className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                              isSelected
                                ? "border-[#224F10] bg-[#F5FCE9] ring-2 ring-[#B0E454]"
                                : "border-[#0D0D0D]/10 bg-white hover:border-[#224F10]/35"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[11px] font-bold text-[#224F10]">
                                  {evaluation.durationLabel}
                                </span>
                                {isSelected && (
                                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#224F10] text-[#B0E454]">
                                    <Check className="h-3 w-3" />
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-sm font-extrabold text-[#0D0D0D]">
                                {opt.label}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#0D0D0D]/60">
                                {opt.plan.title}
                              </p>
                            </div>
                            <div className="mt-3 border-t border-[#0D0D0D]/8 pt-2">
                              <span className="text-xs font-extrabold text-[#224F10]">
                                {formatIdr(optPrice)}
                              </span>
                              <span className="text-[11px] text-[#0D0D0D]/55">
                                {" "}
                                / pax
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* 1. Detail Pemesan */}
                <section
                  id="booker-section"
                  className="rounded-[26px] border border-[#224F10]/12 bg-white p-6 shadow-xs"
                >
                  <h2 className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl">
                    Detail Pemesan
                  </h2>
                  <p className="mt-1 text-xs text-[#0D0D0D]/65">
                    Detail ini digunakan untuk pengiriman e-voucher perjalanan
                    dan koordinasi penjemputan peserta.
                  </p>

                  {/* Account hint banner — interactive login trigger */}
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="mt-4 flex w-full items-center justify-between rounded-2xl bg-[#EAFFD0]/80 px-4 py-3 text-left text-xs font-semibold text-[#224F10] transition-colors hover:bg-[#B0E454]/45 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <UserCheck className="h-4 w-4 shrink-0" />
                      <span>
                        Punya akun Kita Tour?{" "}
                        <strong className="underline">
                          Masuk atau Daftar di sini
                        </strong>
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0" />
                  </button>

                  {formError && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Honorific radio group */}
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    {(["Tuan", "Nyonya", "Nona"] as Honorific[]).map(
                      (honorific) => (
                        <label
                          key={honorific}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D0D0D] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="booker-title"
                            checked={booker.title === honorific}
                            onChange={() =>
                              setBooker((prev) => ({
                                ...prev,
                                title: honorific,
                              }))
                            }
                            className="h-4 w-4 accent-[#224F10]"
                          />
                          <span>{honorific}</span>
                        </label>
                      )
                    )}
                  </div>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label
                        htmlFor="booker-fullname"
                        className="block text-xs font-bold text-[#0D0D0D]/75"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="booker-fullname"
                        type="text"
                        placeholder="Contoh: Anto Pratama"
                        value={booker.fullName}
                        onChange={(e) =>
                          setBooker((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-4 py-3 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                      />
                      <p className="mt-1 text-[11px] text-[#0D0D0D]/50">
                        Isi sesuai KTP/Paspor/SIM (tanpa tanda baca dan gelar).
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booker-phone"
                          className="block text-xs font-bold text-[#0D0D0D]/75"
                        >
                          Nomor Telepon / WhatsApp
                        </label>
                        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#0D0D0D]/15 bg-white focus-within:border-[#224F10] focus-within:ring-2 focus-within:ring-[#B0E454]">
                          <select
                            aria-label="Pilih kode negara"
                            value={booker.dialCode}
                            onChange={(e) =>
                              setBooker((prev) => ({
                                ...prev,
                                dialCode: e.target.value,
                              }))
                            }
                            className="shrink-0 whitespace-nowrap border-r border-[#0D0D0D]/10 bg-[#F6FCEB] px-3 py-3 text-xs font-extrabold text-[#224F10] focus:outline-none cursor-pointer"
                          >
                            {COUNTRY_DIAL_CODES.map((item) => (
                              <option key={item.code} value={item.code}>
                                {item.country} {item.code}
                              </option>
                            ))}
                          </select>
                          <input
                            id="booker-phone"
                            type="tel"
                            placeholder="81234567890"
                            value={booker.phone}
                            onChange={(e) =>
                              setBooker((prev) => ({
                                ...prev,
                                phone: e.target.value,
                              }))
                            }
                            className="w-full px-3.5 py-3 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booker-email"
                          className="block text-xs font-bold text-[#0D0D0D]/75"
                        >
                          Alamat Email
                        </label>
                        <input
                          id="booker-email"
                          type="email"
                          placeholder="nama@email.com"
                          value={booker.email}
                          onChange={(e) =>
                            setBooker((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-4 py-3 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Detail Peserta */}
                <section className="rounded-[26px] border border-[#224F10]/12 bg-white p-6 shadow-xs">
                  <h2 className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl">
                    Detail Peserta Tour
                  </h2>
                  <p className="mt-1 text-xs text-[#0D0D0D]/65">
                    Untuk keperluan reservasi hotel, tiket wisata, dan manifest
                    perjalanan, pastikan nama sesuai identitas resmi.
                  </p>

                  <div className="mt-5 space-y-4">
                    {effectiveParticipants.map((participant, idx) => {
                      const isLockedByBooker = idx === 0 && sameAsBooker;
                      return (
                        <div
                          key={idx}
                          id={`participant-card-${idx}`}
                          className="rounded-2xl border border-[#224F10]/12 bg-[#F6FCEB]/60 p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#224F10]/10 pb-3">
                            <h3 className="text-sm font-extrabold text-[#0D0D0D]">
                              Peserta {idx + 1} : Dewasa
                            </h3>

                            {idx === 0 && (
                              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#224F10] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={sameAsBooker}
                                  onChange={(e) =>
                                    setSameAsBooker(e.target.checked)
                                  }
                                  className="h-4 w-4 rounded accent-[#224F10]"
                                />
                                <span>Sama dengan pemesan</span>
                              </label>
                            )}
                          </div>

                          {/* Honorific */}
                          <div className="mt-3.5 flex flex-wrap items-center gap-5">
                            {(["Tuan", "Nyonya", "Nona"] as Honorific[]).map(
                              (honorific) => (
                                <label
                                  key={honorific}
                                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D0D0D] cursor-pointer"
                                >
                                  <input
                                    type="radio"
                                    name={`participant-title-${idx}`}
                                    disabled={isLockedByBooker}
                                    checked={participant.title === honorific}
                                    onChange={() =>
                                      setParticipants((prev) =>
                                        prev.map((item, i) =>
                                          i === idx
                                            ? { ...item, title: honorific }
                                            : item
                                        )
                                      )
                                    }
                                    className="h-3.5 w-3.5 accent-[#224F10]"
                                  />
                                  <span>{honorific}</span>
                                </label>
                              )
                            )}
                          </div>

                          <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor={`pax-first-${idx}`}
                                className="block text-xs font-bold text-[#0D0D0D]/75"
                              >
                                Nama Depan (Nama Depan & Tengah)
                              </label>
                              <input
                                id={`pax-first-${idx}`}
                                type="text"
                                disabled={isLockedByBooker}
                                placeholder="Contoh: Anto"
                                value={participant.firstName}
                                onChange={(e) =>
                                  setParticipants((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? { ...item, firstName: e.target.value }
                                        : item
                                    )
                                  )
                                }
                                className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0D0D0D] disabled:bg-[#EAFFD0]/45 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor={`pax-last-${idx}`}
                                className="block text-xs font-bold text-[#0D0D0D]/75"
                              >
                                Nama Belakang (Nama Keluarga — Opsional)
                              </label>
                              <input
                                id={`pax-last-${idx}`}
                                type="text"
                                disabled={isLockedByBooker}
                                placeholder="Contoh: Pratama"
                                value={participant.lastName}
                                onChange={(e) =>
                                  setParticipants((prev) =>
                                    prev.map((item, i) =>
                                      i === idx
                                        ? { ...item, lastName: e.target.value }
                                        : item
                                    )
                                  )
                                }
                                className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0D0D0D] disabled:bg-[#EAFFD0]/45 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                              />
                            </div>
                          </div>

                          <div className="mt-3">
                            <label
                              htmlFor={`pax-notes-${idx}`}
                              className="block text-xs font-bold text-[#0D0D0D]/70"
                            >
                              Preferensi Makanan / Catatan Khusus (Opsional)
                            </label>
                            <input
                              id={`pax-notes-${idx}`}
                              type="text"
                              placeholder="Contoh: Alergi seafood, butuh kursi depan"
                              value={participants[idx]?.notes ?? ""}
                              onChange={(e) =>
                                setParticipants((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, notes: e.target.value }
                                      : item
                                  )
                                )
                              }
                              className="mt-1 w-full rounded-xl border border-[#0D0D0D]/12 bg-white px-3.5 py-2 text-xs font-medium text-[#0D0D0D] focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 3. Fasilitas Termasuk & Fasilitas Ekstra */}
                <section className="rounded-[26px] border border-[#224F10]/12 bg-white p-6 shadow-xs">
                  <h2 className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl">
                    Fasilitas Paket & Ekstra
                  </h2>
                  <p className="mt-1 text-xs text-[#0D0D0D]/65">
                    Fasilitas standar paket serta tambahan layanan opsional
                    selama perjalanan di Sumatera Barat.
                  </p>

                  {/* Included facilities summary */}
                  <div className="mt-4 rounded-2xl border border-[#224F10]/15 bg-[#F5FCE9] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#224F10]">
                        Sudah Termasuk dalam Paket
                      </span>
                      <Badge variant="lime">Termasuk</Badge>
                    </div>
                    <ul className="mt-3 grid gap-2 text-xs font-semibold text-[#0D0D0D]/80 sm:grid-cols-2">
                      {evaluation.route.inclusions.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#224F10]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Free Drone Bonus Toggle / Status */}
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#224F10]/10 pt-3">
                      <div className="text-xs">
                        <p className="font-extrabold text-[#224F10]">
                          Bonus Promo: Free Drone Dokumentasi
                        </p>
                        <p className="text-[#0D0D0D]/65">
                          Video aerial & foto sinematik grup selama perjalanan
                          (Kode: {WELCOME_PROMO_DEMO.code})
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-bold text-[#224F10] cursor-pointer">
                        <span>GRATIS</span>
                        <input
                          type="checkbox"
                          checked={freeDroneIncluded}
                          onChange={(e) =>
                            setFreeDroneIncluded(e.target.checked)
                          }
                          className="h-4 w-4 rounded accent-[#224F10]"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Optional Extra Add-ons */}
                  <div className="mt-4 space-y-3">
                    {DEMO_EXTRA_ADDONS.map((addon) => {
                      const isAdded = selectedAddonIds.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center ${
                            isAdded
                              ? "border-[#224F10] bg-[#F5FCE9]"
                              : "border-[#0D0D0D]/10 bg-white"
                          }`}
                        >
                          <div className="max-w-lg">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-bold text-[#0D0D0D]">
                                {addon.title}
                              </p>
                              {addon.badge && (
                                <span className="rounded-full bg-[#EAFFD0] px-2.5 py-0.5 text-[10px] font-extrabold text-[#224F10]">
                                  {addon.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-[#0D0D0D]/65">
                              {addon.description}
                            </p>
                            <p className="mt-1.5 text-xs font-extrabold text-[#224F10]">
                              {formatIdr(addon.priceIdr)}{" "}
                              <span className="font-normal text-[#0D0D0D]/55">
                                {addon.perPax ? "/ peserta" : "/ grup"}
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                              isAdded
                                ? "bg-[#224F10] text-[#B0E454]"
                                : "border border-[#224F10]/25 bg-white text-[#224F10] hover:bg-[#EAFFD0]"
                            }`}
                          >
                            {isAdded ? "✓ Ditambahkan" : "+ Tambah"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 4. Ringkasan Harga & Review CTA */}
                <section className="rounded-[26px] border border-[#224F10]/15 bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D0D0D]/8 pb-4">
                    <h2 className="text-lg font-extrabold text-[#0D0D0D]">
                      Ringkasan Harga (Contoh Estimasi)
                    </h2>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={promoCodeInput}
                        onChange={(e) => setPromoCodeInput(e.target.value)}
                        aria-label="Kode promo"
                        placeholder="Kode Promo"
                        className="w-36 rounded-xl border border-[#224F10]/20 bg-[#F6FCEB] px-3 py-1.5 text-xs font-extrabold uppercase text-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between text-[#0D0D0D]/75">
                      <span>
                        {evaluation.route.title} ({evaluation.durationLabel} ·{" "}
                        {participantsCount} peserta ×{" "}
                        {formatIdr(evaluation.pricePerPaxIdr)})
                      </span>
                      <span className="font-semibold text-[#0D0D0D]">
                        {formatIdr(baseSubtotal)}
                      </span>
                    </div>

                    {addonsTotal > 0 && (
                      <div className="flex items-center justify-between text-[#0D0D0D]/75">
                        <span>Fasilitas Ekstra ({selectedAddonIds.length})</span>
                        <span className="font-semibold text-[#0D0D0D]">
                          {formatIdr(addonsTotal)}
                        </span>
                      </div>
                    )}

                    {isPromoValid && freeDroneIncluded && (
                      <div className="flex items-center justify-between text-[#224F10]">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Ticket className="h-4 w-4" />
                          <span>
                            Kode {WELCOME_PROMO_DEMO.code} (Free Drone
                            Dokumentasi)
                          </span>
                        </span>
                        <span className="font-extrabold">GRATIS</span>
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-[#0D0D0D]/10 pt-3.5">
                      <span className="text-base font-extrabold text-[#0D0D0D]">
                        Total Estimasi Bayar
                      </span>
                      <span className="text-xl font-black text-[#224F10]">
                        {formatIdr(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="forest"
                    size="lg"
                    onClick={handleOpenReviewModal}
                    className="mt-6 w-full py-4 text-base"
                  >
                    Review & Bayar
                  </Button>
                </section>
              </>
            </div>

            {/* RIGHT STICKY TRIP SUMMARY COLUMN */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[26px] border border-[#224F10]/15 bg-white shadow-sm">
              <div className="relative h-44 bg-[#224F10]">
                <Image
                  src={evaluation.route.imageSrc}
                  alt={evaluation.route.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B0E454]">
                    <MapPin className="h-3 w-3" />
                    {evaluation.route.locationBadge}
                  </span>
                  <h3 className="text-lg font-extrabold leading-snug">
                    {evaluation.route.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5 p-5 text-xs">
                <div className="flex items-start justify-between gap-3 rounded-xl bg-[#F6FCEB] p-3">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#224F10]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Mulai: {formatIndonesianShortDate(startDate)}</span>
                    </span>
                    <span className="block pl-5 font-bold text-[#0D0D0D]/80">
                      Akhir: {formatIndonesianShortDate(endDate)}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#224F10] px-2.5 py-1 font-extrabold text-[#B0E454]">
                    {totalDays} Hari
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#0D0D0D]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#224F10]" />
                    <span>Durasi Perjalanan</span>
                  </span>
                  <strong className="text-[#0D0D0D]">
                    {evaluation.durationLabel}
                  </strong>
                </div>

                <div className="flex items-center justify-between text-[#0D0D0D]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#224F10]" />
                    <span>Jumlah Peserta</span>
                  </span>
                  <strong className="text-[#0D0D0D]">
                    {participantsCount} Peserta
                  </strong>
                </div>

                <div className="flex items-center justify-between text-[#0D0D0D]/75">
                  <span>Status Slot Rentang Ini</span>
                  <strong className="text-[#224F10]">
                    Sisa {evaluation.minAvailableSeats} dari{" "}
                    {evaluation.capacity} Kursi (Sample)
                  </strong>
                </div>

                {isPromoValid && freeDroneIncluded && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#B0E454] bg-[#EAFFD0]/75 px-3 py-2 font-bold text-[#224F10]">
                    <Ticket className="h-4 w-4 shrink-0" />
                    <span>Bonus Free Drone Dokumentasi Aktif</span>
                  </div>
                )}

                <div className="border-t border-[#0D0D0D]/10 pt-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-[#0D0D0D]">
                      Total Estimasi
                    </span>
                    <span className="text-lg font-black text-[#224F10]">
                      {formatIdr(grandTotal)}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#0D0D0D]/55">
                    <Info className="h-3.5 w-3.5 shrink-0 text-[#224F10]" />
                    <span>Harga ilustrasi demo Sumatera Barat</span>
                  </p>
                </div>
              </div>
            </div>
          </aside>
          </div>
        )}
      </main>

      {/* POPUP MODAL: PERIKSA DATA PESERTA (Inspired by Reference Image 2) */}
      <AnimatePresence>
        {reviewModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReviewModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-participants-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#224F10]/15 bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <h2
                  id="review-participants-title"
                  className="text-xl font-extrabold text-[#0D0D0D] sm:text-2xl"
                >
                  Periksa Data Peserta
                </h2>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  aria-label="Tutup pemeriksaan data"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0D0D]/12 bg-white text-[#0D0D0D] hover:bg-[#EAFFD0] cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Warning Banner */}
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950">
                <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" />
                <p>
                  Pastikan <strong>ejaan dan nama peserta sudah benar</strong>{" "}
                  sesuai KTP/Paspor. Kesalahan data dapat menghambat check-in
                  akomodasi atau manifest penyeberangan pulau.
                </p>
              </div>

              {/* Participant Review Cards */}
              <div className="mt-5 space-y-4">
                {effectiveParticipants.map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#224F10]/12 bg-[#F6FCEB]/65 p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-extrabold text-[#0D0D0D]">
                        {idx + 1}. Dewasa {idx + 1}: {p.title} {p.firstName}{" "}
                        {p.lastName}
                      </p>
                      <button
                        type="button"
                        onClick={() => setReviewModalOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#224F10] hover:underline cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="mt-3 rounded-xl bg-white p-4 ring-1 ring-[#0D0D0D]/6 space-y-3 text-xs">
                      <div>
                        <span className="text-[#0D0D0D]/55">
                          Nama Depan (Nama Depan & Nama Tengah)
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-[#0D0D0D]">
                          {p.firstName || "-"}
                        </p>
                      </div>

                      <div className="border-t border-dashed border-[#0D0D0D]/12 pt-2.5">
                        <span className="text-[#0D0D0D]/55">
                          Nama Belakang (Nama Keluarga)
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-[#0D0D0D]">
                          {p.lastName || "-"}
                        </p>
                      </div>

                      <div className="grid gap-2 border-t border-dashed border-[#0D0D0D]/12 pt-2.5 sm:grid-cols-2">
                        <div>
                          <span className="text-[#0D0D0D]/55">
                            Rute & Rentang Tanggal
                          </span>
                          <p className="mt-0.5 font-bold text-[#0D0D0D]">
                            {evaluation.route.title} (
                            {formatIndonesianDateRange(startDate, endDate)} ·{" "}
                            {evaluation.durationLabel})
                          </p>
                        </div>
                        <div>
                          <span className="text-[#0D0D0D]/55">
                            Fasilitas Dokumentasi
                          </span>
                          <p className="mt-0.5 font-bold text-[#224F10]">
                            {freeDroneIncluded && isPromoValid
                              ? "Free Drone Dokumentasi"
                              : "Dokumentasi Standar"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="forest"
                size="lg"
                onClick={handleConfirmParticipantsAndProceed}
                className="mt-6 w-full py-3.5 text-base"
              >
                Sudah Benar
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
