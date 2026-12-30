import { BookingCheckoutClient } from "@/components/booking/BookingCheckoutClient";

interface BookingPageProps {
  searchParams: Promise<{
    dest?: string;
    pkg?: string;
    start?: string;
    end?: string;
    pax?: string;
    promo?: string;
  }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const params = await searchParams;

  return (
    <BookingCheckoutClient
      initialDestination={params.dest || "all"}
      initialPackageSlug={params.pkg || ""}
      initialStartDate={params.start || "2026-12-15"}
      initialEndDate={params.end || "2026-12-18"}
      initialParticipants={Number(params.pax) || 2}
      initialPromoCode={params.promo || "FREEDRONE"}
    />
  );
}
