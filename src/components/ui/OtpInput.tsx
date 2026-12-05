import React, { useImperativeHandle, useRef, useState } from "react";
import { cn } from "./cn";

export type OtpInputHandle = {
  value: string;
  focus: () => void;
  clear: () => void;
};

export type OtpInputProps = {
  length?: number;
  name?: string;
  label?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: "one-time-code" | "off";
};

const sanitize = (raw: string) => raw.replace(/[^0-9a-zA-Z]/g, "");

export const OtpInput = React.forwardRef<OtpInputHandle, OtpInputProps>(
  (
    {
      length = 6,
      name,
      label,
      autoFocus,
      disabled,
      required,
      autoComplete = "one-time-code",
    },
    ref
  ) => {
    const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

    const focusInput = (index: number) => {
      const target = inputRefs.current.at(index);
      target?.focus();
      target?.select();
    };

    useImperativeHandle(ref, () => ({
      get value() {
        return digits.join("");
      },
      focus: () => focusInput(0),
      clear: () => setDigits(Array(length).fill("")),
    }));

    const distribute = (startIndex: number, raw: string) => {
      const chars = sanitize(raw).split("");
      if (!chars.length) return;
      setDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, offset) => {
          const idx = startIndex + offset;
          if (idx < length) next[idx] = ch;
        });
        return next;
      });
      const nextFocus = Math.min(startIndex + chars.length, length - 1);
      focusInput(nextFocus);
    };

    const handleChange = (index: number, raw: string) => {
      const value = sanitize(raw);
      if (value.length > 1) {
        distribute(index, value);
        return;
      }
      setDigits((prev) => {
        const next = [...prev];
        next[index] = value;
        return next;
      });
      if (value && index < length - 1) focusInput(index + 1);
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        if (digits.at(index)) {
          setDigits((prev) => {
            const next = [...prev];
            next[index] = "";
            return next;
          });
        } else if (index > 0) {
          setDigits((prev) => {
            const next = [...prev];
            next[index - 1] = "";
            return next;
          });
          focusInput(index - 1);
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault();
        focusInput(index - 1);
      } else if (e.key === "ArrowRight" && index < length - 1) {
        e.preventDefault();
        focusInput(index + 1);
      }
    };

    const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
      const pasted = sanitize(e.clipboardData.getData("text"));
      if (!pasted) return;
      e.preventDefault();
      distribute(index, pasted);
    };

    return (
      <div className="mb-4">
        {label && <label className="acul-label">{label}</label>}
        <div className="flex gap-2" role="group" aria-label={label}>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              autoFocus={autoFocus && index === 0}
              disabled={disabled}
              required={required && index === 0}
              name={index === 0 ? name : undefined}
              autoComplete={index === 0 ? autoComplete : "off"}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={(e) => handlePaste(index, e)}
              className={cn("acul-input", "min-w-0 flex-1 h-12 text-center text-lg font-medium px-0")}
            />
          ))}
        </div>
      </div>
    );
  }
);

OtpInput.displayName = "OtpInput";
