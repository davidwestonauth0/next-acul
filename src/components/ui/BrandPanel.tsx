import React from "react";
import { useBrand } from "../../branding/BrandProvider";

export const BrandPanel: React.FC = () => {
  const brand = useBrand();
  return (
    <aside
      className="hidden lg:flex lg:w-[44%] xl:w-[48%] relative overflow-hidden"
      style={{
        backgroundImage: `url(${brand.heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${brand.gradientFrom}, ${brand.gradientVia}, ${brand.gradientTo})`,
        }}
      />
      <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-primary-foreground w-full">
        <a href="/">
          {brand.logoUrl ? (
            <img src={brand.logoUrl} alt={brand.wordmark} className="h-10 w-auto" />
          ) : (
            <span className="font-serif text-3xl xl:text-4xl tracking-[0.32em] uppercase font-medium">
              {brand.wordmark}
            </span>
          )}
        </a>
        <div className="max-w-md">
          <p className="text-xs uppercase tracking-[0.24em] text-primary-foreground/70 mb-4">
            {brand.eyebrow}
          </p>
          <h1 className="font-serif text-4xl xl:text-5xl leading-[1.1] mb-6">
            {brand.headlineLine1}
            <br />
            {brand.headlineLine2}
          </h1>
          <p className="text-sm xl:text-base text-primary-foreground/80 leading-relaxed">
            {brand.lede}
          </p>
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/60">
          © {new Date().getFullYear()} {brand.wordmark} · {brand.legal}
        </p>
      </div>
    </aside>
  );
};
