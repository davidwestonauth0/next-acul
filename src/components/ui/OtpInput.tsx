import React, { useImperativeHandle, useRef, useState } from "react";
import { cn } from "./cn";

export interface OtpInputHandle {
  value: string;
}

type OtpInputProps = {
  length?: number;
  name?: string;
  label?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  required?: boolean;
};

const sanitize = (raw: string) => raw.replace(/[^0-9a-zA-Z]/g, "");

export const OtpInput = React.forwardRef<OtpInputHandle, OtpInputProps>(
  ({ length = 6, name, label, autoFocus, disabled, required }, ref) => {
    const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

    useImperativeHandle(
      ref,
      () => ({
        get value() {
          return digits.join("");
        },
      }),
      [digits],
    );

    const focusInput = (index: number) => {
      inputRefs.current[Math.max(0, Math.min(index, length - 1))]?.focus();
    };

    const distribute = (startIndex: number, value: string) => {
      setDigits((prev) => {
        const next = [...prev];
        for (let i = 0; i < value.length && startIndex + i < length; i++) {
          next[startIndex + i] = value[i];
        }
        return next;
      });
      focusInput(startIndex + value.length);
    };

    const handleChange = (index: number, rawValue: string) => {
      const value = sanitize(rawValue);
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
        if (digits[index]) {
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
              autoComplete={index === 0 ? "one-time-code" : "off"}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={(e) => handlePaste(index, e)}
              className={cn("acul-input", "min-w-0 flex-1 h-12 text-center text-lg font-medium px-0")}
            />
          ))}
        </div>
      </div>
    );
  },
);
OtpInput.displayName = "OtpInput";
