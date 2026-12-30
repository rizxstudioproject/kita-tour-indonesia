"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, Ticket, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/config/brand";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onOpenPromoPopup?: () => void;
  onOpenPortalPreview?: (mode: "auth" | "agent") => void;
}

export function Navbar({
  onOpenPromoPopup,
  onOpenPortalPreview,
}: NavbarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locale, setLocale] = useState<"ID" | "EN">("ID");
  const useLightHeader = !isHomePage || scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useLightHeader
            ? "bg-[#F6FCEB]/92 backdrop-blur-xl border-b border-[#224F10]/10 shadow-[0_8px_32px_rgba(13,13,13,0.07)] py-3"
            : "bg-gradient-to-b from-[#0D0D0D]/65 via-[#0D0D0D]/28 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo variant={useLightHeader ? "dark" : "light"} />

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#B0E454] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] rounded-md px-1 py-0.5 ${
                  useLightHeader
                    ? "text-[#0D0D0D]/85 hover:text-[#224F10]"
                    : "text-white/90"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {onOpenPromoPopup && (
              <button
                type="button"
                onClick={onOpenPromoPopup}
                aria-label="Buka info promo contoh"
                className={`hidden md:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] ${
                  useLightHeader
                    ? "border-[#224F10]/20 bg-[#EAFFD0] text-[#224F10] hover:bg-[#B0E454]"
                    : "border-[#B0E454]/50 bg-[#224F10]/80 text-[#B0E454] hover:bg-[#224F10]"
                }`}
              >
                <Ticket className="h-3.5 w-3.5" />
                <span>Promo</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setLocale((prev) => (prev === "ID" ? "EN" : "ID"))}
              aria-label={`Ubah bahasa tampilan (saat ini ${locale})`}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] ${
                useLightHeader
                  ? "border-[#224F10]/15 bg-white text-[#0D0D0D] hover:bg-[#EAFFD0]"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale}</span>
            </button>

            {onOpenPortalPreview ? (
              <Button
                variant="lime"
                size="sm"
                onClick={() => onOpenPortalPreview("auth")}
                className="hidden sm:inline-flex"
              >
                Masuk / Daftar
              </Button>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#B0E454] px-4 py-2 text-xs font-bold text-[#0D0D0D] shadow-sm transition-transform hover:scale-105"
              >
                Masuk / Daftar
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454] ${
                useLightHeader
                  ? "border-[#224F10]/15 bg-white text-[#0D0D0D]"
                  : "border-white/25 bg-white/12 text-white backdrop-blur-md"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-40 mx-4 rounded-3xl border border-[#224F10]/15 bg-[#F6FCEB]/98 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Navigasi seluler"
              className="flex flex-col gap-3"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[#0D0D0D] transition-colors hover:bg-[#EAFFD0] hover:text-[#224F10]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#224F10]/10 pt-5">
              <div className="flex items-center justify-between px-1 text-xs font-medium text-[#0D0D0D]/65">
                <span>Bahasa Antarmuka (Demo)</span>
                <button
                  type="button"
                  onClick={() =>
                    setLocale((prev) => (prev === "ID" ? "EN" : "ID"))
                  }
                  className="rounded-full border border-[#224F10]/20 bg-white px-3 py-1 font-semibold text-[#224F10]"
                >
                  {locale}
                </button>
              </div>
              <Button
                variant="lime"
                size="md"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortalPreview?.("auth");
                }}
                className="w-full"
              >
                Masuk / Daftar
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
