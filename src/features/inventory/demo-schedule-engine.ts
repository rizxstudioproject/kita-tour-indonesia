import {
  DEMO_TOUR_PACKAGES,
  WEST_SUMATRA_DESTINATIONS,
} from "@/features/demo-data/west-sumatra";

export interface RoutePlanDescriptor {
  routeKey: string; // "all" or destinationSlug or packageSlug
  destinationSlug: string; // "all" or specific slug
  title: string;
  locationBadge: string;
  imageSrc: string;
  imageAlt: string;
  inclusions: string[];
  baseTwoDayPriceIdr: number;
  extraDayPriceIdr: number;
  capacity: number;
}

export interface DailySlotSnapshot {
  date: string;
  capacity: number;
  availableSeats: number;
  status: "Available" | "Limited Seats" | "Fully Booked";
}

export interface EvaluatedTripSelection {
  route: RoutePlanDescriptor;
  startDate: string;
  endDate: string;
  totalDays: number;
  durationLabel: string;
  participants: number;
  pricePerPaxIdr: number;
  baseSubtotalIdr: number;
  dailySnapshots: DailySlotSnapshot[];
  minAvailableSeats: number;
  capacity: number;
  fullDatesInRange: string[];
  rangeStatus: "Available" | "Limited Seats" | "Fully Booked";
  canBook: boolean;
  blockingReason: string | null;
}

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const DAY_HEADERS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export const DEMO_TODAY_ISO = "2026-12-13";

// Peak dates marked PENUH across routes for realistic calendar slot testing
const GLOBAL_FULL_DATES = new Set([
  "2026-12-19",
  "2026-12-24",
  "2026-12-25",
  "2026-12-31",
  "2027-01-01",
  "2027-01-09",
  "2027-01-16",
  "2027-02-05",
]);

const ROUTE_PLANS: Record<string, RoutePlanDescriptor> = {
  all: {
    routeKey: "all",
    destinationSlug: "all",
    title: "Eksplorasi Semua Destinasi Sumatera Barat",
    locationBadge: "Semua Destinasi Sumatera Barat",
    imageSrc: "/images/destinations/harau-valley.jpg",
    imageAlt: "Panorama rute lengkap eksplorasi Sumatera Barat",
    inclusions: [
      "Rute Terpadu: Lembah Harau, Bukittinggi, Pagaruyung & Maninjau",
      "Transportasi Pariwisata AC Privat & Driver Lokal",
      "Akomodasi Pilihan Sesuai Durasi Perjalanan",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 1050000,
    extraDayPriceIdr: 300000, // e.g. 3H2M = 1.350.000, 4H3M = 1.650.000
    capacity: 20,
  },
  "lembah-harau": {
    routeKey: "lembah-harau",
    destinationSlug: "lembah-harau",
    title: "Harau Valley Escape",
    locationBadge: "Lembah Harau · Lima Puluh Kota",
    imageSrc: "/images/destinations/harau-valley.jpg",
    imageAlt: "Tebing granit dan air terjun Lembah Harau",
    inclusions: [
      "Eksplorasi Lembah Harau, Sarasah Bunta & Kelok Sembilan",
      "Transportasi AC & Pemandu Lokal",
      "Akomodasi Bernuansa Alam Sesuai Durasi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 950000,
    extraDayPriceIdr: 300000, // 3H2M = Rp1.250.000 (matches PRD Harau Valley Escape 3D2N!)
    capacity: 20,
  },
  "danau-maninjau": {
    routeKey: "danau-maninjau",
    destinationSlug: "danau-maninjau",
    title: "Danau Maninjau & Puncak Lawang Retreat",
    locationBadge: "Danau Maninjau · Agam",
    imageSrc: "/images/destinations/lake-maninjau.jpg",
    imageAlt: "Panorama kaldera Danau Maninjau dari ketinggian Agam",
    inclusions: [
      "Panorama Puncak Lawang, Kelok 44 & Pesisir Danau Maninjau",
      "Transportasi Pariwisata Nyaman & Driver Lokal",
      "Akomodasi Tepi Danau / Dataran Tinggi Agam",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 950000,
    extraDayPriceIdr: 275000,
    capacity: 20,
  },
  bukittinggi: {
    routeKey: "bukittinggi",
    destinationSlug: "bukittinggi",
    title: "Minangkabau Heritage Trip",
    locationBadge: "Bukittinggi & Ngarai Sianok",
    imageSrc: "/images/destinations/bukittinggi.jpg",
    imageAlt: "Jam Gadang Bukittinggi Sumatera Barat",
    inclusions: [
      "Tur Jam Gadang, Ngarai Sianok & Kuliner Bukittinggi",
      "Transportasi Pariwisata Nyaman",
      "Hotel Pilihan di Pusat Kota Bukittinggi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 950000, // 2H1M = Rp950.000 (matches PRD Minangkabau Heritage Trip 2D1N!)
    extraDayPriceIdr: 275000,
    capacity: 20,
  },
  "istano-basa-pagaruyung": {
    routeKey: "istano-basa-pagaruyung",
    destinationSlug: "istano-basa-pagaruyung",
    title: "Istano Pagaruyung & Tanah Datar Royal Heritage",
    locationBadge: "Istano Pagaruyung · Tanah Datar",
    imageSrc: "/images/destinations/pagaruyung.jpg",
    imageAlt: "Arsitektur Rumah Gadang Istano Basa Pagaruyung",
    inclusions: [
      "Kunjungan Istano Basa Pagaruyung, Danau Singkarak & Desa Tenun",
      "Transportasi Pariwisata AC & Pemandu Budaya",
      "Akomodasi Pilihan Sesuai Durasi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 950000,
    extraDayPriceIdr: 275000,
    capacity: 20,
  },
  "kepulauan-mentawai": {
    routeKey: "kepulauan-mentawai",
    destinationSlug: "kepulauan-mentawai",
    title: "Mentawai Island Adventure",
    locationBadge: "Kepulauan Mentawai · Sumatera Barat",
    imageSrc: "/images/destinations/mentawai.jpg",
    imageAlt: "Laguna tropis jernih di Kepulauan Mentawai",
    inclusions: [
      "Tiket Kapal Cepat Padang–Mentawai PP (Sample)",
      "Island Hopping, Snorkeling Laguna & Peralatan",
      "Eco-Resort / Homestay Tepi Pantai Sesuai Durasi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 2500000,
    extraDayPriceIdr: 500000, // 4H3M = Rp3.500.000 (matches PRD Mentawai Island Adventure 4D3N!)
    capacity: 16,
  },
  bandung: {
    routeKey: "bandung",
    destinationSlug: "bandung",
    title: "Bandung Highland & Tea Escape",
    locationBadge: "Lembang & Dago · Jawa Barat",
    imageSrc: "/images/destinations/bandung.jpg",
    imageAlt: "Perkebunan teh hijau Lembang Bandung",
    inclusions: [
      "Wisata Lembang, Kebun Teh, Dago & Kawah Putih",
      "Transportasi Pariwisata AC Privat & Driver Berpengalaman",
      "Akomodasi Pilihan Sesuai Durasi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 980000,
    extraDayPriceIdr: 320000,
    capacity: 22,
  },
  jakarta: {
    routeKey: "jakarta",
    destinationSlug: "jakarta",
    title: "Jakarta Metropolitan & Heritage",
    locationBadge: "Kota Jakarta · DKI Jakarta",
    imageSrc: "/images/destinations/jakarta.jpg",
    imageAlt: "Panorama Bundaran HI dan Monas Jakarta",
    inclusions: [
      "City Tour Monas, Bundaran HI, Kota Tua & Kuliner Nusantara",
      "Transportasi Pariwisata AC Privat & Antar-Jemput Hotel/Bandara",
      "Akomodasi Pilihan Sesuai Durasi",
      "Free Drone Dokumentasi (contoh fasilitas)",
    ],
    baseTwoDayPriceIdr: 850000,
    extraDayPriceIdr: 300000,
    capacity: 24,
  },
};

export function resolveRoutePlan(
  destinationSlug?: string,
  packageSlug?: string
): RoutePlanDescriptor {
  if (packageSlug) {
    const pkg = DEMO_TOUR_PACKAGES.find((p) => p.slug === packageSlug);
    if (pkg && ROUTE_PLANS[pkg.destinationSlug]) {
      return ROUTE_PLANS[pkg.destinationSlug];
    }
  }
  if (destinationSlug && ROUTE_PLANS[destinationSlug]) {
    return ROUTE_PLANS[destinationSlug];
  }
  return ROUTE_PLANS.all;
}

export function getAllRouteOptions(): Array<{
  slug: string;
  label: string;
  plan: RoutePlanDescriptor;
}> {
  return [
    {
      slug: "all",
      label: "Semua Destinasi Pilihan",
      plan: ROUTE_PLANS.all,
    },
    ...WEST_SUMATRA_DESTINATIONS.map((d) => ({
      slug: d.slug,
      label: d.name,
      plan: ROUTE_PLANS[d.slug] ?? ROUTE_PLANS.all,
    })),
  ];
}

export function formatDurationDaysNights(totalDays: number): string {
  const safeDays = Math.max(1, totalDays);
  if (safeDays === 1) return "1 Hari (One Day Trip)";
  return `${safeDays} Hari ${safeDays - 1} Malam`;
}

export function formatIndonesianShortDate(isoDate: string): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  return `${DAY_HEADERS[dateObj.getDay()]}, ${d} ${SHORT_MONTHS[m - 1]} ${y}`;
}

export function formatIndonesianDateRange(
  startDate: string,
  endDate: string
): string {
  if (!startDate && !endDate) return "";
  if (startDate && !endDate) {
    const [y, m, d] = startDate.split("-").map(Number);
    return `${d} ${SHORT_MONTHS[m - 1]} ${y} – Pilih akhir`;
  }
  const [y1, m1, d1] = startDate.split("-").map(Number);
  const [y2, m2, d2] = endDate.split("-").map(Number);
  if (!y1 || !y2) return `${startDate} – ${endDate}`;

  if (y1 === y2 && m1 === m2) {
    if (d1 === d2) return `${d1} ${SHORT_MONTHS[m1 - 1]} ${y1}`;
    return `${d1} – ${d2} ${SHORT_MONTHS[m1 - 1]} ${y1}`;
  }
  if (y1 === y2) {
    return `${d1} ${SHORT_MONTHS[m1 - 1]} – ${d2} ${SHORT_MONTHS[m2 - 1]} ${y1}`;
  }
  return `${d1} ${SHORT_MONTHS[m1 - 1]} ${y1} – ${d2} ${SHORT_MONTHS[m2 - 1]} ${y2}`;
}

export function getDayCountInRange(
  startDate: string,
  endDate: string
): number {
  if (!startDate) return 0;
  const effectiveEnd = endDate || startDate;
  const [y1, m1, d1] = startDate.split("-").map(Number);
  const [y2, m2, d2] = effectiveEnd.split("-").map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  if (t2 < t1) return 0;
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24)) + 1;
}

export function listIsoDatesInRange(
  startDate: string,
  endDate: string
): string[] {
  if (!startDate) return [];
  const effectiveEnd = endDate || startDate;
  const [y1, m1, d1] = startDate.split("-").map(Number);
  const [y2, m2, d2] = effectiveEnd.split("-").map(Number);
  const startUtc = Date.UTC(y1, m1 - 1, d1);
  const endUtc = Date.UTC(y2, m2 - 1, d2);
  if (endUtc < startUtc) return [];

  const dates: string[] = [];
  const oneDayMs = 24 * 60 * 60 * 1000;
  for (let cur = startUtc; cur <= endUtc; cur += oneDayMs) {
    const dt = new Date(cur);
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(dt.getUTCDate()).padStart(2, "0");
    dates.push(`${yy}-${mm}-${dd}`);
  }
  return dates;
}

/**
 * Deterministic daily sample slot calculator so every single non-past date on the
 * calendar has an explicit, consistent seat count for the selected route/destination.
 */
export function getDailySlotSnapshot(
  isoDate: string,
  destinationSlug: string = "all"
): DailySlotSnapshot {
  const plan = resolveRoutePlan(destinationSlug);
  const capacity = plan.capacity;

  if (GLOBAL_FULL_DATES.has(isoDate)) {
    return {
      date: isoDate,
      capacity,
      availableSeats: 0,
      status: "Fully Booked",
    };
  }

  const [y, m, d] = isoDate.split("-").map(Number);
  // Route-specific deterministic seed so each destination has realistic variation
  let routeSeed = 0;
  for (let i = 0; i < plan.routeKey.length; i++) {
    routeSeed += plan.routeKey.charCodeAt(i);
  }

  const hash = (y * 37 + m * 19 + d * 13 + routeSeed) % 17;

  // Deterministic limited-seat days (~20% of dates) vs normal available days
  let availableSeats: number;
  if (
    isoDate === "2026-12-20" ||
    isoDate === "2026-12-26" ||
    isoDate === "2026-12-30" ||
    isoDate === "2027-01-10" ||
    isoDate === "2027-01-21" ||
    isoDate === "2027-01-30" ||
    hash === 0 ||
    hash === 5
  ) {
    availableSeats = 2 + (hash % 4); // 2..5 seats (Limited Seats)
  } else {
    const maxOpen = capacity === 16 ? 14 : 16;
    availableSeats = Math.min(maxOpen, 8 + (hash % 9)); // 8..16 seats (Available)
  }

  return {
    date: isoDate,
    capacity,
    availableSeats,
    status: availableSeats <= 5 ? "Limited Seats" : "Available",
  };
}

export function calculatePricePerPax(
  plan: RoutePlanDescriptor,
  totalDays: number
): number {
  const safeDays = Math.max(1, totalDays);
  if (safeDays === 1) {
    return Math.round((plan.baseTwoDayPriceIdr * 0.7) / 25000) * 25000;
  }
  return plan.baseTwoDayPriceIdr + (safeDays - 2) * plan.extraDayPriceIdr;
}

/**
 * Single source of truth used identically by Calendar, Hero Search Bar,
 * /booking Checkout, Participant Review Modal, and Payment Screens.
 */
export function evaluateTripSelection(params: {
  destinationSlug?: string;
  packageSlug?: string;
  startDate: string;
  endDate: string;
  participants: number;
}): EvaluatedTripSelection {
  const route = resolveRoutePlan(params.destinationSlug, params.packageSlug);
  const startDate = params.startDate || "2026-12-15";
  const endDate = params.endDate || startDate;
  const participants = Math.max(1, params.participants || 2);

  const dates = listIsoDatesInRange(startDate, endDate);
  const totalDays = Math.max(1, dates.length);
  const durationLabel = formatDurationDaysNights(totalDays);

  const dailySnapshots = dates.map((iso) =>
    getDailySlotSnapshot(iso, route.destinationSlug)
  );

  const fullDatesInRange = dailySnapshots
    .filter((s) => s.availableSeats === 0)
    .map((s) => s.date);

  const minAvailableSeats =
    dailySnapshots.length > 0
      ? Math.min(...dailySnapshots.map((s) => s.availableSeats))
      : route.capacity;

  let rangeStatus: "Available" | "Limited Seats" | "Fully Booked" = "Available";
  if (minAvailableSeats === 0) {
    rangeStatus = "Fully Booked";
  } else if (minAvailableSeats <= 5) {
    rangeStatus = "Limited Seats";
  }

  const pricePerPaxIdr = calculatePricePerPax(route, totalDays);
  const baseSubtotalIdr = pricePerPaxIdr * participants;

  let canBook = Boolean(params.startDate && params.endDate);
  let blockingReason: string | null = null;

  if (fullDatesInRange.length > 0) {
    canBook = false;
    const formattedFull = fullDatesInRange
      .slice(0, 2)
      .map((d) => formatIndonesianShortDate(d))
      .join(", ");
    blockingReason = `Terdapat tanggal yang sudah PENUH di dalam rentang ini (${formattedFull}). Silakan pilih rentang tanggal yang seluruh harinya tersedia.`;
  } else if (minAvailableSeats < participants) {
    canBook = false;
    blockingReason = `Sisa kuota pada rentang ini (${minAvailableSeats} kursi) kurang dari jumlah peserta (${participants} orang).`;
  }

  return {
    route,
    startDate,
    endDate,
    totalDays,
    durationLabel,
    participants,
    pricePerPaxIdr,
    baseSubtotalIdr,
    dailySnapshots,
    minAvailableSeats,
    capacity: route.capacity,
    fullDatesInRange,
    rangeStatus,
    canBook,
    blockingReason,
  };
}
