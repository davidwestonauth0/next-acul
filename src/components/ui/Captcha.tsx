import React from "react";
import Turnstile from "react-turnstile";

type CaptchaProps = {
  siteKey: string;
  /** Receives the verified Turnstile token (or "" when expired/errored). */
  onVerify: (token: string) => void;
};

export const Captcha: React.FC<CaptchaProps> = ({ siteKey, onVerify }) => (
  <div className="mb-4">
    <Turnstile
      sitekey={siteKey}
      onVerify={onVerify}
      onExpire={() => onVerify("")}
      onError={() => onVerify("")}
      onTimeout={() => onVerify("")}
    />
  </div>
);
