import type { Listing } from "@/data/listings";

export const formatPrice = (naira: number) => `₦${naira.toLocaleString()}`;

/** "GRA Phase 2 · 3 bed". Missing or zero values are left out (offices, land). */
export const formatDetails = (listing: Listing) =>
  [
    listing.area,
    listing.bedrooms ? `${listing.bedrooms} bed` : null,
    listing.bathrooms ? `${listing.bathrooms} bath` : null,
  ]
    .filter(Boolean)
    .join(" · ");
