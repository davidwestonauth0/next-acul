import React, { useState } from "react";
import { Globe } from "lucide-react";
import { cn } from "./cn";

export interface LanguagePickerManager {
  tenant: { enabledLocales: string[] | null };
  transaction: { locale: string };
  changeLanguage(options: { language: string; persist?: "session" }): Promise<void>;
}

type LanguagePickerProps = {
  manager: LanguagePickerManager;
  className?: string;
};

function displayName(locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
  } catch {
    return locale;
  }
}

export const LanguagePicker: React.FC<LanguagePickerProps> = ({ manager, className }) => {
  const [changing, setChanging] = useState(false);
  const locales = manager.tenant.enabledLocales ?? [];

  if (locales.length < 2) return null;

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const language = e.target.value;
    setChanging(true);
    try {
      await manager.changeLanguage({ language, persist: "session" });
    } finally {
      setChanging(false);
    }
  };

  return (
    <label
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground",
        className,
      )}
    >
      <Globe className="w-3.5 h-3.5" aria-hidden />
      <span className="sr-only">Language</span>
      <select
        value={manager.transaction.locale}
        onChange={handleChange}
        disabled={changing}
        className="bg-transparent border-none text-[11px] uppercase tracking-[0.16em] text-muted-foreground focus:outline-none disabled:opacity-50"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {displayName(locale)}
          </option>
        ))}
      </select>
    </label>
  );
};
