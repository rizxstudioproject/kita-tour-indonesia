export type PackageCategory =
  | "Semua"
  | "Alam"
  | "Budaya"
  | "Petualangan"
  | "Keluarga";

export type AvailabilityStatus =
  | "Available"
  | "Limited Seats"
  | "Fully Booked"
  | "Closed"
  | "Cancelled";

export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  locationLabel: string;
  imageSrc: string;
  imageAlt: string;
  videoPreviewTitle: string;
  videoPreviewSummary: string;
}

export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: string;
  province: string;
  tagline: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  samplePackagesCount: number;
  isDemo: true;
}

export interface TourPackageItem {
  id: string;
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  category: Exclude<PackageCategory, "Semua">;
  durationLabel: string;
  minParticipants: number;
  demoPriceIdr: number;
  demoCapacity: number;
  demoAvailableSeats: number;
  availabilityStatus: AvailabilityStatus;
  badgeLabel?: string;
  nextSampleDate: string;
  summary: string;
  highlights: string[];
  inclusions: string[];
  imageSrc: string;
  imageAlt: string;
  isDemo: true;
}

export interface TrustProposition {
  id: string;
  metric: string;
  title: string;
  description: string;
  iconName: "shield" | "calendar" | "compass" | "users";
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  originCity: string;
  packageTitle: string;
  rating: number;
  quote: string;
  isDemo: true;
}

export interface SearchFilterState {
  destination: string;
  startDate: string;
  endDate: string;
  participants: number;
}

export interface DepartureDateSlot {
  date: string; // YYYY-MM-DD
  destinationSlug: string;
  packageSlug: string;
  packageTitle: string;
  capacity: number;
  availableSeats: number;
  status: "Available" | "Limited Seats" | "Fully Booked";
  samplePriceIdr: number;
  isDemo: true;
}

export interface CalendarHoliday {
  date: string; // YYYY-MM-DD
  dayOfMonth: number;
  yearMonth: string; // YYYY-MM
  name: string;
}

export interface WelcomePromoConfig {
  code: string;
  badgeText: string;
  headline: string;
  subheadline: string;
  highlightTag: string;
  highlightTitle: string;
  highlightSubtitle: string;
  highlightCaption: string;
  ctaLabel: string;
  disclaimer: string;
  isDemo: true;
}

