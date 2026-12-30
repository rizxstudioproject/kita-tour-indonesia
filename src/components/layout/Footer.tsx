"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  CarFront,
  Clock,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/brand";
import { Logo } from "@/components/ui/Logo";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { useParallaxMotion } from "@/hooks/useParallaxMotion";

type OfficeKey = "bukittinggi" | "bandung";

const OFFICE_MAPS: Record<
  OfficeKey,
  {
    label: string;
    shortTitle: string;
    address: string;
    embedUrl: string;
    externalUrl: string;
  }
> = {
  bukittinggi: {
    label: "Bukittinggi",
    shortTitle: "Kantor Bukittinggi (Sumbar)",
    address: SITE_CONFIG.contactPlaceholder.bukittinggiAddress,
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=100.369%2C-0.314%2C100.388%2C-0.297&layer=mapnik&marker=-0.3055%2C100.3785",
    externalUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Melati+No.+24,+Campago+Guguk+Bulek,+Kota+Bukittinggi,+Sumatera+Barat+26117",
  },
  bandung: {
    label: "Bandung",
    shortTitle: "Kantor Bandung (Jabar)",
    address: SITE_CONFIG.contactPlaceholder.bandungAddress,
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=107.605%2C-6.889%2C107.624%2C-6.872&layer=mapnik&marker=-6.8805%2C107.6145",
    externalUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Kanayakan+Bawah+Blk.+D+No.+47,+Dago,+Kota+Bandung,+Jawa+Barat+40135",
  },
};

export function Footer() {
  const [activeOffice, setActiveOffice] = useState<OfficeKey>("bukittinggi");
  const currentOffice = OFFICE_MAPS[activeOffice];
  const footerRef = useRef<HTMLElement>(null);
  const panoramaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useParallaxMotion({
    containerRef: footerRef,
    targetRef: panoramaRef,
    mouseStrengthX: 22,
    mouseStrengthY: 12,
    scrollStrength: 24,
    baseScale: 1.06,
    disabled: prefersReducedMotion,
  });

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#224F10]/10 bg-gradient-to-b from-white via-[#F6FCEB] to-[#EAF8D6] text-[#0D0D0D]"
    >
      {/* Top Structured Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1: Brand + Tagline + Socials */}
          <div className="lg:col-span-3">
            <Logo variant="dark" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#0D0D0D]/70 sm:text-sm">
              {SITE_CONFIG.description}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://wa.me/6282111101146"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Kita Tour Indonesia"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#224F10] shadow-2xs transition-colors hover:bg-[#B0E454] hover:text-[#0D0D0D]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactPlaceholder.email}`}
                aria-label="Email Kita Tour Indonesia"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#224F10] shadow-2xs transition-colors hover:bg-[#B0E454] hover:text-[#0D0D0D]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#destinasi"
                aria-label="Instagram Kita Tour Indonesia"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#224F10]/15 bg-white text-[#224F10] shadow-2xs transition-colors hover:bg-[#B0E454] hover:text-[#0D0D0D]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Layanan Utama */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#224F10]">
              Layanan Utama
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#0D0D0D]/80">
              <li className="flex items-start gap-2">
                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#224F10]" />
                <span>Paket Tour 3D2N, 4D3N &amp; 5D4N</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPinned className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#224F10]" />
                <span>Sumatera Barat, Bandung &amp; Jakarta</span>
              </li>
              <li className="flex items-start gap-2">
                <CarFront className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#224F10]" />
                <span>Rental Mobil &amp; Transfer Kereta</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Lokasi & Kontak */}
          <div className="sm:col-span-6 lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#224F10]">
              Lokasi & Kontak
            </h3>
            <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#0D0D0D]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#224F10]" />
                <div>
                  <span className="font-bold text-[#0D0D0D]">
                    Bukittinggi (Sumatera Barat):
                  </span>{" "}
                  <span>{SITE_CONFIG.contactPlaceholder.bukittinggiAddress}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#224F10]" />
                <div>
                  <span className="font-bold text-[#0D0D0D]">
                    Bandung (Jawa Barat):
                  </span>{" "}
                  <span>{SITE_CONFIG.contactPlaceholder.bandungAddress}</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#224F10]" />
                <a
                  href="https://wa.me/6282111101146"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#224F10] hover:underline"
                >
                  {SITE_CONFIG.contactPlaceholder.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#224F10]" />
                <a
                  href={`mailto:${SITE_CONFIG.contactPlaceholder.email}`}
                  className="font-semibold text-[#0D0D0D] hover:text-[#224F10] hover:underline"
                >
                  {SITE_CONFIG.contactPlaceholder.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#224F10]" />
                <span>{SITE_CONFIG.contactPlaceholder.hours}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Office Map (Landscape on mobile, 1:1 square on desktop) */}
          <div className="lg:col-span-3 flex flex-col lg:items-end">
            <div className="w-full lg:max-w-[240px]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.14em] text-[#224F10]">
                  Peta Kantor
                </span>
                <div className="inline-flex rounded-full bg-white p-0.5 ring-1 ring-[#224F10]/15">
                  {(["bukittinggi", "bandung"] as OfficeKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveOffice(key)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition-colors cursor-pointer ${
                        activeOffice === key
                          ? "bg-[#224F10] text-[#B0E454]"
                          : "text-[#0D0D0D]/65 hover:text-[#0D0D0D]"
                      }`}
                    >
                      {OFFICE_MAPS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Landscape on mobile/tablet, 1:1 square on desktop + Clean Action Strip */}
              <div className="overflow-hidden rounded-2xl border border-[#224F10]/18 bg-white shadow-[0_14px_34px_rgba(34,79,16,0.12)]">
                <div className="relative aspect-[16/10] w-full lg:aspect-square">
                  <iframe
                    key={activeOffice}
                    title={currentOffice.shortTitle}
                    src={currentOffice.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#224F10]/10 bg-[#F7FCEB] px-3 py-2">
                  <span className="truncate text-[11px] font-semibold text-[#0D0D0D]/75">
                    {currentOffice.shortTitle}
                  </span>
                  <a
                    href={currentOffice.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#224F10] px-2.5 py-1 text-[10px] font-extrabold text-[#B0E454] shadow-sm transition-transform hover:scale-105"
                  >
                    <span>Buka Maps</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Split Copyright & Credit Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#224F10]/10 pt-5 text-xs font-semibold text-[#0D0D0D]/65 sm:mt-12 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.name}.
          </span>
          <span>
            Design &amp; Web Dev by{" "}
            <span className="font-bold text-[#224F10]">Rizx Studio</span>
          </span>
        </div>
      </div>

      {/* Real Harau Valley Panoramic Cutout with Drifting Clouds, Dark Forest Green Cliffs & Parallax */}
      <div
        aria-hidden="true"
        className="relative mt-4 w-full overflow-hidden"
      >
        {/* Animated drifting mist clouds floating across the dark cliffs & valley */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          <div className="cloud-drift-slow absolute -left-1/4 top-8 flex w-[150%] items-center justify-around opacity-90 sm:top-12">
            <div className="h-14 w-64 rounded-full bg-white/80 blur-xl sm:h-20 sm:w-96" />
            <div className="h-12 w-56 rounded-full bg-[#EAFFD0]/85 blur-xl sm:h-16 sm:w-80" />
            <div className="h-16 w-72 rounded-full bg-white/75 blur-2xl sm:h-24 sm:w-[420px]" />
          </div>
          <div className="cloud-drift-fast absolute -left-1/4 top-16 flex w-[150%] items-center justify-around opacity-80 sm:top-20">
            <div className="h-10 w-52 rounded-full bg-white/75 blur-xl sm:h-14 sm:w-72" />
            <div className="h-12 w-64 rounded-full bg-[#F7FCEB]/85 blur-2xl sm:h-16 sm:w-96" />
            <div className="h-10 w-48 rounded-full bg-white/70 blur-xl sm:h-14 sm:w-80" />
          </div>
        </div>

        <div ref={panoramaRef} className="relative z-10 w-full origin-bottom will-change-transform">
          <Image
            src="/images/brand/footer-harau-panorama.png"
            alt="Panorama tebing dan sawah Lembah Harau, Sumatera Barat"
            width={1024}
            height={254}
            sizes="100vw"
            priority
            className="block h-auto w-full object-cover object-bottom brightness-[0.66] contrast-[1.14] saturate-[0.86]"
          />
          {/* Bottom-only Forest Green gradient so top sky remains 100% seamless */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#18380B]/70 via-[#224F10]/30 to-transparent" />
        </div>
      </div>
    </footer>
  );
}
