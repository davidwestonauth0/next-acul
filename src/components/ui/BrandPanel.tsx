import React from "react";

export const BrandPanel: React.FC = () => (
  <aside
    className="hidden lg:flex lg:w-[44%] xl:w-[48%] relative overflow-hidden"
    style={{
      backgroundImage:
        "url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80)",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/40 to-primary/85" />
    <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-primary-foreground w-full">
      <a
        href="/"
        className="font-serif text-3xl xl:text-4xl tracking-[0.32em] uppercase font-medium"
      >
        Maison
      </a>
      <div className="max-w-md">
        <p className="text-xs uppercase tracking-[0.24em] text-primary-foreground/70 mb-4">
          Member access
        </p>
        <h1 className="font-serif text-4xl xl:text-5xl leading-[1.1] mb-6">
          Timeless style,<br />modern elegance.
        </h1>
        <p className="text-sm xl:text-base text-primary-foreground/80 leading-relaxed">
          Sign in to access your wardrobe, saved pieces, and curated
          recommendations from our atelier.
        </p>
      </div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/60">
        © {new Date().getFullYear()} Maison · Curated for the modern individual
      </p>
    </div>
  </aside>
);
