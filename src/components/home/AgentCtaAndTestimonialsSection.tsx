"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Send,
  Star,
} from "lucide-react";
import { DEMO_TESTIMONIALS } from "@/features/demo-data/west-sumatra";
import type { TestimonialItem } from "@/types/travel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface AgentCtaAndTestimonialsSectionProps {
  onOpenAgentModal: () => void;
}

const RATING_LABELS: Record<number, string> = {
  5: "LIMA",
  4: "EMPAT",
  3: "TIGA",
  2: "DUA",
  1: "SATU",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function AgentCtaAndTestimonialsSection({
  onOpenAgentModal,
}: AgentCtaAndTestimonialsSectionProps) {
  const [reviews, setReviews] = useState<TestimonialItem[]>(DEMO_TESTIMONIALS);

  // Review form state
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerEmail, setReviewerEmail] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Sample rating distribution synchronized with submitted preview reviews
  const distribution = useMemo(() => {
    const baseCounts: Record<number, number> = {
      5: 42,
      4: 6,
      3: 2,
      2: 0,
      1: 0,
    };
    const extraReviews = reviews.slice(0, Math.max(0, reviews.length - DEMO_TESTIMONIALS.length));
    for (const r of extraReviews) {
      baseCounts[r.rating] = (baseCounts[r.rating] ?? 0) + 1;
    }
    const total = Object.values(baseCounts).reduce((a, b) => a + b, 0);
    const weightedSum = Object.entries(baseCounts).reduce(
      (sum, [stars, count]) => sum + Number(stars) * count,
      0
    );
    const average = total > 0 ? (weightedSum / total).toFixed(1) : "5.0";
    return { baseCounts, total, average };
  }, [reviews]);

  const handleSubmitReview = (event: React.FormEvent) => {
    event.preventDefault();

    if (!reviewerName.trim() || !reviewerEmail.trim() || !reviewText.trim()) {
      setFormError("Mohon lengkapi nama, email, dan ulasan perjalanan Anda.");
      return;
    }

    const newItem: TestimonialItem = {
      id: `review-${Date.now()}`,
      guestName: reviewerName.trim(),
      originCity: "Member Terverifikasi (Preview)",
      packageTitle: "Sumatera Barat Tour",
      rating,
      quote: reviewText.trim(),
      isDemo: true,
    };

    setReviews((prev) => [newItem, ...prev]);
    setReviewText("");
    setFormError(null);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <>
      {/* Travel Agent Partnership CTA */}
      <section id="travel-agent" className="bg-[#F6FCEB] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[#224F10] px-6 py-10 text-white shadow-[0_24px_60px_rgba(34,79,16,0.22)] sm:px-10 sm:py-12 lg:px-14">
            <Image
              src="/images/brand/agent-banner.jpg"
              alt="Mitra Travel Agent Kita Tour Indonesia"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#17360a]/96 via-[#224F10]/88 to-[#224F10]/45" />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <Badge variant="outline" className="mb-3">
                  PROGRAM KEMITRAAN B2B
                </Badge>
                <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                  Jadilah Travel Agent{" "}
                  <span className="text-[#B0E454]">Kita Tour Indonesia</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#EAFFD0]/85 sm:text-base">
                  Kelola pemesanan pelanggan dengan kuota keberangkatan bersama,
                  materi promosi siap pakai, dan pencatatan komisi terstruktur
                  setelah akun mitra disetujui admin.
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-[#EAFFD0] sm:text-sm">
                  <li className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B0E454]" />
                    <span>Komisi Terstruktur (Kebijakan Final Pemilik)</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B0E454]" />
                    <span>Akses Kuota Bersama</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#B0E454]" />
                    <span>Support Profesional</span>
                  </li>
                </ul>
              </div>

              <div className="shrink-0">
                <Button variant="lime" size="lg" onClick={onOpenAgentModal}>
                  <span>Gabung Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Customer Review Section */}
      <section
        id="testimoni"
        className="bg-white py-16 sm:py-20 border-t border-[#224F10]/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#224F10]">
                  CERITA PERJALANAN & ULASAN
                </p>
                <Badge variant="warning">
                  Contoh Ulasan Demo · Menunggu Data Asli Pemilik
                </Badge>
              </div>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0D0D0D] sm:text-3xl">
                Kesan Wisatawan bersama{" "}
                <span className="text-[#224F10]">Kita Tour</span>
              </h2>
            </div>
          </div>

          {/* TOP ROW: Rating Distribution Bars + Summary Score Card */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Left: 5 -> 1 Star Progress Bars */}
            <div className="space-y-2.5 lg:col-span-7">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = distribution.baseCounts[stars] ?? 0;
                const pct =
                  distribution.total > 0
                    ? Math.round((count / distribution.total) * 100)
                    : 0;
                return (
                  <div
                    key={stars}
                    className="flex items-center gap-3 text-xs font-bold"
                  >
                    <span className="w-12 text-[#0D0D0D]/80">
                      {RATING_LABELS[stars]}
                    </span>
                    <Star className="h-3.5 w-3.5 shrink-0 fill-[#B0E454] text-[#224F10]" />
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EAFFD0]">
                      <div
                        className="h-full rounded-full bg-[#224F10] transition-all duration-500"
                        style={{ width: `${Math.max(pct, count > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[#0D0D0D]/70">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right: Overall Rating Card */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#224F10]/12 bg-[#EAFFD0]/60 px-6 py-7 text-center lg:col-span-5">
              <span className="text-4xl font-black tracking-tight text-[#224F10]">
                {distribution.average}
              </span>
              <div
                className="mt-2 flex items-center gap-1.5"
                aria-label={`Rata-rata ${distribution.average} dari 5 bintang`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-5 w-5 fill-[#B0E454] text-[#224F10]"
                  />
                ))}
              </div>
              <p className="mt-2 text-xs font-bold text-[#0D0D0D]/70">
                {distribution.total} Penilaian (Sample Demo)
              </p>
            </div>
          </div>

          {/* BOTTOM ROW: Compact Recent Feedbacks + Customer-Only Review Form */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Running Compact Recent Feedbacks Stream */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#0D0D0D]">
                  Ulasan Terbaru
                </h3>
                <span className="text-[11px] font-semibold text-[#224F10]/70">
                  Berjalan otomatis · Arahkan kursor untuk jeda
                </span>
              </div>

              <div className="marquee-vertical-viewport relative mt-4 h-[410px] overflow-hidden">
                <div className="marquee-vertical-track flex flex-col gap-3">
                  {[...reviews, ...reviews].map((item, idx) => (
                    <article
                      key={`${item.id}-${idx}`}
                      aria-hidden={idx >= reviews.length ? true : undefined}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#224F10]/12 bg-[#F6FCEB]/65 p-4 transition-colors hover:bg-[#F6FCEB]"
                    >
                      {/* Compact Avatar Initials */}
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#224F10] text-xs font-extrabold text-[#B0E454]">
                        {getInitials(item.guestName)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-bold text-[#0D0D0D]">
                              {item.guestName}
                            </h4>
                            <p className="text-[11px] text-[#0D0D0D]/55">
                              {item.originCity} · {item.packageTitle}
                            </p>
                          </div>

                          <div
                            className="flex items-center gap-0.5"
                            aria-label={`${item.rating} dari 5 bintang`}
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={`h-3.5 w-3.5 ${
                                  starIdx < item.rating
                                    ? "fill-[#B0E454] text-[#224F10]"
                                    : "text-[#0D0D0D]/20"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-[#0D0D0D]/75 line-clamp-2">
                          “{item.quote}”
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Direct Add a Review Form */}
            <div className="rounded-2xl border border-[#224F10]/15 bg-[#F6FCEB]/60 p-5 sm:p-6 lg:col-span-6">
              <h3 className="text-lg font-extrabold text-[#0D0D0D]">
                Tulis Ulasan
              </h3>

              <form onSubmit={handleSubmitReview} className="mt-4 space-y-3.5">
                  <div>
                    <span className="block text-xs font-bold text-[#0D0D0D]/75">
                      Beri Rating Anda <span className="text-rose-600">*</span>
                    </span>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const active = (hoverRating || rating) >= starValue;
                        return (
                          <button
                            key={starValue}
                            type="button"
                            onMouseEnter={() => setHoverRating(starValue)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(starValue)}
                            aria-label={`Beri ${starValue} bintang`}
                            className="p-0.5 transition-transform hover:scale-110 cursor-pointer"
                          >
                            <Star
                              className={`h-5 w-5 ${
                                active
                                  ? "fill-[#B0E454] text-[#224F10]"
                                  : "text-[#0D0D0D]/25"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-xs font-bold text-[#0D0D0D]/75"
                    >
                      Nama <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Nama lengkap"
                      className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D0D0D] focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-email"
                      className="block text-xs font-bold text-[#0D0D0D]/75"
                    >
                      Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="review-email"
                      type="email"
                      value={reviewerEmail}
                      onChange={(e) => setReviewerEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D0D0D] focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-message"
                      className="block text-xs font-bold text-[#0D0D0D]/75"
                    >
                      Tulis Ulasan Anda <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="review-message"
                      rows={3}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Ceritakan pengalaman perjalanan Anda bersama Kita Tour..."
                      className="mt-1 w-full rounded-xl border border-[#0D0D0D]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#0D0D0D] focus:border-[#224F10] focus:outline-none focus:ring-2 focus:ring-[#B0E454]"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-bold text-rose-700">
                      {formError}
                    </p>
                  )}

                  {submittedNotice && (
                    <p className="rounded-lg bg-[#EAFFD0] px-3 py-2 text-xs font-bold text-[#224F10]">
                      Ulasan preview Anda berhasil ditambahkan ke daftar Ulasan
                      Terbaru!
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="lime"
                    size="md"
                    className="w-full"
                  >
                    <Send className="h-3.5 w-3.5 text-[#224F10]" />
                    <span>Kirim Ulasan</span>
                  </Button>
                </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
