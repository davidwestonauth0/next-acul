import React from "react";
import { AuthScreen } from "../ui";

type DeviceCodeActivationDeniedViewProps = {
  deviceCodeActivationDeniedManager: any;
};

export const DeviceCodeActivationDeniedView: React.FC<DeviceCodeActivationDeniedViewProps> = ({
  deviceCodeActivationDeniedManager,
}) => {
  const texts = (deviceCodeActivationDeniedManager.screen?.texts ?? {}) as Record<string, string>;

  return (
    <AuthScreen
      manager={deviceCodeActivationDeniedManager}
      eyebrow={texts.logoAltText ?? "Device activation"}
      title={texts.title ?? "Activation denied"}
      subtitle={texts.description ?? "We couldn't activate your device. Please try again from the device."}
      errors={deviceCodeActivationDeniedManager.transaction.errors}
    >
      <p className="text-sm text-muted-foreground">
        {texts.helpText ?? "You can close this window."}
      </p>
    </AuthScreen>
  );
};
