import React, { useEffect, useState } from "react";
import { AuthScreen, Button } from "../ui";

const AUTO_CLOSE_SECONDS = 5;

type DeviceCodeActivationAllowedViewProps = {
  deviceCodeActivationAllowedManager: any;
};

export const DeviceCodeActivationAllowedView: React.FC<DeviceCodeActivationAllowedViewProps> = ({
  deviceCodeActivationAllowedManager,
}) => {
  const texts = (deviceCodeActivationAllowedManager.screen?.texts ?? {}) as Record<string, string>;
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SECONDS);

  const attemptClose = () => {
    // Only succeeds if this tab was opened by script (e.g. window.open()) — browsers
    // silently ignore window.close() on a tab the user navigated to directly. If it's
    // still open a tick later, the button below remains as an explicit fallback (which
    // hits the same restriction, but at least gives the user something to try).
    window.close();
  };

  useEffect(() => {
    if (secondsLeft <= 0) {
      attemptClose();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  return (
    <AuthScreen
      manager={deviceCodeActivationAllowedManager}
      eyebrow={texts.logoAltText ?? "Device activated"}
      title={texts.title ?? "Your device is now connected"}
      subtitle={texts.description ?? "You can return to your device — sign-in is complete."}
      errors={deviceCodeActivationAllowedManager.transaction.errors}
    >
      <p className="text-sm text-muted-foreground">
        {texts.helpText ?? "It's safe to close this window."}
        {secondsLeft > 0 && ` This window will close automatically in ${secondsLeft}s.`}
      </p>
      {secondsLeft <= 0 && (
        <Button className="mt-4" onClick={attemptClose}>
          {texts.closeButtonText ?? "Close this window"}
        </Button>
      )}
    </AuthScreen>
  );
};
