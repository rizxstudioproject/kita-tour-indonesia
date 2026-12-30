import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";

export const metadata: Metadata = {
  title: "Blog & Panduan Wisata Indonesia — Kita Tour Indonesia",
  description:
    "Kumpulan panduan itinerary, tips perjalanan, dan rekomendasi destinasi Sumatera Barat, Bandung, serta Jakarta oleh Kita Tour Indonesia.",
  keywords: [
    "blog wisata indonesia",
    "panduan tour sumatera barat",
    "itinerary bandung lembang",
    "city tour jakarta",
    "kita tour indonesia",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Panduan Wisata Indonesia — Kita Tour Indonesia",
    description:
      "Inspirasi rute, itinerary terstruktur, dan tips dokumentasi liburan untuk destinasi Sumatera Barat, Bandung, dan Jakarta.",
    type: "website",
    locale: "id_ID",
    url: "/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogIndexClient />
      <Footer />
    </>
  );
}
