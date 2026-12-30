"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import { ABOUT_COLLAGE_IMAGES } from "@/features/demo-data/west-sumatra";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="tentang-kami"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5FCE9] pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pt-28"
    >
      {/* Subtle organic botanical shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#EAFFD0] blur-3xl opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-8 h-64 w-64 rounded-full bg-[#B0E454]/18 blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial copy */}
          <div className="about-reveal lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#224F10]">
              TENTANG KITA TOUR
            </p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D0D0D] sm:text-5xl">
              Travel Beyond{" "}
              <span className="text-[#224F10] underline decoration-[#B0E454] decoration-4 underline-offset-6">
                Ordinary.
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#0D0D0D]/75 sm:text-lg">
              Kita Tour Indonesia menghadirkan pengalaman eksplorasi destinasi
              terbaik Indonesia dengan kurasi lokal yang hangat, jadwal yang
              jelas, dan sistem kuota terpadu bagi wisatawan maupun mitra
              travel agent resmi.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#0D0D0D]/65">
              Pada tahap showcase ini, seluruh rute pilihan berfokus pada
              keindahan Ranah Minang dan Kepulauan Mentawai sebagai contoh
              kurasi perjalanan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#keunggulan"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#224F10] transition-colors hover:text-[#0D0D0D] group"
              >
                <span>Selengkapnya tentang keunggulan kami</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Asymmetric luxury bento collage */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              {/* Featured tall architectural card */}
              <div className="about-reveal col-span-12 sm:col-span-5">
                <div className="group relative h-[320px] overflow-hidden rounded-[28px] bg-[#224F10] shadow-lg sm:h-[404px]">
                  <Image
                    src={ABOUT_COLLAGE_IMAGES.featured.src}
                    alt={ABOUT_COLLAGE_IMAGES.featured.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAFFD0]">
                      <MapPin className="h-3.5 w-3.5 text-[#B0E454]" />
                      {ABOUT_COLLAGE_IMAGES.featured.region}
                    </span>
                    <p className="mt-0.5 text-base font-bold">
                      {ABOUT_COLLAGE_IMAGES.featured.label}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right mosaic stack */}
              <div className="col-span-12 flex flex-col gap-3.5 sm:col-span-7 sm:gap-4">
                <div className="about-reveal group relative h-[190px] overflow-hidden rounded-[26px] bg-[#224F10] shadow-md sm:h-[194px]">
                  <Image
                    src={ABOUT_COLLAGE_IMAGES.topRight.src}
                    alt={ABOUT_COLLAGE_IMAGES.topRight.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAFFD0]">
                      <MapPin className="h-3.5 w-3.5 text-[#B0E454]" />
                      {ABOUT_COLLAGE_IMAGES.topRight.label}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="about-reveal group relative h-[180px] overflow-hidden rounded-[26px] bg-[#224F10] shadow-md sm:h-[194px]">
                    <Image
                      src={ABOUT_COLLAGE_IMAGES.bottomMid.src}
                      alt={ABOUT_COLLAGE_IMAGES.bottomMid.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 22vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 text-white">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                        <MapPin className="h-3.5 w-3.5 text-[#B0E454]" />
                        {ABOUT_COLLAGE_IMAGES.bottomMid.label}
                      </span>
                    </div>
                  </div>

                  <div className="about-reveal group relative h-[180px] overflow-hidden rounded-[26px] bg-[#224F10] shadow-md sm:h-[194px]">
                    <Image
                      src={ABOUT_COLLAGE_IMAGES.bottomRight.src}
                      alt={ABOUT_COLLAGE_IMAGES.bottomRight.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 22vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 text-white">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                        <MapPin className="h-3.5 w-3.5 text-[#B0E454]" />
                        {ABOUT_COLLAGE_IMAGES.bottomRight.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
