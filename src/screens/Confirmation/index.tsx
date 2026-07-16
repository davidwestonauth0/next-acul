import React, { useState } from "react";
import ConfirmationInstance from "@auth0/auth0-acul-js/confirmation";
import { AuthScreen, Button, IdentityField } from "../../components/ui";

const Confirmation: React.FC = () => {
  const [manager] = useState(() => new ConfirmationInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState<"confirm" | "cancel" | null>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = (manager.screen.data ?? {}) as { email?: string; username?: string; phone?: string };
  const identifier = data.email ?? data.username ?? data.phone ?? manager.user?.email ?? "";

  const submit = async (action: "confirm" | "cancel") => {
    setSubmitting(action);
    try {
      if (action === "confirm") await manager.proceedToSignup();
      else await manager.goBack();
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Confirm your details"}
      title={texts.title ?? "Create your account?"}
      subtitle={
        texts.description ??
        (identifier
          ? `We couldn't find an account for ${identifier}. Would you like to create one?`
          : "We couldn't find a matching account. Would you like to create one?")
      }
      errors={manager.transaction.errors}
    >
      {identifier && (
        <IdentityField label={texts.usernameOrEmailPlaceholder ?? "Email"} value={identifier} />
      )}
      <div className="space-y-2.5">
        <Button onClick={() => submit("confirm")} loading={submitting === "confirm"} disabled={!!submitting}>
          {texts.confirmButtonText ?? texts.buttonText ?? "Yes, create my account"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => submit("cancel")}
          loading={submitting === "cancel"}
          disabled={!!submitting}
        >
          {texts.backButtonText ?? texts.declineButtonText ?? "No, go back"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default Confirmation;
