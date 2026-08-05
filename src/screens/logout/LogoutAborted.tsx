import React, { useState } from "react";
import LogoutAbortedInstance from "@auth0/auth0-acul-js/logout-aborted";
import { AuthScreen } from "../../components/ui";

const LogoutAborted: React.FC = () => {
  const [manager] = useState(() => new LogoutAbortedInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Sign out cancelled"}
      title={texts.title ?? "Sign out cancelled"}
      subtitle={texts.description ?? "You're still signed in. You can close this window."}
      errors={manager.transaction.errors}
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? "If this wasn't you, please contact support."}
      </div>
    </AuthScreen>
  );
};

export default LogoutAborted;
