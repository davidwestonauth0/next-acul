import React from "react";
import { AuthScreen } from "../ui";

type DeviceCodeActivationAllowedViewProps = {
  deviceCodeActivationAllowedManager: any;
};

export const DeviceCodeActivationAllowedView: React.FC<DeviceCodeActivationAllowedViewProps> = ({
  deviceCodeActivationAllowedManager,
}) => {
  const texts = (deviceCodeActivationAllowedManager.screen?.texts ?? {}) as Record<string, string>;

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
      </p>
    </AuthScreen>
  );
};
