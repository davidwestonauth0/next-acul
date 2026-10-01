import React from "react";
import Turnstile from "react-turnstile";

type CaptchaProps = {
  siteKey: string;
  /** Receives the verified Turnstile token; pass it into the SDK call. */
  onVerify: (token: string) => void;
};

/**
 * Cloudflare Turnstile widget for ACUL screens whose SDK option interface
 * accepts a `captcha` value. The verified token is lifted to the caller via
 * `onVerify` so it flows through React state rather than being read back
 * out of a plain text input.
 */
export const Captcha: React.FC<CaptchaProps> = ({ siteKey, onVerify }) => (
  <div className="mb-4">
    <Turnstile sitekey={siteKey} onVerify={onVerify} />
  </div>
);
