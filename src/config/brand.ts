export const BRAND_COLORS = {
  limeGreen: "#B0E454",
  forestGreen: "#224F10",
  softIvory: "#EAFFD0",
  jetBlack: "#0D0D0D",
} as const;

export const SITE_CONFIG = {
  name: "Kita Tour Indonesia",
  shortName: "Kita Tour",
  tagline: "Travel Beyond Ordinary.",
  description:
    "Berawal dari kecintaan memperkenalkan pesona Ranah Minang di Bukittinggi, Kita Tour Indonesia tumbuh menjadi biro perjalanan terpercaya dengan cabang di Bandung. Kami menghadirkan paket wisata Sumatera Barat, Bandung, dan Jakarta bagi wisatawan domestik maupun mancanegara dengan layanan 24 jam.",
  demoNotice:
    "Mode Preview Demo: Seluruh destinasi, jadwal keberangkatan, harga, kuota kursi, dan testimoni Sumatera Barat pada halaman ini adalah data ilustrasi (sample data), bukan inventaris live produksi.",
  contactPlaceholder: {
    bukittinggiAddress:
      "Jl. Melati No. 24, Campago Guguk Bulek, Kec. Mandiangin Koto Selayan, Kota Bukittinggi, Sumatera Barat 26117",
    bandungAddress:
      "Jl. Kanayakan Bawah Blk. D No. 47, Dago, Kec. Coblong, Kota Bandung, Jawa Barat 40135",
    phone: "+62 821-1110-1146",
    email: "kitatour11@gmail.com",
    hours: "Buka 24 Jam (Senin – Minggu)",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Destinasi", href: "/#destinasi" },
  { label: "Paket Tour", href: "/#paket-tour" },
  { label: "Keunggulan", href: "/#keunggulan" },
  { label: "Travel Agent", href: "/#travel-agent" },
  { label: "Testimoni", href: "/#testimoni" },
  { label: "Blog", href: "/blog" },
];
