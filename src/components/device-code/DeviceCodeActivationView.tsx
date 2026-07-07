import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../ui";

type DeviceCodeActivationViewProps = {
  deviceCodeActivationManager: any;
};

export const DeviceCodeActivationView: React.FC<DeviceCodeActivationViewProps> = ({
  deviceCodeActivationManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (deviceCodeActivationManager.screen?.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      await deviceCodeActivationManager.continue(code);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={deviceCodeActivationManager}
      eyebrow={texts.logoAltText ?? "Device activation"}
      title={texts.title ?? "Activate your device"}
      subtitle={texts.description ?? "Enter the code shown on your device to continue."}
      errors={deviceCodeActivationManager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "Activation code"}
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
