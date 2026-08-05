import React, { useState } from "react";
import MfaRecoveryCodeChallengeNewCode from "@auth0/auth0-acul-js/mfa-recovery-code-challenge-new-code";
import { AuthScreen, Button } from "../../../components/ui";

const RecoveryCodeChallengeNewCode: React.FC = () => {
  const [manager] = useState(() => new MfaRecoveryCodeChallengeNewCode());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [copied, setCopied] = useState(false);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const code = manager.screen.data?.textCode ?? "";

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await manager.continue();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Recovery code"}
      title={texts.title ?? "Save your recovery code"}
      subtitle={
        texts.description ??
        "Store this recovery code somewhere safe. You'll need it if you ever lose access to your other authentication methods."
      }
      errors={manager.transaction.errors}
    >
      <div className="rounded border border-border bg-secondary px-4 py-5 mb-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
          {texts.codeText ?? "Your recovery code"}
        </p>
        <p className="font-mono text-lg break-all text-foreground">{code}</p>
        <button
          onClick={handleCopy}
          type="button"
          className="acul-link mt-3 text-xs uppercase tracking-[0.16em]"
        >
          {copied ? texts.copiedText ?? "Copied" : texts.copyText ?? "Copy code"}
        </button>
      </div>
      <label className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
        <input
          type="checkbox"
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border accent-accent"
        />
        <span>
          {texts.confirmationText ?? "I've saved this recovery code somewhere safe."}
        </span>
      </label>
      <Button
        onClick={handleContinue}
        loading={submitting}
        disabled={!acknowledged}
      >
        {texts.buttonText ?? "Continue"}
      </Button>
    </AuthScreen>
  );
};

export default RecoveryCodeChallengeNewCode;
