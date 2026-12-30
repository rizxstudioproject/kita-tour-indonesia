"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  Info,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type {
  DestinationItem,
  HeroSlide,
  TourPackageItem,
} from "@/types/travel";
import { formatIdr } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export type ActiveModalState =
  | { type: "video"; slide: HeroSlide }
  | { type: "package"; pkg: TourPackageItem }
  | { type: "destination"; destination: DestinationItem }
  | { type: "portal"; mode: "auth" | "agent" }
  | null;

interface InteractiveModalProps {
  modal: ActiveModalState;
  onClose: () => void;
  onFilterByDestination?: (slug: string) => void;
  onBookPackage?: (pkgSlug: string) => void;
}

export function InteractiveModal({
  modal,
  onClose,
  onFilterByDestination,
  onBookPackage,
}: InteractiveModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modal, onClose]);

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/70 p-5 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[30px] border border-[#224F10]/15 bg-[#F6FCEB] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela pratinjau"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#0D0D0D] transition-colors hover:bg-[#EAFFD0] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {modal.type === "video" && (
              <div>
                <Badge variant="forest">PRATINJAU VIDEO REEL (PLACEHOLDER)</Badge>
                <h3 className="mt-4 text-2xl font-extrabold text-[#0D0D0D]">
                  {modal.slide.videoPreviewTitle}
                </h3>
                <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl bg-[#0D0D0D]">
                  <Image
                    src={modal.slide.imageSrc}
                    alt={modal.slide.imageAlt}
                    fill
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0D0D0D]/45 p-6 text-center text-white">
                    <PlayCircle className="h-14 w-14 text-[#B0E454]" />
                    <p className="mt-3 text-sm font-semibold">
                      Video destinasi resmi akan ditautkan setelah aset
                      produksi disediakan oleh pemilik.
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#0D0D0D]/75">
                  {modal.slide.videoPreviewSummary}
                </p>
              </div>
            )}

            {modal.type === "destination" && (
              <div>
                <Badge variant="ivory">
                  DESTINASI DEMO · {modal.destination.region}
                </Badge>
                <h3 className="mt-3 text-2xl font-extrabold text-[#0D0D0D]">
                  {modal.destination.name}
                </h3>
                <div className="relative mt-4 h-52 overflow-hidden rounded-2xl bg-[#224F10]">
                  <Image
                    src={modal.destination.imageSrc}
                    alt={modal.destination.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#0D0D0D]/80">
                  {modal.destination.description}
                </p>
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#224F10]">
                    Sorotan Utama
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {modal.destination.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#224F10] ring-1 ring-[#224F10]/15"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    variant="forest"
                    size="md"
                    onClick={() => {
                      onFilterByDestination?.(modal.destination.slug);
                      onClose();
                    }}
                  >
                    <span>Lihat Contoh Paket Terkait</span>
                  </Button>
                  <Button variant="outlineDark" size="md" onClick={onClose}>
                    Tutup
                  </Button>
                </div>
              </div>
            )}

            {modal.type === "package" && (
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="lime">{modal.pkg.category}</Badge>
                  <Badge variant="ivory">
                    Sample Data · Bukan Inventaris Live
                  </Badge>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-[#0D0D0D]">
                  {modal.pkg.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#224F10]">
                  <MapPin className="h-3.5 w-3.5" />
                  {modal.pkg.destinationName}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 text-xs ring-1 ring-[#224F10]/10 sm:grid-cols-3">
                  <div>
                    <span className="text-[#0D0D0D]/60">Durasi</span>
                    <p className="mt-0.5 font-bold text-[#0D0D0D]">
                      {modal.pkg.durationLabel}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#0D0D0D]/60">Contoh Harga</span>
                    <p className="mt-0.5 font-bold text-[#224F10]">
                      {formatIdr(modal.pkg.demoPriceIdr)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#0D0D0D]/60">Contoh Sisa Kursi</span>
                    <p className="mt-0.5 font-bold text-[#0D0D0D]">
                      {modal.pkg.demoAvailableSeats} / {modal.pkg.demoCapacity}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#224F10]">
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{modal.pkg.nextSampleDate}</span>
                  <span>·</span>
                  <Users className="h-4 w-4 shrink-0" />
                  <span>Min. {modal.pkg.minParticipants} Peserta</span>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#224F10]">
                    Contoh Fasilitas Termasuk
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {modal.pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-center gap-2 text-sm text-[#0D0D0D]/80"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#224F10]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#B0E454] bg-[#EAFFD0]/70 p-3.5 text-xs leading-relaxed text-[#224F10]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Simulasi alur pengisian data pemesan, pemeriksaan peserta,
                    dan pratinjau metode pembayaran tersedia pada halaman
                    checkout berikut.
                  </span>
                </div>

                {onBookPackage && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button
                      variant="forest"
                      size="md"
                      onClick={() => onBookPackage(modal.pkg.slug)}
                    >
                      Lanjut Pemesanan & Pembayaran
                    </Button>
                    <Button variant="outlineDark" size="md" onClick={onClose}>
                      Tutup
                    </Button>
                  </div>
                )}
              </div>
            )}

            {modal.type === "portal" && (
              <div>
                <Badge variant="forest">
                  {modal.mode === "agent"
                    ? "PORTAL TRAVEL AGENT · ROADMAP"
                    : "AKUN PENGGUNA · ROADMAP"}
                </Badge>
                <h3 className="mt-4 text-2xl font-extrabold text-[#0D0D0D]">
                  {modal.mode === "agent"
                    ? "Pendaftaran Mitra Travel Agent"
                    : "Masuk atau Daftar Akun Wisatawan"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0D0D0D]/75">
                  {modal.mode === "agent"
                    ? "Portal aplikasi Travel Agent (dengan persetujuan admin, akses kuota bersama, dan pencatatan komisi) dijadwalkan pada Milestone 4 & 7 sesuai rencana implementasi."
                    : "Autentikasi aman berbasis database dan riwayat pemesanan pelanggan dijadwalkan pada Milestone 4 & 6 setelah konfirmasi provider database dan autentikasi."}
                </p>
                <div className="mt-5 flex items-start gap-3 rounded-2xl bg-white p-4 text-xs leading-relaxed text-[#0D0D0D]/75 ring-1 ring-[#224F10]/10">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#224F10]" />
                  <span>
                    Sesuai spesifikasi proyek, halaman utama Tahap 1 ini tidak
                    mensimulasikan login palsu atau transaksi pembayaran sebelum
                    backend terverifikasi siap.
                  </span>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button variant="forest" size="md" onClick={onClose}>
                    Mengerti
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
