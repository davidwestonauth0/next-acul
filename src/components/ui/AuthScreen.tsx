import React from "react";
import { BrandPanel } from "./BrandPanel";
import { ErrorList } from "./ErrorList";
import { LanguagePicker, type LanguagePickerManager } from "./LanguagePicker";
import { useBrand } from "../../branding/BrandProvider";

type AuthScreenProps = {
  title: string;
  subtitle?: React.ReactNode;
  eyebrow?: string;
  errors?: Array<{ message?: string } | string> | null;
  footer?: React.ReactNode;
  children: React.ReactNode;
  hideBrand?: boolean;
  size?: "sm" | "md" | "lg";
  manager?: LanguagePickerManager;
};

const sizeClass = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-xl",
};

export const AuthScreen: React.FC<AuthScreenProps> = ({
  title,
  subtitle,
  eyebrow,
  errors,
  footer,
  children,
  hideBrand,
  size = "md",
  manager,
}) => {
  const brand = useBrand();
  return (
  <div className="min-h-screen bg-background text-foreground flex">
    {!hideBrand && <BrandPanel />}
    <main className="flex-1 flex flex-col">
      <header className="px-6 pt-8 pb-4 flex items-center justify-between lg:justify-end border-b border-border/60">
        {brand.logoUrl ? (
          <img src={brand.logoUrl} alt={brand.wordmark} className="lg:hidden h-8 w-auto" />
        ) : (
          <span
            className="lg:hidden font-serif text-2xl uppercase font-medium"
            style={{ letterSpacing: brand.mobileHeaderTracking }}
          >
            {brand.wordmark}
          </span>
        )}
        {manager && <LanguagePicker manager={manager} />}
      </header>
      <div className="flex-1 flex items-center justify-center px-6 py-10 lg:py-14">
        <div className={`w-full ${sizeClass[size]}`}>
          {eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-3xl lg:text-4xl leading-tight text-foreground mb-3">
            {title}
          </h1>
          {subtitle && (
            <div className="text-sm text-muted-foreground leading-relaxed mb-6">
              {subtitle}
            </div>
          )}
          <ErrorList errors={errors ?? undefined} />
          {children}
          {footer && (
            <div className="mt-8 pt-6 border-t border-border/70 text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </div>
    </main>
  </div>
  );
};
