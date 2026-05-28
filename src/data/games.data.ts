import type { Game } from "../types/game.types";

export const dummyGames: Game[] = [
  {
    id: "game-hsr",
    name: "Honkai: Star Rail",
    slug: "honkai-star-rail",
    publisher: "HoYoverse",
    description:
      "Game RPG turn-based bertema galaxy, cocok untuk produk Stellar Jade dan pass.",
    imageUrl:
      "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=800&auto=format&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1400&auto=format&fit=crop",
    isActive: true,
    sortOrder: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "game-mobile-legends",
    name: "Mobile Legends",
    slug: "mobile-legends",
    publisher: "Moonton",
    description:
      "Game MOBA populer untuk top up diamond dan item premium.",
    imageUrl:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1400&auto=format&fit=crop",
    isActive: true,
    sortOrder: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "game-genshin-impact",
    name: "Genshin Impact",
    slug: "genshin-impact",
    publisher: "HoYoverse",
    description:
      "Game open-world anime untuk top up Genesis Crystal dan monthly pass.",
    imageUrl:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=800&auto=format&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    isActive: true,
    sortOrder: 3,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];