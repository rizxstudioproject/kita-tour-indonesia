export type BlogCategory =
  | "Sumatera Barat"
  | "Bandung"
  | "Jakarta"
  | "Tips Perjalanan";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: BlogCategory;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  author: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  relatedDestinationSlug: string;
  relatedPackageLabel: string;
  sections: BlogSection[];
}

export const BLOG_CATEGORIES: Array<"Semua" | BlogCategory> = [
  "Semua",
  "Sumatera Barat",
  "Bandung",
  "Jakarta",
  "Tips Perjalanan",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "panduan-wisata-sumatera-barat-3h2m-4h3m",
    title:
      "Panduan Lengkap Wisata Sumatera Barat 3H2M & 4H3M: Lembah Harau hingga Danau Maninjau",
    metaTitle:
      "Panduan Paket Tour Sumatera Barat 3H2M & 4H3M | Kita Tour Indonesia",
    metaDescription:
      "Rekomendasi rute terbaik liburan ke Sumatera Barat: Lembah Harau, Jam Gadang Bukittinggi, Istano Basa Pagaruyung, dan Kelok 44 Danau Maninjau.",
    keywords: [
      "paket tour sumatera barat",
      "wisata bukittinggi",
      "lembah harau",
      "danau maninjau",
      "itinerary padang bukittinggi 3h2m",
    ],
    category: "Sumatera Barat",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-30",
    readTimeMinutes: 5,
    author: "Tim Editorial Kita Tour Indonesia",
    coverImage: "/images/destinations/harau-valley.jpg",
    coverAlt: "Panorama tebing granit dan sawah hijau Lembah Harau Sumatera Barat",
    excerpt:
      "Susun perjalanan terbaik di Ranah Minang tanpa terburu-buru. Mulai dari tebing granit Lembah Harau, sejuknya Bukittinggi, hingga matahari terbenam di Danau Maninjau.",
    relatedDestinationSlug: "lembah-harau",
    relatedPackageLabel: "Paket Sumatera Barat + Free Drone",
    sections: [
      {
        heading: "Mengapa Sumatera Barat Ideal untuk Paket 3H2M dan 4H3M?",
        paragraphs: [
          "Sumatera Barat menawarkan kombinasi langka antara lanskap pegunungan vulkanik, ngarai hijau, dan warisan budaya Minangkabau yang masih hidup. Dengan jarak tempuh antarkota yang relatif dekat dari Bandara Internasional Minangkabau (BIM) menuju Padang Panjang dan Bukittinggi, durasi 3 Hari 2 Malam atau 4 Hari 3 Malam sudah cukup untuk menikmati destinasi ikonik tanpa kelelahan di jalan.",
          "Kunci perjalanan yang nyaman adalah mengelompokkan rute berdasarkan koridor geografis: Lembah Air Terjun Anai, Bukittinggi–Sianok, Payakumbuh–Lembah Harau, serta Tanah Datar–Pagaruyung.",
        ],
      },
      {
        heading: "Sorotan Rute Favorit Wisatawan",
        paragraphs: [
          "Berikut titik-titik utama yang paling direkomendasikan untuk perjalanan keluarga, rombongan kantor, maupun tamu mancanegara:",
        ],
        bullets: [
          "Lembah Harau (Lima Puluh Kota): Dinding batu granit menjulang, sawah hijau berlatar kabut pagi, dan air terjun Sarasah Bunta.",
          "Bukittinggi & Ngarai Sianok: Ikon Jam Gadang, Lobang Jepang, serta panorama lembah curam dari Taman Panorama.",
          "Istano Basa Pagaruyung (Tanah Datar): Arsitektur Rumah Gadang bertingkat dengan latar Gunung Marapi dan pengalaman busana adat Minang.",
          "Puncak Lawang & Danau Maninjau (Agam): Pemandangan kaldera vulkanik dari ketinggian serta lintasan legendaris Kelok 44.",
        ],
      },
      {
        heading: "Waktu Terbaik Berkunjung & Tips Persiapan",
        paragraphs: [
          "Pagi hari pukul 07.00–09.30 WIB adalah momen terbaik mengambil foto di Lembah Harau dan Puncak Lawang karena kabut tipis masih menggantung di antara tebing dan perbukitan. Pastikan membawa jaket tipis untuk malam hari di Bukittinggi yang bersuhu sejuk.",
          "Jika memesan paket melalui Kita Tour Indonesia, Anda sudah mendapatkan transportasi AC privat, driver lokal berpengalaman, serta bonus Free Drone Dokumentasi (kode promo FREEDRONE) untuk mengabadikan panorama dari udara.",
        ],
      },
    ],
  },
  {
    slug: "itinerary-liburan-bandung-lembang-kawah-putih",
    title:
      "Itinerary Liburan Bandung 3H2M: Kebun Teh Lembang, Kawah Putih & Kuliner Dago",
    metaTitle:
      "Itinerary Paket Wisata Bandung Lembang & Kawah Putih | Kita Tour Indonesia",
    metaDescription:
      "Inspirasi itinerary wisata Bandung 3H2M untuk keluarga dan rombongan: kebun teh Lembang, Dago, hingga Kawah Putih Ciwidey dengan penjemputan fleksibel.",
    keywords: [
      "paket wisata bandung",
      "tour lembang dago",
      "kawah putih ciwidey",
      "itinerary bandung 3h2m",
      "travel bandung privat",
    ],
    category: "Bandung",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-30",
    readTimeMinutes: 4,
    author: "Tim Editorial Kita Tour Indonesia",
    coverImage: "/images/destinations/bandung.jpg",
    coverAlt: "Hamparan perkebunan teh hijau berkabut di Lembang Bandung",
    excerpt:
      "Dari udara sejuk perkebunan teh Lembang di utara hingga eksotisme Kawah Putih di selatan, ini cara membagi waktu liburan Bandung agar tetap santai dan bebas macet.",
    relatedDestinationSlug: "bandung",
    relatedPackageLabel: "Bandung Highland & Tea Escape",
    sections: [
      {
        heading: "Membagi Rute Bandung Utara dan Bandung Selatan",
        paragraphs: [
          "Banyak wisatawan menghabiskan waktu di kemacetan karena menggabungkan Lembang (utara) dan Ciwidey (selatan) di hari yang sama. Strategi terbaik adalah mendedikasikan Hari 1 untuk kawasan Lembang dan Dago, lalu Hari 2 penuh menuju Kawah Putih dan Rancabali di selatan.",
          "Dengan penjemputan langsung dari Stasiun Kereta Cepat Whoosh Padalarang/Tegalluar maupun hotel di pusat kota, ritme perjalanan menjadi jauh lebih efisien.",
        ],
      },
      {
        heading: "Destinasi Wajib dalam Paket Bandung Highland",
        paragraphs: [
          "Kombinasi alam terbuka dan kuliner khas Sunda menjadikan Bandung cocok untuk segala usia:",
        ],
        bullets: [
          "Perkebunan Teh Lembang & Cikole: Jalan pagi di tengah hamparan teh dan hutan pinus berudara segar.",
          "Kawasan Dago Atas: Kafe panorama kota, galeri seni, serta pusat oleh-oleh dan factory outlet.",
          "Kawah Putih & Situ Patenggang (Ciwidey): Danau kawah belerang berwarna toska pucat yang fotogenik.",
        ],
      },
      {
        heading: "Kenyamanan Armada Privat untuk Keluarga",
        paragraphs: [
          "Kantor cabang Kita Tour Indonesia di Jl. Kanayakan Bawah, Dago siap melayani kebutuhan perjalanan keluarga, gathering perusahaan, hingga sewa kendaraan dengan driver lokal yang memahami jalur alternatif akhir pekan.",
        ],
      },
    ],
  },
  {
    slug: "jakarta-city-tour-heritage-monas-kota-tua",
    title:
      "Jakarta City Tour & Heritage: Rute Efisien dari Monas, Bundaran HI ke Kota Tua",
    metaTitle:
      "Paket Jakarta City Tour & Heritage 1 Hari hingga 3H2M | Kita Tour Indonesia",
    metaDescription:
      "Panduan city tour Jakarta modern dan bersejarah: Monas, Bundaran HI, Museum Fatahillah Kota Tua, hingga wisata kuliner Nusantara dan antar-jemput bandara.",
    keywords: [
      "jakarta city tour",
      "paket wisata jakarta",
      "wisata kota tua jakarta",
      "tour transit bandara soekarno hatta",
      "corporate tour jakarta",
    ],
    category: "Jakarta",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-30",
    readTimeMinutes: 4,
    author: "Tim Editorial Kita Tour Indonesia",
    coverImage: "/images/destinations/jakarta.jpg",
    coverAlt: "Pemandangan Bundaran HI dan Monas Jakarta saat golden hour",
    excerpt:
      "Cocok untuk tamu transit Bandara Soekarno-Hatta, kunjungan bisnis, maupun wisata keluarga yang ingin melihat wajah modern dan sejarah Jakarta dalam satu rute terpadu.",
    relatedDestinationSlug: "jakarta",
    relatedPackageLabel: "Jakarta Metropolitan & Heritage",
    sections: [
      {
        heading: "Menjelajahi Dua Wajah Ibu Kota dalam Satu Hari",
        paragraphs: [
          "Jakarta memiliki daya tarik unik ketika arsitektur kolonial abad ke-17 di Kota Tua berpadu dengan koridor gedung pencakar langit Sudirman–Thamrin. Dengan urutan rute searah dari utara ke selatan, Anda dapat mengunjungi seluruh ikon utama tanpa bolak-balik.",
        ],
        bullets: [
          "Pagi di Kota Tua: Taman Fatahillah, Museum Sejarah Jakarta, dan kedai kopi klasik.",
          "Siang di Monas & Masjid Istiqlal–Katedral: Ikon sejarah kemerdekaan dan toleransi di jantung ibu kota.",
          "Sore di Bundaran HI & Senayan: Menikmati skyline senja Jakarta dan santap malam kuliner Nusantara.",
        ],
      },
      {
        heading: "Solusi Praktis untuk Wisatawan Transit & Korporat",
        paragraphs: [
          "Bagi tamu dari Malaysia, Singapura, atau kota lain di Indonesia yang memiliki waktu transit 6–10 jam atau agenda dinas singkat, paket privat Jakarta dari Kita Tour Indonesia menyediakan layanan penjemputan 24 jam di Bandara Soekarno-Hatta maupun Halim Perdanakusuma.",
        ],
      },
    ],
  },
  {
    slug: "tips-dokumentasi-drone-liburan-sumbar-jabar",
    title:
      "5 Tips Mendapatkan Hasil Video Drone Sinematik Saat Liburan Alam di Indonesia",
    metaTitle:
      "Tips Dokumentasi Drone Liburan Alam & Promo Free Drone | Kita Tour Indonesia",
    metaDescription:
      "Cara mempersiapkan spot foto dan video udara dengan drone saat berwisata ke Lembah Harau, Danau Maninjau, dan Lembang Bandung.",
    keywords: [
      "free drone dokumentasi tour",
      "video drone lembah harau",
      "dokumentasi wisata alam",
      "promo freedrone kita tour",
    ],
    category: "Tips Perjalanan",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-30",
    readTimeMinutes: 3,
    author: "Tim Dokumentasi Kita Tour Indonesia",
    coverImage: "/images/destinations/lake-maninjau.jpg",
    coverAlt: "Lanskap udara Danau Maninjau dan perbukitan hijau Sumatera Barat",
    excerpt:
      "Rekaman udara membuat kenangan perjalanan terasa seperti film dokumenter. Simak waktu terbang terbaik, pilihan warna busana, dan cara klaim bonus Free Drone.",
    relatedDestinationSlug: "danau-maninjau",
    relatedPackageLabel: "Klaim Promo FREEDRONE",
    sections: [
      {
        heading: "Pilih Jam Emas (Golden Hour) Pagi atau Sore",
        paragraphs: [
          "Cahaya matahari pukul 06.30–08.30 WIB atau 16.30–17.45 WIB menghasilkan bayangan lembut pada kontur tebing Lembah Harau maupun terasering kebun teh Lembang, jauh lebih dramatis dibanding cahaya tengah hari.",
        ],
      },
      {
        heading: "Kenakan Warna Pakaian yang Kontras dengan Alam",
        paragraphs: [
          "Karena lanskap Sumatera Barat dan Bandung didominasi hijau hutan dan sawah, warna busana seperti putih gading, krem, terakota, atau kuning lime membuat subjek terlihat menonjol dari ketinggian 30–80 meter.",
        ],
        bullets: [
          "Hindari warna hijau tua polos jika berfoto di tengah kebun teh atau lembah.",
          "Koordinasikan gerakan berjalan santai bersama rombongan untuk hasil video reveal shot yang natural.",
          "Manfaatkan kode promo FREEDRONE saat memesan paket melalui Kita Tour Indonesia.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
