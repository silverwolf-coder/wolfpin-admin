import type { Banner } from "../types/banner.types";

export const dummyBanners: Banner[] = [
  {
    id: "banner-home-hero",
    title: "Silver Wolf Top Up Event",
    subtitle: "Fast, secure, cyber style",
    description: "Promo top up game dengan tema Silver Wolf dan cyber neon.",
    imageUrl:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1400&auto=format&fit=crop",
    linkUrl: "/promos/wolf10",
    placement: "home_hero",
    isActive: true,
    sortOrder: 1,
    startsAt: "2026-01-01",
    endsAt: "2026-12-31",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "banner-home-promo",
    title: "Cyber Promo Weekend",
    subtitle: "Limited time offer",
    description: "Banner promo weekend untuk homepage.",
    imageUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1400&auto=format&fit=crop",
    linkUrl: "/promos/cyber5000",
    placement: "home_promo",
    isActive: true,
    sortOrder: 2,
    startsAt: "2026-01-01",
    endsAt: "2026-12-31",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];