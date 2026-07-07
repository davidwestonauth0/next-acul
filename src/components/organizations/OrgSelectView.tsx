import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../ui";

type OrgSelectViewProps = {
  orgSelectManager: any;
  onContinue: (org: string) => void;
};

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({
  orgSelectManager,
  onContinue,
}) => {
  const orgRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (orgSelectManager.screen.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const org = orgRef.current?.value ?? "";
      await onContinue(org);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={orgSelectManager}
      eyebrow={texts.logoAltText ?? "Organization"}
      title={texts.title ?? "Choose your organization"}
      subtitle={texts.description ?? "Enter the name of the organization you want to sign in to."}
      errors={orgSelectManager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={orgRef}
          name="organization"
          label={texts.placeholder ?? "Organization name"}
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
