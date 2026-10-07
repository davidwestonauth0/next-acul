import React, { createContext, useContext, useEffect, useMemo } from "react";
import { brands, resolveBrand, type Brand } from "./brands";
import { hexToRgbTriplet } from "../lib/color";
import { getOrganizationBranding } from "../lib/orgBranding";

const BrandContext = createContext<Brand>(brands[0]);

export const useBrand = () => useContext(BrandContext);

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const brand = useMemo(() => {
    const base =
      typeof window === "undefined"
        ? brands[0]
        : resolveBrand(window.location.hostname, new URLSearchParams(window.location.search).get("brand"));

    // Organization branding (set per-Organization in the Auth0 dashboard) overrides the
    // hostname-resolved brand when present — e.g. a B2B tenant's partner portal reached
    // via an org-scoped login should show that organization's own logo/colors rather than
    // the app-wide default, even though both run on the same domain. Only the fields
    // Auth0 actually supports at the organization level (logo, primary/accent color, page
    // background) are overridden; everything else (hero image, copy, legal text) is still
    // the static per-domain brand, since organizations don't carry their own marketing copy.
    const orgBranding = getOrganizationBranding();
    if (!orgBranding) return base;
    return {
      ...base,
      ...(orgBranding.logoUrl && { logoUrl: orgBranding.logoUrl }),
      ...(orgBranding.colors.primary && { accent: orgBranding.colors.primary }),
      ...(orgBranding.colors.pageBackground && { pageBackground: orgBranding.colors.pageBackground }),
    };
  }, []);

  useEffect(() => {
    // Tailwind's color tokens are declared as `rgb(var(--x) / <alpha-value>)` (see
    // tailwind.config.js) so opacity modifiers like `ring-ring/30` keep working — that form
    // requires each variable to hold an "R G B" triplet, not a hex string. A color that
    // doesn't parse as hex (e.g. an unexpected format from Organization branding) is
    // skipped rather than set, leaving Tailwind's own CSS-level fallback in the token
    // definition (also a triplet) in effect instead of silently breaking opacity syntax.
    const accentRgb = hexToRgbTriplet(brand.accent);
    if (accentRgb) document.documentElement.style.setProperty("--brand-accent", accentRgb);
    const pageBackgroundRgb = hexToRgbTriplet(brand.pageBackground);
    if (pageBackgroundRgb) {
      document.documentElement.style.setProperty("--brand-page-background", pageBackgroundRgb);
    }
  }, [brand]);

  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
};
