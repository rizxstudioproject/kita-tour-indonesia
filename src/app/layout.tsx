import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://kitatourindonesia.com"
  ),
  title: "Kita Tour Indonesia — Travel Beyond Ordinary",
  description:
    "Biro perjalanan terpercaya di Bukittinggi dan Bandung. Menyediakan paket wisata Sumatera Barat, Bandung, dan Jakarta dengan bonus Free Drone Dokumentasi.",
  keywords: [
    "Kita Tour Indonesia",
    "Paket Tour Sumatera Barat",
    "Wisata Bukittinggi",
    "Paket Wisata Bandung",
    "City Tour Jakarta",
  ],
  openGraph: {
    title: "Kita Tour Indonesia — Travel Beyond Ordinary",
    description:
      "Paket wisata Sumatera Barat, Bandung, dan Jakarta dengan armada privat dan layanan 24 jam.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kita Tour Indonesia — Travel Beyond Ordinary",
    description:
      "Paket wisata Sumatera Barat, Bandung, dan Jakarta dengan armada privat dan layanan 24 jam.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#F6FCEB] text-[#0D0D0D] antialiased">
        {children}
      </body>
    </html>
  );
}
