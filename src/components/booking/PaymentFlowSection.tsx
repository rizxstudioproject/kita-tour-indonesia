"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  CreditCard,
  Edit3,
  FileText,
  Home,
  Info,
  Landmark,
  Lock,
  Printer,
  QrCode,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
  Wallet,
} from "lucide-react";
import { formatIdr } from "@/lib/utils/format";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  formatIndonesianDateRange,
  formatIndonesianShortDate,
} from "@/components/home/DepartureCalendarModal";

export interface PaymentChannelOption {
  id: string;
  name: string;
  shortCode: string;
  category: "va" | "card" | "qris" | "ewallet";
  primaryVisible: boolean;
  sampleAccountDisplay: string;
  quickAppLabel?: string;
  importantNote: string;
  atmSteps: string[];
  ibankingSteps: string[];
  mbankingSteps: string[];
}

const PAYMENT_CHANNELS: PaymentChannelOption[] = [
  {
    id: "card",
    name: "Pakai Kartu Kredit / Debit",
    shortCode: "CARD",
    category: "card",
    primaryVisible: true,
    sampleAccountDisplay: "Checkout 3DS Gateway (Simulasi UI)",
    importantNote:
      "Mendukung kartu berlogo Visa, Mastercard, dan JCB dengan otentikasi 3D Secure setelah payment gateway resmi pemilik diaktifkan.",
    atmSteps: [
      "Pembayaran kartu kredit/debit dilakukan langsung secara online melalui halaman 3D Secure gateway.",
    ],
    ibankingSteps: [
      "Pastikan fitur transaksi online (3D Secure / OTP) pada kartu Anda telah aktif.",
      "Masukkan detail kartu pada jendela payment gateway resmi saat tahap produksi aktif.",
    ],
    mbankingSteps: [
      "Buka aplikasi mobile banking penerbit kartu untuk memantau kode OTP / notifikasi otorisasi.",
    ],
  },
  {
    id: "bca_va",
    name: "BCA Virtual Account",
    shortCode: "BCA",
    category: "va",
    primaryVisible: true,
    sampleAccountDisplay: "78001 0000 0000 (Simulasi Demo)",
    quickAppLabel: "Panduan myBCA",
    importantNote:
      "Hanya berlaku dengan menggunakan akun BCA. Pembayaran melalui bank lain tidak diproses pada nomor Virtual Account khusus BCA.",
    atmSteps: [
      "Masukkan Kartu ATM BCA & PIN Anda.",
      "Pilih menu Transaksi Lainnya > Transfer > Ke Rekening BCA Virtual Account.",
      "Masukkan Nomor BCA Virtual Account resmi yang terbit saat gateway produksi aktif, lalu periksa rincian tagihan.",
      "Konfirmasi pembayaran dan simpan struk transaksi.",
    ],
    ibankingSteps: [
      "Login ke KlikBCA Individual.",
      "Pilih menu Transfer Dana > Transfer ke BCA Virtual Account.",
      "Masukkan nomor Virtual Account resmi, verifikasi nominal tagihan, lalu masukkan respon KeyBCA Appli 1.",
    ],
    mbankingSteps: [
      "Buka aplikasi BCA mobile atau myBCA, lalu pilih m-Transfer > BCA Virtual Account.",
      "Tempel nomor Virtual Account resmi, periksa nama merchant Kita Tour Indonesia & total pembayaran.",
      "Masukkan PIN m-BCA / myBCA untuk menyelesaikan transaksi.",
    ],
  },
  {
    id: "mandiri_va",
    name: "Mandiri Virtual Account",
    shortCode: "MANDIRI",
    category: "va",
    primaryVisible: true,
    sampleAccountDisplay: "88908 0000 0000 (Simulasi Demo)",
    quickAppLabel: "Panduan Livin'",
    importantNote:
      "Pembayaran diproses otomatis melalui menu Multipayment Bank Mandiri / Livin' by Mandiri saat gateway aktif.",
    atmSteps: [
      "Masukkan kartu ATM Mandiri dan PIN.",
      "Pilih menu Bayar/Beli > Multipayment.",
      "Masukkan kode perusahaan penyedia gateway & Nomor Virtual Account resmi, lalu konfirmasi nominal.",
    ],
    ibankingSteps: [
      "Masuk ke Mandiri Online / Internet Banking.",
      "Pilih menu Pembayaran > Multipayment dan masukkan Nomor Virtual Account resmi.",
    ],
    mbankingSteps: [
      "Login ke aplikasi Livin' by Mandiri.",
      "Pilih menu Bayar > masukkan atau cari penyedia Virtual Account, tempel Nomor VA resmi, dan masukkan PIN Livin'.",
    ],
  },
  {
    id: "bni_va",
    name: "BNI Virtual Account",
    shortCode: "BNI",
    category: "va",
    primaryVisible: false,
    sampleAccountDisplay: "82770 0000 0000 (Simulasi Demo)",
    quickAppLabel: "Panduan wondr BNI",
    importantNote:
      "Gunakan menu Virtual Account Billing pada wondr by BNI, BNI Mobile Banking, atau ATM BNI.",
    atmSteps: [
      "Pilih Menu Lain > Transfer > Rekening Tabungan > Virtual Account Billing.",
      "Masukkan nomor Virtual Account resmi dan konfirmasi tagihan yang tampil di layar.",
    ],
    ibankingSteps: [
      "Login BNI Internet Banking > Transaksi > Virtual Account Billing.",
      "Masukkan nomor VA resmi dan otorisasi dengan BNI e-Secure.",
    ],
    mbankingSteps: [
      "Buka aplikasi wondr by BNI / BNI Mobile Banking > pilih Transfer > Virtual Account Billing.",
      "Masukkan nomor VA resmi, cek total tagihan, dan konfirmasi PIN transaksi.",
    ],
  },
  {
    id: "bri_va",
    name: "BRI Virtual Account (BRIVA)",
    shortCode: "BRI",
    category: "va",
    primaryVisible: false,
    sampleAccountDisplay: "12889 0000 0000 (Simulasi Demo)",
    quickAppLabel: "Panduan BRImo",
    importantNote:
      "Mendukung pembayaran instan melalui aplikasi BRImo, ATM BRI, dan agen BRILink resmi.",
    atmSteps: [
      "Pilih Transaksi Lain > Pembayaran > Lainnya > BRIVA.",
      "Masukkan nomor BRIVA resmi dan tekan Ya untuk konfirmasi.",
    ],
    ibankingSteps: [
      "Masuk ke Internet Banking BRI > Pembayaran > BRIVA.",
      "Masukkan nomor BRIVA resmi dan masukkan password serta mToken.",
    ],
    mbankingSteps: [
      "Login aplikasi BRImo > pilih menu BRIVA > Tambah Transaksi Baru.",
      "Tempel nomor BRIVA resmi dan konfirmasi menggunakan PIN BRImo.",
    ],
  },
  {
    id: "qris",
    name: "QRIS Instan (M-Banking & E-Wallet)",
    shortCode: "QRIS",
    category: "qris",
    primaryVisible: false,
    sampleAccountDisplay: "QRIS Dinamis Merchant (Simulasi Demo)",
    importantNote:
      "Satu kode QRIS resmi dapat dipindai dari seluruh aplikasi mobile banking dan dompet digital yang mendukung standar QRIS Nasional.",
    atmSteps: [
      "Metode QRIS hanya dapat dibayar melalui pemindaian aplikasi mobile banking atau e-wallet pada ponsel Anda.",
    ],
    ibankingSteps: [
      "Unduh atau tampilkan kode QRIS di layar desktop, lalu pindai menggunakan kamera aplikasi pembayaran di ponsel.",
    ],
    mbankingSteps: [
      "Buka fitur Scan QRIS di aplikasi m-banking atau e-wallet Anda.",
      "Pindai kode QRIS resmi yang diterbitkan payment gateway, periksa nominal, lalu masukkan PIN.",
    ],
  },
  {
    id: "ewallet",
    name: "E-Wallet (GoPay / OVO / Dana)",
    shortCode: "EWALLET",
    category: "ewallet",
    primaryVisible: false,
    sampleAccountDisplay: "Deep-Link / Push Notifikasi E-Wallet (Simulasi)",
    importantNote:
      "Pastikan saldo dompet digital mencukupi sebelum melanjutkan otorisasi pembayaran pada aplikasi terkait.",
    atmSteps: [
      "Pembayaran e-wallet diproses langsung di aplikasi ponsel (tidak melalui mesin ATM).",
    ],
    ibankingSteps: [
      "Pilih dompet digital tujuan untuk menerima notifikasi push atau tautan otorisasi.",
    ],
    mbankingSteps: [
      "Konfirmasi notifikasi pembayaran pada aplikasi GoPay / OVO / Dana Anda dan masukkan PIN keamanan.",
    ],
  },
];

function formatCountdownParts(totalSeconds: number): {
  hh: string;
  mm: string;
  ss: string;
} {
  const clamped = Math.max(0, totalSeconds);
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return {
    hh: String(hours).padStart(2, "0"),
    mm: String(minutes).padStart(2, "0"),
    ss: String(seconds).padStart(2, "0"),
  };
}

function renderChannelBadge(channel: PaymentChannelOption) {
  if (channel.category === "card") {
    return (
      <span className="flex h-8 w-14 items-center justify-center rounded-lg border border-[#224F10]/15 bg-[#F6FCEB] text-[#224F10]">
        <CreditCard className="h-4 w-4" />
      </span>
    );
  }
  if (channel.category === "qris") {
    return (
      <span className="flex h-8 w-14 items-center justify-center rounded-lg border border-[#224F10]/15 bg-[#F6FCEB] text-[11px] font-black tracking-tight text-[#224F10]">
        QRIS
      </span>
    );
  }
  if (channel.category === "ewallet") {
    return (
      <span className="flex h-8 w-14 items-center justify-center rounded-lg border border-[#224F10]/15 bg-[#F6FCEB] text-[#224F10]">
        <Wallet className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span className="flex h-8 w-14 items-center justify-center rounded-lg border border-[#224F10]/15 bg-white text-[11px] font-black tracking-tight text-[#224F10] shadow-2xs">
      {channel.shortCode}
    </span>
  );
}

interface PaymentFlowSectionProps {
  tripTitle: string;
  locationBadge: string;
  durationLabel: string;
  pricePerPaxIdr: number;
  startDate: string;
  endDate: string;
  totalDays: number;
  participantsCount: number;
  bookerSummary: string;
  participantNames: string[];
  baseSubtotal: number;
  addonsTotal: number;
  grandTotal: number;
  promoCode: string;
  freeDroneActive: boolean;
  onEditCustomerData: () => void;
}

export function PaymentFlowSection({
  tripTitle,
  locationBadge,
  durationLabel,
  pricePerPaxIdr,
  startDate,
  endDate,
  totalDays,
  participantsCount,
  bookerSummary,
  participantNames,
  baseSubtotal,
  addonsTotal,
  grandTotal,
  promoCode,
  freeDroneActive,
  onEditCustomerData,
}: PaymentFlowSectionProps) {
  const [subStep, setSubStep] = useState<
    "select_method" | "instructions" | "invoice"
  >("select_method");
  const [selectedChannelId, setSelectedChannelId] = useState<string>("bca_va");
  const [showAllMethods, setShowAllMethods] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(59 * 60 + 15);
  const [priceBreakdownOpen, setPriceBreakdownOpen] = useState(false);
  const [tripDetailExpanded, setTripDetailExpanded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<
    "atm" | "ibanking" | "mbanking" | null
  >("mbanking");
  const [copiedVa, setCopiedVa] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [statusCheckMessage, setStatusCheckMessage] = useState<string | null>(
    null
  );
  const [orderSummaryDrawerOpen, setOrderSummaryDrawerOpen] = useState(false);

  const sampleOrderId = "KTI-261213-8904";
  const sampleInvoiceNumber = "INV/KTI/20261213/8904";

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = formatCountdownParts(remainingSeconds);

  const selectedChannel = useMemo(
    () =>
      PAYMENT_CHANNELS.find((c) => c.id === selectedChannelId) ??
      PAYMENT_CHANNELS[1],
    [selectedChannelId]
  );

  const visibleChannels = showAllMethods
    ? PAYMENT_CHANNELS
    : PAYMENT_CHANNELS.filter((c) => c.primaryVisible);

  const handleCopyText = async (
    text: string,
    setter: (v: boolean) => void
  ) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback no-op in restricted clipboard contexts
    }
    setter(true);
    window.setTimeout(() => setter(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Payment Sub-Stepper Bar (1. Pilih Metode — 2. Bayar — 3. Selesai) */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#224F10]/12 bg-white px-5 py-3.5 shadow-xs print:hidden">
        <ol className="flex flex-wrap items-center gap-3 text-xs font-extrabold sm:gap-5 sm:text-sm">
          <li className="inline-flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                subStep === "select_method"
                  ? "bg-[#224F10] text-[#B0E454]"
                  : "bg-[#EAFFD0] text-[#224F10]"
              }`}
            >
              {subStep !== "select_method" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                "1"
              )}
            </span>
            <span
              className={
                subStep === "select_method"
                  ? "text-[#0D0D0D]"
                  : "text-[#224F10]"
              }
            >
              Pilih Metode
            </span>
          </li>

          <span className="h-px w-6 bg-[#0D0D0D]/15 sm:w-10" />

          <li className="inline-flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                subStep === "instructions"
                  ? "bg-[#224F10] text-[#B0E454]"
                  : subStep === "invoice"
                    ? "bg-[#EAFFD0] text-[#224F10]"
                    : "bg-[#0D0D0D]/8 text-[#0D0D0D]/50"
              }`}
            >
              {subStep === "invoice" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                "2"
              )}
            </span>
            <span
              className={
                subStep === "instructions"
                  ? "text-[#0D0D0D]"
                  : subStep === "invoice"
                    ? "text-[#224F10]"
                    : "text-[#0D0D0D]/45"
              }
            >
              Bayar
            </span>
          </li>

          <span className="h-px w-6 bg-[#0D0D0D]/15 sm:w-10" />

          <li className="inline-flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                subStep === "invoice"
                  ? "bg-[#224F10] text-[#B0E454]"
                  : "bg-[#0D0D0D]/8 text-[#0D0D0D]/45"
              }`}
            >
              3
            </span>
            <span
              className={
                subStep === "invoice"
                  ? "text-[#0D0D0D]"
                  : "text-[#0D0D0D]/45"
              }
            >
              Selesai & Invoice
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={onEditCustomerData}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#224F10]/20 px-3 py-1 text-xs font-bold text-[#224F10] hover:bg-[#EAFFD0] cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5" />
          <span>Ubah Data Peserta</span>
        </button>
      </div>

      {/* SCREEN 3: INVOICE & E-VOUCHER PREVIEW */}
      {subStep === "invoice" ? (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="invoice-print-sheet mx-auto max-w-4xl overflow-hidden rounded-[28px] border border-[#224F10]/20 bg-white shadow-[0_24px_60px_rgba(34,79,16,0.12)]"
        >
          {/* Top Simulation Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#224F10] px-6 py-3 text-xs text-[#EAFFD0]">
            <span className="inline-flex items-center gap-2 font-bold">
              <Sparkles className="h-4 w-4 text-[#B0E454]" />
              <span>
                PRATINJAU INVOICE DEMO (SIMULASI UI — BUKAN BUKTI PEMBAYARAN
                LIVE)
              </span>
            </span>
            <span className="rounded-full bg-[#B0E454] px-3 py-0.5 text-[11px] font-black text-[#0D0D0D]">
              Terbit (Simulasi)
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {/* Invoice Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#0D0D0D]/10 pb-6 sm:flex-row sm:items-start">
              <div>
                <Logo variant="dark" />
                <p className="mt-2 text-xs text-[#0D0D0D]/60">
                  Kita Tour Indonesia · Sumatera Barat & Nusantara
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-[#224F10]">
                  INVOICE PERJALANAN
                </p>
                <p className="mt-0.5 font-mono text-base font-black text-[#0D0D0D]">
                  {sampleInvoiceNumber}
                </p>
                <p className="mt-1 text-xs text-[#0D0D0D]/60">
                  Order ID: <strong>{sampleOrderId}</strong> · Tanggal Terbit:{" "}
                  <strong>13 Des 2026</strong>
                </p>
              </div>
            </div>

            {/* Booker & Trip Info Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F6FCEB] p-4 ring-1 ring-[#224F10]/12">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#224F10]">
                  Ditagihkan Kepada
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-[#0D0D0D]">
                  {bookerSummary}
                </p>
                <p className="mt-2 text-xs font-bold text-[#0D0D0D]/70">
                  Daftar Peserta ({participantsCount} Orang):
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#0D0D0D]/75">
                  {participantNames.map((name, i) => (
                    <li key={i}>{name}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F6FCEB] p-4 ring-1 ring-[#224F10]/12">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#224F10]">
                  Rincian Perjalanan
                </p>
                <p className="mt-1.5 text-sm font-extrabold text-[#0D0D0D]">
                  {tripTitle}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#224F10]">
                  {locationBadge}
                </p>
                <div className="mt-2.5 space-y-1 text-xs text-[#0D0D0D]/75">
                  <p>
                    Jadwal:{" "}
                    <strong>
                      {formatIndonesianDateRange(startDate, endDate)}
                    </strong>{" "}
                    ({durationLabel})
                  </p>
                  <p>
                    Metode Pembayaran: <strong>{selectedChannel.name}</strong>
                  </p>
                  {freeDroneActive && (
                    <p className="font-bold text-[#224F10]">
                      ✓ Bonus Promo {promoCode}: Free Drone Dokumentasi
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Itemized Billing Table */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#0D0D0D]/10">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F6FCEB] text-[11px] font-extrabold uppercase tracking-wider text-[#224F10]">
                  <tr>
                    <th className="px-4 py-3">Deskripsi Layanan</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-right">Harga Satuan</th>
                    <th className="px-4 py-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0D0D0D]/8 bg-white">
                  <tr>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-[#0D0D0D]">{tripTitle}</p>
                      <p className="text-[11px] text-[#0D0D0D]/60">
                        {formatIndonesianDateRange(startDate, endDate)} ·{" "}
                        {durationLabel}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-center font-semibold">
                      {participantsCount} Pax
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold">
                      {formatIdr(pricePerPaxIdr)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-[#0D0D0D]">
                      {formatIdr(baseSubtotal)}
                    </td>
                  </tr>

                  {addonsTotal > 0 && (
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[#0D0D0D]">
                        Fasilitas Ekstra Tambahan
                      </td>
                      <td className="px-4 py-3.5 text-center">1</td>
                      <td className="px-4 py-3.5 text-right">
                        {formatIdr(addonsTotal)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-bold">
                        {formatIdr(addonsTotal)}
                      </td>
                    </tr>
                  )}

                  {freeDroneActive && (
                    <tr className="bg-[#F6FCEB]/60">
                      <td className="px-4 py-3 font-bold text-[#224F10]">
                        Bonus Promo: Free Drone Dokumentasi ({promoCode})
                      </td>
                      <td className="px-4 py-3 text-center">1</td>
                      <td className="px-4 py-3 text-right">Rp 0</td>
                      <td className="px-4 py-3 text-right font-extrabold text-[#224F10]">
                        GRATIS
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot className="border-t-2 border-[#224F10]/20 bg-[#EAFFD0]/55">
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-4 text-right text-sm font-extrabold text-[#0D0D0D]"
                    >
                      Total Tagihan (Contoh Estimasi)
                    </td>
                    <td className="px-4 py-4 text-right text-lg font-black text-[#224F10]">
                      {formatIdr(grandTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Footer Disclaimer & Actions */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#0D0D0D]/10 pt-5 sm:flex-row sm:items-center print:hidden">
              <button
                type="button"
                onClick={() => setSubStep("instructions")}
                className="text-xs font-extrabold text-[#224F10] hover:underline cursor-pointer"
              >
                ← Kembali ke Instruksi Pembayaran
              </button>

              <div className="flex flex-wrap items-center gap-3 print:hidden">
                <Button
                  variant="outlineDark"
                  size="md"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" />
                  <span>Cetak / Simpan PDF</span>
                </Button>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#224F10] px-5 py-2.5 text-sm font-bold text-[#B0E454] shadow-sm transition-colors hover:bg-[#17360a]"
                >
                  <Home className="h-4 w-4" />
                  <span>Kembali ke Beranda</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      ) : (
        /* Main 2-Column Payment Layout (Screens 1 & 2) */
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT PAYMENT COLUMN */}
        <div className="space-y-4 lg:col-span-8">
          {/* Hold Timer Bar ("Selesaikan sebelum 00 : 59 : 13") */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#224F10]/12 bg-white px-5 py-3.5 shadow-xs">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#224F10]" />
              <span className="text-sm font-bold text-[#0D0D0D]">
                Selesaikan sebelum
              </span>
              <span className="rounded-full bg-[#F6FCEB] px-2 py-0.5 text-[10px] font-bold text-[#224F10]">
                Simulasi Hold Kuota
              </span>
            </div>

            <div
              aria-label="Sisa waktu simulasi tahan kuota"
              className="flex items-center gap-1 font-mono text-xs font-black"
            >
              <span className="rounded-lg bg-[#224F10] px-2 py-1 text-[#B0E454]">
                {countdown.hh}
              </span>
              <span className="font-bold text-[#224F10]">:</span>
              <span className="rounded-lg bg-[#224F10] px-2 py-1 text-[#B0E454]">
                {countdown.mm}
              </span>
              <span className="font-bold text-[#224F10]">:</span>
              <span className="rounded-lg bg-[#224F10] px-2 py-1 text-[#B0E454]">
                {countdown.ss}
              </span>
            </div>
          </div>

          {subStep === "select_method" ? (
            <>
              {/* Member / Benefit Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#224F10] via-[#1b400d] to-[#2c6316] px-5 py-3.5 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B0E454] text-[#0D0D0D]">
                    <Ticket className="h-4 w-4" />
                  </span>
                  <p className="text-xs font-semibold sm:text-sm">
                    Bonus <strong>Free Drone Dokumentasi</strong> sudah tercatat
                    pada draft pesanan ini.
                  </p>
                </div>
                <span className="rounded-xl bg-white/15 px-3 py-1 text-xs font-bold text-[#EAFFD0]">
                  Kode: {promoCode}
                </span>
              </div>

              {/* Metode Pembayaran Selection Card */}
              <section className="rounded-[24px] border border-[#224F10]/12 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#0D0D0D]/8 pb-4">
                  <h2 className="text-base font-extrabold text-[#0D0D0D] sm:text-lg">
                    Metode Pembayaran
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#224F10]">
                    <ShieldCheck className="h-4 w-4 text-[#224F10]" />
                    <span>100% Security Guarantee</span>
                  </span>
                </div>

                <div className="mt-2 divide-y divide-[#0D0D0D]/8">
                  {visibleChannels.map((channel) => {
                    const isChecked = channel.id === selectedChannelId;
                    return (
                      <label
                        key={channel.id}
                        className={`flex items-center justify-between gap-4 rounded-xl px-3 py-4 transition-colors cursor-pointer ${
                          isChecked
                            ? "bg-[#F5FCE9]"
                            : "hover:bg-[#0D0D0D]/[0.02]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <input
                            type="radio"
                            name="payment-channel"
                            checked={isChecked}
                            onChange={() => setSelectedChannelId(channel.id)}
                            className="h-4.5 w-4.5 accent-[#224F10]"
                          />
                          {renderChannelBadge(channel)}
                          <span
                            className={`text-sm ${
                              isChecked
                                ? "font-extrabold text-[#0D0D0D]"
                                : "font-semibold text-[#0D0D0D]/80"
                            }`}
                          >
                            {channel.name}
                          </span>
                        </div>

                        {isChecked && (
                          <Badge variant="ivory" className="hidden sm:inline-flex">
                            Dipilih
                          </Badge>
                        )}
                      </label>
                    );
                  })}
                </div>

                {/* Lihat semua toggle */}
                <div className="mt-3 border-t border-dashed border-[#0D0D0D]/12 pt-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllMethods((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#224F10] hover:underline cursor-pointer"
                  >
                    <span>
                      {showAllMethods
                        ? "Sembunyikan sebagian metode"
                        : "Lihat semua metode pembayaran"}
                    </span>
                    {showAllMethods ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </section>

              {/* Informasi Penting Box */}
              <div className="rounded-2xl border border-[#224F10]/12 bg-white/80 p-4 text-xs leading-relaxed text-[#0D0D0D]/75">
                <p className="font-extrabold text-[#0D0D0D]">
                  Informasi Penting
                </p>
                <p className="mt-1">{selectedChannel.importantNote}</p>
              </div>
            </>
          ) : (
            /* SCREEN B: INSTRUKSI PEMBAYARAN */
            <>
              <section className="rounded-[24px] border border-[#224F10]/12 bg-white p-5 shadow-xs sm:p-7">
                {/* Header + Deadline Box */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0D0D0D]/8 pb-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0D0D0D]">
                      Instruksi Pembayaran
                    </h2>
                    <p className="mt-1 text-xs text-[#0D0D0D]/60">
                      Pratinjau instruksi pembayaran untuk metode yang dipilih.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F6FCEB] px-3.5 py-2 text-right ring-1 ring-[#224F10]/12">
                    <span className="block text-[11px] text-[#0D0D0D]/60">
                      Batas Waktu Simulasi
                    </span>
                    <span className="text-xs font-extrabold text-[#0D0D0D]">
                      1 Jam sejak pemesanan dibuat
                    </span>
                  </div>
                </div>

                {/* Total Pembayaran Row */}
                <div className="mt-5">
                  <span className="block text-xs font-bold text-[#0D0D0D]/70">
                    Total Pembayaran (Contoh Estimasi)
                  </span>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="flex flex-1 items-center justify-between rounded-xl bg-[#F6FCEB] px-4 py-3 ring-1 ring-[#224F10]/15">
                      <span className="text-lg font-black text-[#0D0D0D]">
                        {formatIdr(grandTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(String(grandTotal), setCopiedAmount)
                        }
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#224F10] hover:underline cursor-pointer"
                      >
                        {copiedAmount ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Nominal</span>
                          </>
                        )}
                      </button>
                    </div>

                    {selectedChannel.quickAppLabel && (
                      <button
                        type="button"
                        onClick={() => setOpenAccordion("mbanking")}
                        className="shrink-0 rounded-xl bg-[#224F10] px-5 py-3.5 text-xs font-extrabold text-[#B0E454] transition-colors hover:bg-[#17360a] cursor-pointer"
                      >
                        {selectedChannel.quickAppLabel}
                      </button>
                    )}
                  </div>
                </div>

                {/* Atau Transfer ke / Virtual Account Display */}
                <div className="mt-6">
                  <span className="block text-xs font-bold text-[#0D0D0D]/70">
                    Detail Tujuan Pembayaran (Simulasi UI)
                  </span>

                  <div className="mt-2.5 flex items-center gap-3">
                    {renderChannelBadge(selectedChannel)}
                    <span className="text-sm font-bold text-[#0D0D0D]">
                      {selectedChannel.name}
                    </span>
                  </div>

                  {selectedChannel.category === "qris" ? (
                    <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#224F10]/30 bg-[#F6FCEB] p-6 text-center">
                      <QrCode className="h-24 w-24 text-[#224F10]" />
                      <p className="mt-2 text-xs font-extrabold text-[#224F10]">
                        Placeholder QRIS Dinamis (Mode Simulasi)
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#0D0D0D]/60">
                        Kode QRIS resmi akan diterbitkan otomatis oleh payment
                        gateway setelah diaktifkan pemilik.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F6FCEB] px-4 py-3.5 ring-1 ring-[#224F10]/15">
                      <span className="font-mono text-base font-extrabold tracking-wide text-[#0D0D0D]">
                        {selectedChannel.sampleAccountDisplay}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(
                            selectedChannel.sampleAccountDisplay,
                            setCopiedVa
                          )
                        }
                        aria-label="Salin nomor simulasi"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#224F10] ring-1 ring-[#224F10]/15 hover:bg-[#EAFFD0] cursor-pointer"
                      >
                        {copiedVa ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Warning strip */}
                  <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      Nomor di atas adalah{" "}
                      <strong>simulasi antarmuka (demo)</strong> — mohon tidak
                      melakukan transfer dana nyata. Nomor Virtual Account resmi
                      akan dibuat otomatis setelah payment gateway pemilik
                      terhubung.
                    </span>
                  </div>
                </div>

                {/* Cara Membayar Accordions */}
                <div className="mt-6">
                  <h3 className="text-sm font-extrabold text-[#0D0D0D]">
                    Cara Membayar
                  </h3>

                  <div className="mt-3 divide-y divide-[#0D0D0D]/10 overflow-hidden rounded-2xl border border-[#0D0D0D]/12">
                    {(
                      [
                        {
                          key: "atm",
                          title: "Transfer Melalui ATM",
                          steps: selectedChannel.atmSteps,
                        },
                        {
                          key: "ibanking",
                          title: "Transfer Melalui Internet Banking",
                          steps: selectedChannel.ibankingSteps,
                        },
                        {
                          key: "mbanking",
                          title: "Transfer Melalui Mobile Banking",
                          steps: selectedChannel.mbankingSteps,
                        },
                      ] as const
                    ).map((section) => {
                      const isOpen = openAccordion === section.key;
                      return (
                        <div key={section.key} className="bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(isOpen ? null : section.key)
                            }
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs font-extrabold text-[#0D0D0D] hover:bg-[#F6FCEB]/60 sm:text-sm cursor-pointer"
                          >
                            <span>{section.title}</span>
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4 text-[#224F10]" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-[#0D0D0D]/50" />
                            )}
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                className="overflow-hidden"
                              >
                                <ol className="list-decimal space-y-1.5 bg-[#F6FCEB]/55 px-8 pb-4 pt-2 text-xs leading-relaxed text-[#0D0D0D]/80">
                                  {section.steps.map((st, idx) => (
                                    <li key={idx}>{st}</li>
                                  ))}
                                </ol>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cek Status Pembayaran & Terbitkan Invoice Preview */}
                <div className="mt-6">
                  <p className="text-[11px] text-[#0D0D0D]/55">
                    Klik tombol di bawah untuk memeriksa status verifikasi
                    server-side atau melihat pratinjau invoice pesanan Anda.
                  </p>

                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        setStatusCheckMessage(
                          "Status Pesanan: MENUNGGU PEMBAYARAN / GATEWAY BELUM AKTIF (PENDING). Status lunas otomatis diberikan setelah webhook payment gateway resmi terverifikasi."
                        )
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EAFFD0] px-4 py-3 text-xs font-extrabold text-[#224F10] ring-1 ring-[#224F10]/20 transition-colors hover:bg-[#B0E454] cursor-pointer"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span>Cek status pembayaran</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubStep("invoice");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#224F10] px-4 py-3 text-xs font-extrabold text-[#B0E454] shadow-sm transition-colors hover:bg-[#17360a] cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Terbitkan Invoice (Preview)</span>
                    </button>
                  </div>

                  {statusCheckMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-xl border border-[#224F10]/25 bg-[#F5FCE9] p-3.5 text-xs leading-relaxed text-[#224F10]"
                    >
                      {statusCheckMessage}
                    </motion.div>
                  )}
                </div>
              </section>

              {/* Bottom Action Footer Card ("Ganti Metode Pembayaran" & "Lihat daftar pesanan") */}
              <div className="rounded-[24px] border border-[#224F10]/12 bg-white p-5 shadow-xs">
                <p className="flex items-center gap-2 text-xs text-[#0D0D0D]/65">
                  <Info className="h-4 w-4 shrink-0 text-[#224F10]" />
                  <span>
                    Setelah pembayaran diverifikasi server, e-voucher perjalanan
                    dan bukti pembayaran akan dikirim ke alamat email terdaftar.
                  </span>
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                  <Button
                    variant="outlineDark"
                    size="md"
                    onClick={() => {
                      setStatusCheckMessage(null);
                      setSubStep("select_method");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Ganti Metode Pembayaran
                  </Button>

                  <Button
                    variant="forest"
                    size="md"
                    onClick={() => setOrderSummaryDrawerOpen(true)}
                  >
                    Lihat Ringkasan Pesanan
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT PAYMENT SIDEBAR ("Order ID", Trip Card, Promo, Total & "Bayar Sekarang") */}
        <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-[24px] border border-[#224F10]/15 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#0D0D0D]/60">
              <span>Order ID (Draft): {sampleOrderId}</span>
              <Badge variant="ivory" className="text-[10px]">
                Pending
              </Badge>
            </div>

            {/* Highlighted Trip Summary Box */}
            <div className="mt-3 overflow-hidden rounded-2xl border border-[#224F10]/25">
              <div className="bg-[#224F10] px-3.5 py-2 text-[11px] font-bold text-[#B0E454]">
                {freeDroneActive
                  ? "✓ Termasuk Bonus Free Drone Dokumentasi"
                  : "Jadwal Keberangkatan Terpilih"}
              </div>

              <button
                type="button"
                onClick={() => setTripDetailExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between gap-2 bg-[#F6FCEB] px-3.5 py-3 text-left cursor-pointer"
              >
                <div>
                  <p className="text-[11px] font-bold text-[#224F10]">
                    {locationBadge}
                  </p>
                  <p className="text-sm font-extrabold text-[#0D0D0D]">
                    {tripTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0D0D0D]/65">
                    {formatIndonesianDateRange(startDate, endDate)} ·{" "}
                    {durationLabel} · {participantsCount} Pax
                  </p>
                </div>
                {tripDetailExpanded ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[#224F10]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#224F10]" />
                )}
              </button>

              {tripDetailExpanded && (
                <div className="space-y-2 border-t border-[#224F10]/10 bg-white px-3.5 py-3 text-xs text-[#0D0D0D]/75">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#224F10]" />
                    <span>
                      {formatIndonesianShortDate(startDate)} –{" "}
                      {formatIndonesianShortDate(endDate)}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#224F10]" />
                    <span>Pemesan: {bookerSummary}</span>
                  </p>
                  <div className="pt-1">
                    <span className="font-bold text-[#0D0D0D]">Peserta:</span>
                    <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                      {participantNames.map((name, i) => (
                        <li key={i}>{name}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Promo Indicator Row */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#224F10]/15 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-bold text-[#0D0D0D]">
                <Landmark className="h-3.5 w-3.5 text-[#224F10]" />
                <span>Metode: {selectedChannel.shortCode}</span>
              </span>
              <span className="font-bold text-[#224F10]">
                {selectedChannel.name.split(" ")[0]}
              </span>
            </div>

            {/* Total Pembayaran Accordion */}
            <div className="mt-4 border-t border-[#0D0D0D]/10 pt-4">
              <button
                type="button"
                onClick={() => setPriceBreakdownOpen((prev) => !prev)}
                className="flex w-full items-center justify-between text-left cursor-pointer"
              >
                <span className="text-sm font-bold text-[#0D0D0D]">
                  Total Pembayaran
                </span>
                <span className="inline-flex items-center gap-1 text-lg font-black text-[#224F10]">
                  <span>{formatIdr(grandTotal)}</span>
                  {priceBreakdownOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {priceBreakdownOpen && (
                <div className="mt-3 space-y-1.5 rounded-xl bg-[#F6FCEB] p-3 text-xs text-[#0D0D0D]/75">
                  <div className="flex justify-between">
                    <span>
                      Paket ({participantsCount}× {formatIdr(pricePerPaxIdr)})
                    </span>
                    <strong className="text-[#0D0D0D]">
                      {formatIdr(baseSubtotal)}
                    </strong>
                  </div>
                  {addonsTotal > 0 && (
                    <div className="flex justify-between">
                      <span>Fasilitas Ekstra</span>
                      <strong className="text-[#0D0D0D]">
                        {formatIdr(addonsTotal)}
                      </strong>
                    </div>
                  )}
                  {freeDroneActive && (
                    <div className="flex justify-between text-[#224F10]">
                      <span>Free Drone ({promoCode})</span>
                      <strong>GRATIS</strong>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Primary CTA on Step 1 ("Bayar Sekarang" -> transitions to Screen B Instruksi Pembayaran) */}
            {subStep === "select_method" && (
              <div className="mt-5">
                <Button
                  variant="forest"
                  size="lg"
                  onClick={() => {
                    setSubStep("instructions");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full py-3.5 text-base"
                >
                  Bayar Sekarang
                </Button>
                <p className="mt-2.5 text-center text-[11px] leading-relaxed text-[#0D0D0D]/55">
                  Dengan menekan tombol bayar, Anda membuka simulasi instruksi
                  pembayaran untuk metode{" "}
                  <strong>{selectedChannel.name}</strong>.
                </p>
              </div>
            )}
          </div>
        </aside>
        </div>
      )}

      {/* Draft Order Summary Modal when clicking "Lihat Ringkasan Pesanan" */}
      <AnimatePresence>
        {orderSummaryDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderSummaryDrawerOpen(false)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[26px] border border-[#224F10]/15 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Badge variant="ivory">DRAFT PESANAN SESI INI</Badge>
                <span className="font-mono text-xs font-bold text-[#224F10]">
                  {sampleOrderId}
                </span>
              </div>

              <p className="mt-2 text-xs font-bold text-[#224F10]">
                {locationBadge}
              </p>
              <h3 className="mt-0.5 text-xl font-extrabold text-[#0D0D0D]">
                {tripTitle}
              </h3>
              <p className="mt-1 text-xs text-[#0D0D0D]/65">
                {formatIndonesianDateRange(startDate, endDate)} ({durationLabel} /{" "}
                {totalDays} Hari) · {participantsCount} Peserta
              </p>

              <div className="mt-4 space-y-2.5 rounded-2xl bg-[#F6FCEB] p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#0D0D0D]/60">Status Pembayaran</span>
                  <strong className="text-amber-800">
                    Menunggu Pembayaran (Simulasi)
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D0D0D]/60">Metode Dipilih</span>
                  <strong className="text-[#0D0D0D]">
                    {selectedChannel.name}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D0D0D]/60">Pemesan</span>
                  <strong className="text-[#0D0D0D]">{bookerSummary}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D0D0D]/60">Bonus Promo</span>
                  <strong className="text-[#224F10]">
                    {freeDroneActive ? "Free Drone Dokumentasi" : "-"}
                  </strong>
                </div>
                <div className="flex justify-between border-t border-[#224F10]/10 pt-2.5 text-sm">
                  <span className="font-bold text-[#0D0D0D]">Total</span>
                  <strong className="font-black text-[#224F10]">
                    {formatIdr(grandTotal)}
                  </strong>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#0D0D0D]/60">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#224F10]" />
                <span>
                  Halaman Daftar Pesanan Akun Pelanggan yang terhubung ke
                  database PostgreSQL akan diaktifkan pada Milestone 4 & 6.
                </span>
              </p>

              <div className="mt-5 flex justify-end">
                <Button
                  variant="forest"
                  size="md"
                  onClick={() => setOrderSummaryDrawerOpen(false)}
                >
                  Tutup
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
