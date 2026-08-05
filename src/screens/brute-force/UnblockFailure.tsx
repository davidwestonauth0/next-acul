import React, { useState } from "react";
import BruteForceProtectionUnblockFailure from "@auth0/auth0-acul-js/brute-force-protection-unblock-failure";
import { AuthScreen } from "../../components/ui";

const UnblockFailure: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblockFailure());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const errorType = manager.screen.data?.errorType;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Unable to unblock"}
      title={texts.title ?? "We couldn't unblock your account"}
      subtitle={
        texts.description ??
        "The unblock link may have expired or already been used. Please request a new one or contact support."
      }
      errors={manager.transaction.errors}
    >
      {errorType && (
        <p className="text-xs text-muted-foreground font-mono">
          {texts.errorTypeText ?? "Reference"}: {errorType}
        </p>
      )}
    </AuthScreen>
  );
};

export default UnblockFailure;
