"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MapPin,
  Sparkles,
  Ticket,
  Users,
  X,
} from "lucide-react";
import {
  CALENDAR_HOLIDAYS,
  WELCOME_PROMO_DEMO,
  WEST_SUMATRA_DESTINATIONS,
} from "@/features/demo-data/west-sumatra";
import {
  DEMO_TODAY_ISO,
  evaluateTripSelection,
  formatIndonesianDateRange,
  formatIndonesianShortDate,
  getDailySlotSnapshot,
  getDayCountInRange,
} from "@/features/inventory/demo-schedule-engine";
import { formatIdr } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export {
  formatIndonesianDateRange,
  formatIndonesianShortDate,
  getDayCountInRange,
};

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const DAY_HEADERS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

interface MonthDescriptor {
  year: number;
  monthIndex: number;
}

function addMonths(base: MonthDescriptor, offset: number): MonthDescriptor {
  const total = base.year * 12 + base.monthIndex + offset;
  return {
    year: Math.floor(total / 12),
    monthIndex: total % 12,
  };
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

interface DepartureCalendarModalProps {
  open: boolean;
  startDate: string;
  endDate: string;
  destination: string;
  participants: number;
  activePromoCode?: string | null;
  onDestinationChange: (slug: string) => void;
  onSelectRange: (startDate: string, endDate: string) => void;
  onClose: () => void;
}

export function DepartureCalendarModal({
  open,
  startDate,
  endDate,
  destination,
  participants,
  activePromoCode,
  onDestinationChange,
  onSelectRange,
  onClose,
}: DepartureCalendarModalProps) {
  const [monthOffset, setMonthOffset] = useState(0);
  const [draftRange, setDraftRange] = useState<{
    start: string;
    end: string;
  } | null>(null);
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [fullDateNotice, setFullDateNotice] = useState<string | null>(null);
  const [showPromoBar, setShowPromoBar] = useState(true);
  const [copiedPromo, setCopiedPromo] = useState(false);

  const activeStart = draftRange ? draftRange.start : startDate || "2026-12-15";
  const activeEnd = draftRange ? draftRange.end : endDate || "2026-12-18";

  const previewEnd =
    activeStart && !activeEnd && hoverDate && hoverDate >= activeStart
      ? hoverDate
      : activeEnd;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const baseMonth: MonthDescriptor = { year: 2026, monthIndex: 11 }; // Desember 2026
  const leftMonth = addMonths(baseMonth, monthOffset);
  const rightMonth = addMonths(baseMonth, monthOffset + 1);

  const evaluation = useMemo(
    () =>
      evaluateTripSelection({
        destinationSlug: destination,
        startDate: activeStart,
        endDate: activeEnd || activeStart,
        participants,
      }),
    [destination, activeStart, activeEnd, participants]
  );

  const canApplyRange = Boolean(
    activeStart && activeEnd && evaluation.canBook
  );

  const handleDayClick = (
    iso: string,
    slotStatus: "Available" | "Limited Seats" | "Fully Booked"
  ) => {
    setFullDateNotice(null);

    if (!activeStart || (activeStart && activeEnd) || iso < activeStart) {
      if (slotStatus === "Fully Booked") {
        setFullDateNotice(
          `Tanggal ${formatIndonesianShortDate(iso)} sudah PENUH (0 kursi tersisa). Silakan pilih tanggal mulai lain yang masih tersedia.`
        );
        return;
      }
      setDraftRange({ start: iso, end: "" });
      return;
    }

    setDraftRange({ start: activeStart, end: iso });
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText(WELCOME_PROMO_DEMO.code);
    } catch {
      // Clipboard fallback
    }
    setCopiedPromo(true);
    window.setTimeout(() => setCopiedPromo(false), 2000);
  };

  const renderMonthGrid = (descriptor: MonthDescriptor) => {
    const { year, monthIndex } = descriptor;
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const yearMonthKey = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
    const monthHolidays = CALENDAR_HOLIDAYS.filter(
      (h) => h.yearMonth === yearMonthKey
    );

    const blanks = Array.from({ length: firstDayOfWeek }, (_, idx) => idx);
    const days = Array.from({ length: daysInMonth }, (_, idx) => idx + 1);

    return (
      <div
        key={yearMonthKey}
        className="flex flex-col justify-between rounded-2xl border border-[#224F10]/10 bg-white p-4"
      >
        <div>
          <h4 className="text-center text-base font-extrabold text-[#0D0D0D]">
            {INDONESIAN_MONTHS[monthIndex]} {year}
          </h4>

          <div className="mt-3 grid grid-cols-7 text-center text-xs font-bold">
            {DAY_HEADERS.map((day, idx) => (
              <span
                key={day}
                className={idx === 0 ? "text-rose-600" : "text-[#0D0D0D]/55"}
              >
                {day}
              </span>
            ))}
          </div>

          <div
            className="mt-2 grid grid-cols-7 gap-y-1.5"
            onMouseLeave={() => setHoverDate(null)}
          >
            {blanks.map((blank) => (
              <div key={`blank-${blank}`} className="h-[54px]" />
            ))}

            {days.map((day) => {
              const iso = toIsoDate(year, monthIndex, day);
              const isPast = iso < DEMO_TODAY_ISO;
              const isToday = iso === DEMO_TODAY_ISO;
              const dayOfWeek = new Date(year, monthIndex, day).getDay();
              const isHoliday = monthHolidays.some((h) => h.date === iso);
              const isRedDay = dayOfWeek === 0 || isHoliday;

              const isStart = Boolean(activeStart && iso === activeStart);
              const isEnd = Boolean(previewEnd && iso === previewEnd);
              const isBetween = Boolean(
                activeStart &&
                  previewEnd &&
                  iso > activeStart &&
                  iso < previewEnd
              );
              const isSinglePoint =
                isStart && (!previewEnd || activeStart === previewEnd);
              const isInAnyRange = isStart || isEnd || isBetween;

              const slotInfo = getDailySlotSnapshot(iso, destination);
              const isFull = slotInfo.status === "Fully Booked";
              const isLimited = slotInfo.status === "Limited Seats";
              const isAvailable = slotInfo.status === "Available";

              let trackRounding = "";
              if (isSinglePoint) {
                trackRounding = "inset-x-1 rounded-full";
              } else if (isStart) {
                trackRounding = "left-1 right-0 rounded-l-full";
              } else if (isEnd) {
                trackRounding = "left-0 right-1 rounded-r-full";
              } else if (isBetween) {
                if (dayOfWeek === 0 || day === 1) {
                  trackRounding = "inset-x-0 rounded-l-full";
                } else if (dayOfWeek === 6 || day === daysInMonth) {
                  trackRounding = "inset-x-0 rounded-r-full";
                } else {
                  trackRounding = "inset-x-0";
                }
              }

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isPast}
                  onMouseEnter={() => {
                    if (!isPast) setHoverDate(iso);
                  }}
                  onClick={() => handleDayClick(iso, slotInfo.status)}
                  aria-label={`${day} ${INDONESIAN_MONTHS[monthIndex]} ${year} — ${
                    isFull
                      ? "Slot Penuh"
                      : `Sisa ${slotInfo.availableSeats} kursi`
                  }`}
                  className={`group relative flex h-[54px] flex-col items-center justify-between py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] ${
                    isPast ? "cursor-not-allowed opacity-30" : "cursor-pointer"
                  }`}
                >
                  {isInAnyRange && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1 h-7 transition-all ${trackRounding} ${
                        evaluation.fullDatesInRange.length > 0 && activeEnd
                          ? "bg-rose-700"
                          : "bg-[#224F10]"
                      }`}
                    />
                  )}

                  {!isInAnyRange && !isPast && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-1 inset-y-0.5 rounded-xl transition-colors ${
                        isFull
                          ? "bg-rose-50 ring-1 ring-rose-200 group-hover:bg-rose-100/80"
                          : isLimited
                            ? "bg-amber-50/90 ring-1 ring-amber-300/75 group-hover:bg-amber-100/70"
                            : "bg-[#F5FCE9] ring-1 ring-[#224F10]/15 group-hover:bg-[#EAFFD0]"
                      }`}
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-7 min-w-[30px] items-center justify-center px-1.5 text-xs font-extrabold leading-none transition-all ${
                      isStart || isEnd
                        ? "rounded-full bg-[#EAFFD0] text-[#0D0D0D] ring-2 ring-[#224F10] shadow-xs"
                        : isBetween
                          ? "text-white"
                          : isFull
                            ? "text-rose-700 line-through decoration-rose-400"
                            : isRedDay
                              ? "text-rose-600"
                              : "text-[#0D0D0D]"
                    }`}
                  >
                    {day}
                  </span>

                  <span className="relative z-10 flex h-4 items-center justify-center">
                    {isPast ? null : isFull ? (
                      <span className="rounded bg-rose-200/95 px-1 text-[8.5px] font-extrabold uppercase leading-tight text-rose-800">
                        Penuh
                      </span>
                    ) : isLimited ? (
                      <span className="rounded bg-amber-200/95 px-1 text-[8.5px] font-extrabold leading-tight text-amber-950">
                        Sisa {slotInfo.availableSeats}
                      </span>
                    ) : isAvailable ? (
                      <span className="rounded bg-[#B0E454]/75 px-1 text-[8.5px] font-extrabold leading-tight text-[#224F10]">
                        {isToday
                          ? `Hari Ini · ${slotInfo.availableSeats}`
                          : `${slotInfo.availableSeats} slot`}
                      </span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {monthHolidays.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#0D0D0D]/8 pt-2.5 text-[11px] text-[#0D0D0D]/65">
            {monthHolidays.map((holiday) => (
              <span key={holiday.date}>
                <strong className="text-rose-600">{holiday.dayOfMonth}</strong>{" "}
                {holiday.name}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendar-modal-title"
          className="fixed inset-0 z-[65] flex items-center justify-center bg-[#0D0D0D]/70 p-5 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#224F10]/15 bg-[#F6FCEB] p-4 shadow-2xl sm:p-6"
          >
            {/* Top-right pinned close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup kalender keberangkatan"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#0D0D0D] shadow-xs transition-colors hover:bg-[#EAFFD0] sm:right-5 sm:top-5 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Header + Range Pill Boxes */}
            <div className="flex flex-col gap-3 border-b border-[#224F10]/10 pb-3.5 pr-11 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id="calendar-modal-title"
                    className="text-lg font-extrabold text-[#0D0D0D] sm:text-xl"
                  >
                    Atur Rentang Tanggal & Cek Slot
                  </h3>
                  <Badge variant="ivory">
                    <Sparkles className="h-3 w-3 text-[#224F10]" />
                    <span>Sample Inventory Demo</span>
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-[#0D0D0D]/65">
                  Pilih <strong>Tanggal Mulai</strong> lalu klik{" "}
                  <strong>Tanggal Akhir</strong> perjalanan Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  className={`rounded-xl border px-3 py-1.5 text-xs ${
                    !activeStart || (activeStart && !activeEnd)
                      ? "border-[#224F10] bg-white ring-2 ring-[#B0E454]"
                      : "border-[#224F10]/15 bg-white"
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#224F10]">
                    Tanggal Mulai
                  </span>
                  <span className="whitespace-nowrap font-extrabold text-[#0D0D0D]">
                    {activeStart
                      ? formatIndonesianShortDate(activeStart)
                      : "Pilih tanggal"}
                  </span>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-[#224F10]" />

                <div
                  className={`rounded-xl border px-3 py-1.5 text-xs ${
                    activeStart && !activeEnd
                      ? "border-[#224F10] bg-[#EAFFD0]/60 ring-2 ring-[#B0E454]"
                      : "border-[#224F10]/15 bg-white"
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#224F10]">
                    Tanggal Akhir
                  </span>
                  <span className="whitespace-nowrap font-extrabold text-[#0D0D0D]">
                    {activeEnd
                      ? formatIndonesianShortDate(activeEnd)
                      : "Klik tanggal akhir"}
                  </span>
                </div>

                {activeEnd && (
                  <span className="whitespace-nowrap rounded-full bg-[#224F10] px-3 py-1.5 text-xs font-bold text-[#B0E454]">
                    {evaluation.durationLabel}
                  </span>
                )}
              </div>
            </div>

            {(fullDateNotice || (activeEnd && evaluation.blockingReason)) && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{fullDateNotice || evaluation.blockingReason}</span>
              </div>
            )}

            {/* Filter & Legend Bar */}
            <div className="mt-3.5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="calendar-dest-select"
                  className="text-xs font-bold uppercase tracking-wider text-[#224F10]"
                >
                  Filter Rute:
                </label>
                <select
                  id="calendar-dest-select"
                  value={destination}
                  onChange={(e) => onDestinationChange(e.target.value)}
                  className="rounded-full border border-[#224F10]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0D0D0D] focus:outline-none focus:ring-2 focus:ring-[#B0E454] cursor-pointer"
                >
                  <option value="all">Semua Destinasi Sumbar</option>
                  {WEST_SUMATRA_DESTINATIONS.map((dest) => (
                    <option key={dest.id} value={dest.slug}>
                      {dest.name}
                    </option>
                  ))}
                </select>

                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#224F10] ring-1 ring-[#224F10]/12">
                  <Users className="h-3.5 w-3.5" />
                  <span>{participants} Peserta</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-5 rounded-full bg-[#224F10] ring-1 ring-[#B0E454]" />
                    <span>Rentang Dipilih</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-[#B0E454] ring-1 ring-[#224F10]/30" />
                    <span>Tersedia</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-amber-300 ring-1 ring-amber-500/40" />
                    <span>Hampir Penuh</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-rose-300 ring-1 ring-rose-500/40" />
                    <span>Penuh</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={monthOffset <= 0}
                    onClick={() =>
                      setMonthOffset((prev) => Math.max(0, prev - 1))
                    }
                    aria-label="Bulan sebelumnya"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#0D0D0D] transition-colors hover:bg-[#EAFFD0] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={monthOffset >= 2}
                    onClick={() =>
                      setMonthOffset((prev) => Math.min(2, prev + 1))
                    }
                    aria-label="Bulan berikutnya"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#0D0D0D] transition-colors hover:bg-[#EAFFD0] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 2-Month Side-by-Side Calendar Grid */}
            <div className="mt-3.5 grid gap-4 md:grid-cols-2">
              {renderMonthGrid(leftMonth)}
              {renderMonthGrid(rightMonth)}
            </div>

            {/* Synchronized Route, Duration, Slot & Price Summary Bar */}
            <div className="mt-3.5 rounded-2xl border border-[#224F10]/15 bg-white p-3.5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CalendarCheck2 className="h-4 w-4 text-[#224F10]" />
                    <span className="text-sm font-extrabold text-[#0D0D0D]">
                      {formatIndonesianDateRange(activeStart, activeEnd)}
                    </span>

                    {activeEnd && evaluation.canBook && (
                      <span className="rounded-full bg-[#EAFFD0] px-2.5 py-0.5 text-xs font-extrabold text-[#224F10]">
                        Sisa {evaluation.minAvailableSeats} dari{" "}
                        {evaluation.capacity} Kursi Tersedia
                      </span>
                    )}

                    {activeEnd && !evaluation.canBook && (
                      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-extrabold text-rose-700">
                        Rentang Mengandung Tanggal Penuh / Kuota Kurang
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#0D0D0D]/80">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#F6FCEB] px-2.5 py-1 font-bold text-[#224F10] ring-1 ring-[#224F10]/15">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{evaluation.route.title}</span>
                    </span>
                    <span className="rounded-lg bg-[#F6FCEB] px-2.5 py-1 font-semibold ring-1 ring-[#224F10]/12">
                      Durasi: <strong>{evaluation.durationLabel}</strong>
                    </span>
                    <span className="rounded-lg bg-[#F6FCEB] px-2.5 py-1 font-semibold ring-1 ring-[#224F10]/12">
                      Estimasi:{" "}
                      <strong className="text-[#224F10]">
                        {formatIdr(evaluation.pricePerPaxIdr)} / pax
                      </strong>{" "}
                      ({participants} pax ={" "}
                      <strong>{formatIdr(evaluation.baseSubtotalIdr)}</strong>)
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {(startDate || endDate || draftRange) && (
                    <Button
                      variant="outlineDark"
                      size="sm"
                      onClick={() => {
                        setDraftRange(null);
                        setFullDateNotice(null);
                        onSelectRange("", "");
                        onClose();
                      }}
                    >
                      Reset
                    </Button>
                  )}
                  <Button
                    variant="forest"
                    size="md"
                    disabled={!canApplyRange}
                    onClick={() => {
                      onSelectRange(activeStart, activeEnd);
                      onClose();
                    }}
                  >
                    {!activeEnd
                      ? "Pilih Tanggal Akhir"
                      : !evaluation.canBook
                        ? "Rentang Tanggal Penuh"
                        : "Terapkan Rentang Tanggal"}
                  </Button>
                </div>
              </div>
            </div>

            {showPromoBar && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#224F10]/20 bg-[#EAFFD0] px-4 py-2 text-xs">
                <div className="flex items-center gap-2.5 text-[#0D0D0D]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#224F10] text-[#B0E454]">
                    <Ticket className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    {activePromoCode ? (
                      <>
                        Bonus{" "}
                        <strong className="text-[#224F10]">
                          Free Drone Dokumentasi (“{activePromoCode}”)
                        </strong>{" "}
                        aktif untuk simulasi pencarian jadwal!
                      </>
                    ) : (
                      <>
                        Dapatkan{" "}
                        <strong className="text-[#224F10]">
                          Free Drone Dokumentasi
                        </strong>{" "}
                        dengan kode contoh{" "}
                        <strong className="text-[#224F10]">
                          “{WELCOME_PROMO_DEMO.code}”
                        </strong>{" "}
                        (Sample Promo).
                      </>
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPromo}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#224F10] px-2.5 py-1 text-xs font-bold text-[#B0E454] transition-colors hover:bg-[#17360a] cursor-pointer"
                  >
                    {copiedPromo ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Salin Kode</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPromoBar(false)}
                    aria-label="Sembunyikan banner promo kalender"
                    className="rounded-full p-1 text-[#224F10]/70 hover:bg-[#224F10]/10 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
