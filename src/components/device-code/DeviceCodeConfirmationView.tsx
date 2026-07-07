import React, { useState } from "react";
import { AuthScreen, Button, Input } from "../ui";

type DeviceCodeConfirmationViewProps = {
  deviceCodeConfirmationManager: any;
};

export const DeviceCodeConfirmationView: React.FC<DeviceCodeConfirmationViewProps> = ({
  deviceCodeConfirmationManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (deviceCodeConfirmationManager.screen?.texts ?? {}) as Record<string, string>;
  const textCode = deviceCodeConfirmationManager.screen?.data?.textCode ?? "";

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await deviceCodeConfirmationManager.confirm();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async () => {
    setSubmitting(true);
    try {
      await deviceCodeConfirmationManager.cancel();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={deviceCodeConfirmationManager}
      eyebrow={texts.logoAltText ?? "Device activation"}
      title={texts.title ?? "Confirm the code"}
      subtitle={texts.description ?? "Confirm this is the code shown on your device."}
      errors={deviceCodeConfirmationManager.transaction.errors}
    >
      <Input
        name="code"
        label={texts.placeholder ?? "Code on your device"}
        value={textCode}
        readOnly
        disabled
      />
      <Button onClick={handleConfirm} loading={submitting}>
        {texts.buttonText ?? "Confirm"}
      </Button>
      <div className="mt-3">
        <Button variant="ghost" onClick={handleCancel} disabled={submitting}>
          {texts.cancelButtonText ?? "Cancel"}
        </Button>
      </div>
    </AuthScreen>
  );
};
