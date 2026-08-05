import React, { useState } from "react";
import LogoutCompleteInstance from "@auth0/auth0-acul-js/logout-complete";
import { AuthScreen } from "../../components/ui";

const LogoutComplete: React.FC = () => {
  const [manager] = useState(() => new LogoutCompleteInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Signed out"}
      title={texts.title ?? "You've been signed out"}
      subtitle={texts.description ?? "Thanks for visiting. You can safely close this window."}
      errors={manager.transaction.errors}
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? "Sign back in any time to continue where you left off."}
      </div>
    </AuthScreen>
  );
};

export default LogoutComplete;
