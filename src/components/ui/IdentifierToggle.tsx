import React from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { cn } from "./cn";

type IdentifierToggleOption = {
  value: string;
  label: string;
};

type IdentifierToggleProps = {
  options: IdentifierToggleOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

/** Segmented pill row for picking which identifier type (email/phone/username) to enter — only
 * rendered by callers when more than one type is simultaneously allowed as an alternative. */
export const IdentifierToggle: React.FC<IdentifierToggleProps> = ({ options, value, onChange, disabled }) => (
  <RadioGroup.Root
    value={value}
    onValueChange={onChange}
    disabled={disabled}
    className="mb-4 inline-flex w-full gap-0.5 rounded-md bg-secondary p-1"
  >
    {options.map((option) => (
      <RadioGroup.Item
        key={option.value}
        value={option.value}
        className={cn(
          "flex-1 rounded px-3 py-2 text-sm font-medium transition-colors",
          "text-muted-foreground hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
          "data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-card",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        {option.label}
      </RadioGroup.Item>
    ))}
  </RadioGroup.Root>
);
