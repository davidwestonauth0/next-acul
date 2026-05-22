import React, { createContext, useContext, useEffect, useMemo } from "react";
import { brands, resolveBrand, type Brand } from "./brands";

const BrandContext = createContext<Brand>(brands[0]);

export const useBrand = () => useContext(BrandContext);

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const brand = useMemo(() => {
    if (typeof window === "undefined") return brands[0];
    const params = new URLSearchParams(window.location.search);
    return resolveBrand(window.location.hostname, params.get("brand"));
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--brand-accent", brand.accent);
  }, [brand]);

  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
};
