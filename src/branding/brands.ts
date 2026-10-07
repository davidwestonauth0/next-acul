export type Brand = {
  id: string;
  wordmark: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  lede: string;
  legal: string;
  heroImage: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  accent: string;
  pageBackground: string;
  logoUrl?: string;
  mobileHeaderTracking: string;
  domains: string[];
};

export const brands: Brand[] = [
  {
    id: "maison",
    wordmark: "Maison",
    eyebrow: "Member access",
    headlineLine1: "Timeless style,",
    headlineLine2: "modern elegance.",
    lede: "Sign in to access your wardrobe, saved pieces, and curated recommendations from our atelier.",
    legal: "Curated for the modern individual",
    heroImage:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
    gradientFrom: "rgba(43,30,28,0.30)",
    gradientVia: "rgba(43,30,28,0.40)",
    gradientTo: "rgba(43,30,28,0.85)",
    accent: "#ac543f",
    pageBackground: "#fdfbfa",
    mobileHeaderTracking: "0.3em",
    domains: ["maison", "localhost"],
  },
  {
    id: "veridian",
    wordmark: "Veridian",
    eyebrow: "Member portal",
    headlineLine1: "Everyday essentials,",
    headlineLine2: "built to last.",
    lede: "Sign in to manage your locker, track shipments, and access early drops from our workshop.",
    legal: "Crafted for the everyday explorer",
    heroImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    gradientFrom: "rgba(20,38,32,0.30)",
    gradientVia: "rgba(20,38,32,0.45)",
    gradientTo: "rgba(20,38,32,0.88)",
    accent: "#2f6b54",
    pageBackground: "#fdfbfa",
    mobileHeaderTracking: "0.22em",
    domains: ["veridian", "nord"],
  },
];

const DEFAULT_BRAND = brands[0];

export function resolveBrand(hostname: string, override?: string | null): Brand {
  if (override) {
    const byId = brands.find((b) => b.id === override.toLowerCase());
    if (byId) return byId;
  }
  const host = hostname.toLowerCase();
  const match = brands.find((b) => b.domains.some((d) => host.includes(d)));
  return match ?? DEFAULT_BRAND;
}
