import React, { useState } from "react";
import ConfirmationInstance from "@auth0/auth0-acul-js/confirmation";
import { AuthScreen, Button, IdentityField } from "../../components/ui";
import { formatDisplayedPhone } from "../../lib/identifierField";

const Confirmation: React.FC = () => {
  const [manager] = useState(() => new ConfirmationInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = (manager.screen.data ?? {}) as {
    email?: string;
    username?: string;
    phone?: string;
    phoneNumber?: string;
  };

  const rawPhone = data.phone ?? data.phoneNumber;
  const formattedPhone = rawPhone ? formatDisplayedPhone(rawPhone, manager) : undefined;
  const identifier =
    data.email ??
    data.username ??
    formattedPhone ??
    manager.user?.email ??
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";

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
      eyebrow={texts.logoAltText ?? "Security verification"}
      title={texts.title ?? "Confirmation"}
      subtitle={texts.description}
      errors={manager.transaction.errors}
    >
      {identifier && (
        <IdentityField
          label={texts.accountPlaceholder ?? "Account"}
          value={identifier}
        />
      )}

      <Button
        type="button"
        onClick={handleContinue}
        loading={submitting}
      >
        {texts.buttonText ?? texts.continueButtonText ?? "Continue"}
      </Button>
    </AuthScreen>
  );
};

export default Confirmation;
