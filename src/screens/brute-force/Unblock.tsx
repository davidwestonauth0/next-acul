import React, { useState } from "react";
import BruteForceProtectionUnblock from "@auth0/auth0-acul-js/brute-force-protection-unblock";
import { AuthScreen, Button } from "../../components/ui";

const Unblock: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblock());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  const handleUnblock = async () => {
    setSubmitting(true);
    try {
      await manager.unblockAccount();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Account locked"}
      title={texts.title ?? "Unblock your account"}
      subtitle={
        texts.description ??
        "We've detected unusual activity on your account. Confirm to unblock and continue signing in."
      }
      errors={manager.transaction.errors}
    >
      <Button onClick={handleUnblock} loading={submitting}>
        {texts.buttonText ?? "Unblock account"}
      </Button>
    </AuthScreen>
  );
};

export default Unblock;
