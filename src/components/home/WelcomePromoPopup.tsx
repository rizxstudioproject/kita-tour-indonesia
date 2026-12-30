"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Check, Copy, Sparkles, Video, X } from "lucide-react";
import { WELCOME_PROMO_DEMO } from "@/features/demo-data/west-sumatra";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface WelcomePromoPopupProps {
  open: boolean;
  onClose: () => void;
  onClaimAndOpenCalendar: (promoCode: string) => void;
}

function DroneIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rotors */}
      <circle
        cx="7"
        cy="7"
        r="4.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      <circle
        cx="25"
        cy="7"
        r="4.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      <circle
        cx="7"
        cy="25"
        r="4.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      <circle
        cx="25"
        cy="25"
        r="4.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      {/* Arms */}
      <path
        d="M9.5 9.5L13 13M22.5 9.5L19 13M9.5 22.5L13 19M22.5 22.5L19 19"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Body + gimbal lens */}
      <rect
        x="11.5"
        y="12"
        width="9"
        height="8"
        rx="3"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="1.8" fill="#B0E454" />
    </svg>
  );
}

export function WelcomePromoPopup({
  open,
  onClose,
  onClaimAndOpenCalendar,
}: WelcomePromoPopupProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(WELCOME_PROMO_DEMO.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-promo-heading"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0D0D0D]/72 px-5 py-6 backdrop-blur-sm sm:px-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.9, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 14 }
            }
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 26,
            }}
            onClick={(e) => e.stopPropagation()}
            className="no-scrollbar relative max-h-[92vh] w-full max-w-[380px] overflow-y-auto pt-20 sm:max-w-[390px] sm:pt-24"
          >
            {/* Top-right floating close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup popup promo"
              className="absolute right-0 top-1 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0D0D0D] shadow-xl ring-1 ring-[#0D0D0D]/10 transition-transform hover:scale-105 hover:bg-[#EAFFD0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* DJI Mini 4 Pro Illustration breaking out of the top of the popup frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-2 z-20 flex flex-col items-center"
            >
              <div className="relative flex items-center justify-center">
                {/* Floating camera & video badges */}
                <span className="absolute -left-4 top-10 -rotate-12 rounded-xl bg-[#B0E454] p-2 text-[#0D0D0D] shadow-lg ring-2 ring-white">
                  <Video className="h-4 w-4" />
                </span>
                <span className="absolute -right-2 top-14 rotate-12 rounded-xl bg-[#224F10] p-2 text-[#B0E454] shadow-lg ring-2 ring-[#B0E454]/60">
                  <Camera className="h-4 w-4" />
                </span>

                {/* DJI Mini 4 Transparent Pop-Out Render */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -6, 0] }
                  }
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative h-36 w-56 drop-shadow-[0_18px_22px_rgba(0,0,0,0.42)]"
                >
                  <Image
                    src="/images/brand/dji-mini-5-pro.svg"
                    alt="Ilustrasi DJI Mini 5 Pro"
                    fill
                    priority
                    unoptimized
                    sizes="224px"
                    className="object-contain"
                  />
                </motion.div>
              </div>
            </div>

            {/* Framed Ticket Body */}
            <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_28px_70px_rgba(0,0,0,0.45)] ring-1 ring-[#B0E454]/50">
              {/* Top branded board with corner rivets */}
              <div className="relative border-b border-[#224F10]/12 bg-gradient-to-b from-[#EAFFD0] via-[#F4FCE6] to-white px-6 pb-6 pt-14 text-center sm:px-7 sm:pt-16">
                {/* 4 decorative corner pins */}
                <span className="absolute left-3.5 top-3.5 h-2.5 w-2.5 rounded-full bg-[#224F10]/30 ring-2 ring-white" />
                <span className="absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-full bg-[#224F10]/30 ring-2 ring-white" />
                <span className="absolute bottom-3.5 left-3.5 h-2.5 w-2.5 rounded-full bg-[#224F10]/30 ring-2 ring-white" />
                <span className="absolute bottom-3.5 right-3.5 h-2.5 w-2.5 rounded-full bg-[#224F10]/30 ring-2 ring-white" />

                {/* Split Promo Code Pill */}
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label={`Salin kode promo contoh ${WELCOME_PROMO_DEMO.code}`}
                  className="group mx-auto inline-flex items-center overflow-hidden rounded-xl border-2 border-[#224F10] bg-white text-xs font-bold shadow-sm transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
                >
                  <span className="px-3 py-1.5 text-[#224F10]">
                    Kode promo
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-[#224F10] px-3 py-1.5 tracking-wider text-[#B0E454] group-hover:bg-[#17360a]">
                    <span>{WELCOME_PROMO_DEMO.code}</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#B0E454]" />
                    ) : (
                      <Copy className="h-3 w-3 opacity-80" />
                    )}
                  </span>
                </button>

                {copied && (
                  <p className="mt-1.5 text-[11px] font-bold text-[#224F10]">
                    Kode contoh berhasil disalin!
                  </p>
                )}

                {/* Headline */}
                <h2
                  id="welcome-promo-heading"
                  className="mt-3 text-xl font-extrabold tracking-tight text-[#224F10] sm:text-2xl"
                >
                  {WELCOME_PROMO_DEMO.headline}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#0D0D0D]/75">
                  {WELCOME_PROMO_DEMO.subheadline}
                </p>

                {/* Clean Centered FREE DRONE Dokumentasi Lockup */}
                <div className="mt-4 rounded-2xl border border-[#224F10]/15 bg-white/95 px-4 py-4 shadow-xs">
                  <div className="flex items-center justify-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#224F10] text-[#B0E454] shadow-sm">
                      <DroneIcon className="h-7 w-7" />
                    </span>

                    <div className="text-left leading-tight">
                      <p className="text-xl font-black tracking-tight text-[#224F10] sm:text-2xl leading-none">
                        {WELCOME_PROMO_DEMO.highlightTag}{" "}
                        {WELCOME_PROMO_DEMO.highlightTitle}
                      </p>
                      <p className="mt-1 text-base font-extrabold tracking-tight text-[#0D0D0D] sm:text-lg leading-none">
                        {WELCOME_PROMO_DEMO.highlightSubtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 border-t border-[#224F10]/10 pt-2.5 text-xs font-semibold text-[#224F10]">
                    {WELCOME_PROMO_DEMO.highlightCaption}
                  </p>
                </div>

                {/* Sample promo badge */}
                <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#224F10]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#224F10]">
                  <span>{WELCOME_PROMO_DEMO.badgeText}</span>
                </div>
              </div>

              {/* Action Footer */}
              <div className="bg-white px-6 py-5 text-center sm:px-7">
                <button
                  type="button"
                  onClick={() =>
                    onClaimAndOpenCalendar(WELCOME_PROMO_DEMO.code)
                  }
                  className="w-full rounded-2xl bg-[#224F10] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(34,79,16,0.25)] transition-all hover:bg-[#17360a] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
                >
                  {WELCOME_PROMO_DEMO.ctaLabel}
                </button>
                <p className="mt-2.5 text-[10px] leading-snug text-[#0D0D0D]/55">
                  {WELCOME_PROMO_DEMO.disclaimer}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
