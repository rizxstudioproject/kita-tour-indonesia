"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  AppleIcon,
  FacebookIcon,
  GoogleIcon,
  MicrosoftIcon,
} from "@/components/auth/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export type AuthMode = "login" | "signup";
export type AccountRoleChoice = "customer" | "agent";

interface AuthExperienceProps {
  variant: "modal" | "page";
  initialTab?: AuthMode;
  initialRole?: AccountRoleChoice;
  initialView?: "entry" | "email_form";
  returnHref?: string;
  onCloseOrGuest?: () => void;
}

export function AuthExperience({
  variant,
  initialTab = "login",
  initialRole = "customer",
  initialView = "entry",
  returnHref = "/",
  onCloseOrGuest,
}: AuthExperienceProps) {
  const [view, setView] = useState<"entry" | "email_form">(initialView);
  const [tab, setTab] = useState<AuthMode>(initialTab);
  const [role, setRole] = useState<AccountRoleChoice>(initialRole);
  const [showPassword, setShowPassword] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sandboxNotice, setSandboxNotice] = useState<string | null>(null);

  const handleOAuthClick = (providerName: string) => {
    setErrorMessage(null);
    setSandboxNotice(
      `Pratinjau Login ${providerName}: Integrasi OAuth 2.0 resmi & sesi database PostgreSQL akan aktif setelah kredensial AUTH_SECRET dan OAuth Client ID dikonfirmasi oleh pemilik.`
    );
  };

  const handleEmailSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSandboxNotice(null);

    if (tab === "signup" && !fullName.trim()) {
      setErrorMessage("Mohon isi Nama Lengkap Anda.");
      return;
    }
    if (tab === "signup" && role === "agent" && !agencyName.trim()) {
      setErrorMessage("Mohon isi Nama Biro / Agensi Perjalanan Anda.");
      return;
    }
    if (!identifier.trim()) {
      setErrorMessage("Mohon masukkan Nomor HP atau Alamat Email.");
      return;
    }
    if (password.length < 8) {
      setErrorMessage("Kata sandi minimal 8 karakter.");
      return;
    }

    setErrorMessage(null);
    if (tab === "signup" && role === "agent") {
      setSandboxNotice(
        "Simulasi Pendaftaran Travel Agent: Sesuai PRD Bagian 6, permohonan akun Travel Agent memerlukan persetujuan Administrator sebelum dapat bertransaksi pada kuota bersama. Penyimpanan database akan aktif setelah DATABASE_URL dikonfigurasi."
      );
    } else if (tab === "signup") {
      setSandboxNotice(
        "Simulasi Pendaftaran Akun Wisatawan: Validasi form berhasil. Pembuatan akun ke database PostgreSQL & hashing password server-side akan diaktifkan pada Milestone Autentikasi setelah konfirmasi provider database."
      );
    } else {
      setSandboxNotice(
        "Simulasi Masuk Akun: Validasi input berhasil. Verifikasi kredensial server-side akan aktif setelah database PostgreSQL & AUTH_SECRET terhubung."
      );
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-[#224F10]/15 bg-white shadow-[0_24px_70px_rgba(13,13,13,0.22)]">
      {/* Top Hero Banner (Inspired by Traveloka modal header, styled in Kita Tour luxury palette) */}
      {variant === "modal" ? (
        <div className="relative overflow-hidden bg-gradient-to-br from-[#EAFFD0] via-[#F2FCE2] to-white px-6 pb-5 pt-6">
          {onCloseOrGuest && (
            <button
              type="button"
              onClick={onCloseOrGuest}
              aria-label="Tutup jendela masuk/daftar"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0D0D0D] shadow-xs ring-1 ring-[#0D0D0D]/10 transition-colors hover:bg-[#B0E454] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <div className="flex items-center justify-between gap-4 pr-8">
            <div>
              <Badge variant="ivory" className="mb-2 text-[10px]">
                <Sparkles className="h-3 w-3 text-[#224F10]" />
                <span>AKSES MEMBER & MITRA</span>
              </Badge>
              <h2 className="text-lg font-extrabold leading-snug text-[#0D0D0D] sm:text-xl">
                Nikmati perjalanan lebih praktis bersama Kita Tour!
              </h2>
            </div>

            <div className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-md sm:block">
              <Image
                src="/images/destinations/harau-valley.jpg"
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="border-b border-[#224F10]/10 bg-gradient-to-b from-[#F5FCE9] to-white px-6 pb-5 pt-6 text-center sm:px-8">
          <Badge variant="ivory" className="mb-2">
            <Sparkles className="h-3 w-3 text-[#224F10]" />
            <span>MASUK ATAU DAFTAR AKUN</span>
          </Badge>
          <h1 className="text-xl font-extrabold text-[#0D0D0D] sm:text-2xl">
            Selamat Datang di Kita Tour Indonesia
          </h1>
          <p className="mt-1 text-xs text-[#0D0D0D]/65 sm:text-sm">
            Kelola jadwal perjalanan Sumatera Barat atau masuk sebagai Mitra
            Travel Agent.
          </p>
        </div>
      )}

      {/* Main Card Content */}
      <div className="px-6 pb-6 pt-5 sm:px-8">
        {view === "entry" ? (
          <div>
            {/* Primary Google Continue Button (Styled like Reference Image 1 & 2 in Kita Tour Brand Colors) */}
            <button
              type="button"
              onClick={() => handleOAuthClick("Google")}
              className="group flex w-full items-center rounded-2xl border-2 border-[#224F10] bg-[#224F10] p-1 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(34,79,16,0.2)] transition-all hover:bg-[#17360a] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                <GoogleIcon className="h-5 w-5" />
              </span>
              <span className="flex-1 pr-6 text-center">
                Lanjutkan dengan Google
              </span>
            </button>

            {/* Secondary Email / Phone Button */}
            <button
              type="button"
              onClick={() => {
                setSandboxNotice(null);
                setErrorMessage(null);
                setView("email_form");
              }}
              className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#0D0D0D]/15 bg-white px-4 py-3 text-sm font-bold text-[#0D0D0D] shadow-2xs transition-colors hover:border-[#224F10] hover:bg-[#F6FCEB] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0E454]"
            >
              <Mail className="h-4.5 w-4.5 text-[#224F10]" />
              <span>Lanjut dengan nomor HP atau email</span>
            </button>

            {/* Divider: Atau lanjut dengan */}
            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#0D0D0D]/10" />
              <span className="text-xs font-semibold text-[#0D0D0D]/50">
                Atau lanjut dengan
              </span>
              <span className="h-px flex-1 bg-[#0D0D0D]/10" />
            </div>

            {/* Social Provider Buttons (Apple, Facebook, Microsoft) */}
            {variant === "modal" ? (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleOAuthClick("Apple")}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#0D0D0D]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#0D0D0D] shadow-2xs transition-colors hover:bg-[#F6FCEB] cursor-pointer"
                >
                  <AppleIcon className="h-4 w-4" />
                  <span>Apple</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuthClick("Facebook")}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#0D0D0D]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#0D0D0D] shadow-2xs transition-colors hover:bg-[#F6FCEB] cursor-pointer"
                >
                  <FacebookIcon className="h-4 w-4" />
                  <span>Facebook</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOAuthClick("Apple")}
                  aria-label="Lanjutkan dengan Apple"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0D0D0D]/15 bg-white text-[#0D0D0D] transition-colors hover:border-[#224F10] hover:bg-[#F6FCEB] cursor-pointer"
                >
                  <AppleIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuthClick("Facebook")}
                  aria-label="Lanjutkan dengan Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0D0D0D]/15 bg-white transition-colors hover:border-[#224F10] hover:bg-[#F6FCEB] cursor-pointer"
                >
                  <FacebookIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuthClick("Microsoft")}
                  aria-label="Lanjutkan dengan Microsoft"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0D0D0D]/15 bg-white transition-colors hover:border-[#224F10] hover:bg-[#F6FCEB] cursor-pointer"
                >
                  <MicrosoftIcon className="h-4.5 w-4.5" />
                </button>
              </div>
            )}

            {/* Quick switch directly to Sign Up or Travel Agent Registration */}
            <div className="mt-5 rounded-2xl bg-[#F6FCEB] px-4 py-3 text-center text-xs text-[#0D0D0D]/75">
              <p>
                Belum punya akun?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setTab("signup");
                    setRole("customer");
                    setSandboxNotice(null);
                    setView("email_form");
                  }}
                  className="font-extrabold text-[#224F10] underline decoration-[#B0E454] decoration-2 underline-offset-2 cursor-pointer"
                >
                  Daftar Wisatawan
                </button>{" "}
                atau{" "}
                <button
                  type="button"
                  onClick={() => {
                    setTab("signup");
                    setRole("agent");
                    setSandboxNotice(null);
                    setView("email_form");
                  }}
                  className="font-extrabold text-[#224F10] underline decoration-[#B0E454] decoration-2 underline-offset-2 cursor-pointer"
                >
                  Daftar Travel Agent
                </button>
              </p>
            </div>
          </div>
        ) : (
          /* EMAIL / PHONE LOGIN & SIGN UP FORM VIEW */
          <div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setSandboxNotice(null);
                  setView("entry");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#224F10] hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Metode Masuk Lain</span>
              </button>

              {/* Login vs Sign Up Pill Tabs */}
              <div
                role="tablist"
                aria-label="Pilih Masuk atau Daftar"
                className="inline-flex rounded-full bg-[#F6FCEB] p-1 ring-1 ring-[#224F10]/15"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "login"}
                  onClick={() => {
                    setTab("login");
                    setErrorMessage(null);
                    setSandboxNotice(null);
                  }}
                  className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                    tab === "login"
                      ? "bg-[#224F10] text-[#B0E454]"
                      : "text-[#0D0D0D]/70 hover:text-[#0D0D0D]"
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "signup"}
                  onClick={() => {
                    setTab("signup");
                    setErrorMessage(null);
                    setSandboxNotice(null);
                  }}
                  className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                    tab === "signup"
                      ? "bg-[#224F10] text-[#B0E454]"
                      : "text-[#0D0D0D]/70 hover:text-[#0D0D0D]"
                  }`}
                >
                  Daftar Baru
                </button>
              </div>
            </div>

            {/* Role Selector (Customer vs Travel Agent) */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F6FCEB] p-1.5 ring-1 ring-[#224F10]/10">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  role === "customer"
                    ? "bg-white text-[#224F10] shadow-xs ring-1 ring-[#224F10]/15"
                    : "text-[#0D0D0D]/60 hover:text-[#0D0D0D]"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Wisatawan</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("agent")}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  role === "agent"
                    ? "bg-white text-[#224F10] shadow-xs ring-1 ring-[#224F10]/15"
                    : "text-[#0D0D0D]/60 hover:text-[#0D0D0D]"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>Travel Agent</span>
              </button>
            </div>

            {errorMessage && (
              <div className="mt-3.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3.5">
              {tab === "signup" && (
                <div>
                  <label
                    htmlFor="auth-fullname"
                    className="block text-xs font-bold text-[#0D0D0D]/75"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    placeholder="Contoh: Raka Pratama"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                  />
                </div>
              )}

              {tab === "signup" && role === "agent" && (
                <div>
                  <label
                    htmlFor="auth-agency"
                    className="block text-xs font-bold text-[#0D0D0D]/75"
                  >
                    Nama Biro / Agensi Travel
                  </label>
                  <input
                    id="auth-agency"
                    type="text"
                    placeholder="Contoh: Nusantara Indah Tour"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-identifier"
                  className="block text-xs font-bold text-[#0D0D0D]/75"
                >
                  Nomor HP atau Alamat Email
                </label>
                <input
                  id="auth-identifier"
                  type="text"
                  placeholder="nama@email.com atau 0812xxxx"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-bold text-[#0D0D0D]/75"
                >
                  Kata Sandi
                </label>
                <div className="relative mt-1">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 8 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#0D0D0D]/15 bg-white py-2.5 pl-3.5 pr-10 text-sm font-semibold text-[#0D0D0D] placeholder:font-normal placeholder:text-[#0D0D0D]/35 focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan kata sandi"
                        : "Tampilkan kata sandi"
                    }
                    className="absolute inset-y-0 right-3 flex items-center text-[#0D0D0D]/50 hover:text-[#224F10] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="forest"
                size="lg"
                className="w-full py-3"
              >
                <Lock className="h-4 w-4 text-[#B0E454]" />
                <span>
                  {tab === "login"
                    ? `Masuk sebagai ${role === "agent" ? "Travel Agent" : "Wisatawan"}`
                    : role === "agent"
                      ? "Ajukan Pendaftaran Travel Agent"
                      : "Buat Akun Wisatawan"}
                </span>
              </Button>
            </form>
          </div>
        )}

        {/* Honest Sandbox Auth Notice */}
        {sandboxNotice && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#224F10]/25 bg-[#EAFFD0]/80 p-3.5 text-xs leading-relaxed text-[#224F10]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{sandboxNotice}</span>
          </div>
        )}

        {/* Footer Actions ("Browse as guest" & Full /login page link) */}
        <div className="mt-5 border-t border-[#0D0D0D]/8 pt-4 text-center">
          <p className="text-[11px] leading-relaxed text-[#0D0D0D]/55">
            Keamanan akun dilindungi enkripsi server-side & otorisasi berbasis
            peran Kita Tour Indonesia.
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-extrabold text-[#224F10]">
            {variant === "modal" ? (
              <>
                {onCloseOrGuest && (
                  <button
                    type="button"
                    onClick={onCloseOrGuest}
                    className="hover:underline cursor-pointer"
                  >
                    Jelajahi sebagai tamu
                  </button>
                )}
                <span className="text-[#0D0D0D]/20">•</span>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>Halaman Login Penuh</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </>
            ) : (
              <Link
                href={returnHref}
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Jelajahi sebagai tamu</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
