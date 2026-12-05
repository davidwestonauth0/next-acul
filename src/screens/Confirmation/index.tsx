import React, { useState } from "react";
import ConfirmationInstance from "@auth0/auth0-acul-js/confirmation";
import { AuthScreen, Button, IdentityField } from "../../components/ui";
import { formatDisplayedPhone } from "../../lib/identifierField";

const Confirmation: React.FC = () => {
  const [manager] = useState(() => new ConfirmationInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState<"confirm" | "cancel" | null>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = (manager.screen.data ?? {}) as { email?: string; username?: string; phone?: string };
  const formattedPhone = data.phone ? formatDisplayedPhone(data.phone, manager) : undefined;
  const identifier =
    data.email ??
    data.username ??
    formattedPhone ??
    manager.user?.email ??
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";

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
      eyebrow={texts.logoAltText ?? "Maison"}
      title={texts.title ?? "Create Your Account"}
      subtitle={texts.description ?? "You don't have an account yet. Please confirm to sign up:"}
      errors={manager.transaction.errors}
      footer={
        <p>
          {texts.bottomText ??
            "If you do not want to create an account, select cancel to return to log in."}
        </p>
      }
    >
      {identifier && (
        <IdentityField
          label={texts.usernameOrEmailPlaceholder ?? "Email"}
          value={identifier}
          edit={
            submitting
              ? undefined
              : {
                  label: texts.cancelButtonText ?? "Edit",
                  onClick: () => submit("cancel"),
                }
          }
        />
      )}
      <div className="space-y-2.5">
        <Button
          onClick={() => submit("confirm")}
          loading={submitting === "confirm"}
          disabled={!!submitting}
        >
          {texts.confirmButtonText ?? "Confirm"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default Confirmation;
