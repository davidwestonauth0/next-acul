import React, { useState } from "react";
import LogoutInstance from "@auth0/auth0-acul-js/logout";
import { AuthScreen, Button } from "../../components/ui";

const Logout: React.FC = () => {
  const [manager] = useState(() => new LogoutInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState<"accept" | "deny" | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  const confirm = async (action: "accept" | "deny") => {
    setSubmitting(action);
    try {
      await manager.confirmLogout({ action });
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Sign out"}
      title={texts.title ?? "Sign out of your account?"}
      subtitle={texts.description ?? "You'll need to sign in again to access your account."}
      errors={manager.transaction.errors}
    >
      <div className="space-y-2.5">
        <Button onClick={() => confirm("accept")} loading={submitting === "accept"} disabled={!!submitting}>
          {texts.buttonText ?? "Sign out"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => confirm("deny")}
          loading={submitting === "deny"}
          disabled={!!submitting}
        >
          {texts.declineButtonText ?? "Stay signed in"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default Logout;
