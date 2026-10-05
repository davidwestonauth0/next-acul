import React, { useState } from "react";
import { AuthScreen, Button, SecondaryLink } from "../ui";

type OrgPickerViewProps = {
  orgPickerManager: any;
  onContinue: (organization: string) => void;
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({
  orgPickerManager,
  onContinue,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (orgPickerManager.screen.texts ?? {}) as Record<string, string>;
  const organizations = orgPickerManager.user?.organizations ?? [];
  // Consistent with OrgSelectView: continueTextB2C is only rendered when the
  // organization is optional for this transaction (organization.usage === "allow") —
  // skipOrganizationSelection() is rejected by the server otherwise.
  const canSkip = orgPickerManager.organization?.usage === "allow";

  const handleSelect = async (organizationId: string) => {
    setSubmitting(true);
    try {
      await onContinue(organizationId);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = async () => {
    setSubmitting(true);
    try {
      await orgPickerManager.skipOrganizationSelection();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={orgPickerManager}
      eyebrow={texts.logoAltText ?? "Organization"}
      title={texts.title ?? "Choose an Organization"}
      subtitle={texts.loggedInText}
    >
      <div className="grid gap-2.5">
        {organizations.map((org: { organizationId?: string; organizationName?: string; displayName?: string }) => (
          <Button
            key={org.organizationId}
            variant="secondary"
            disabled={submitting}
            onClick={() => org.organizationId && handleSelect(org.organizationId)}
          >
            {org.displayName ?? org.organizationName ?? org.organizationId}
          </Button>
        ))}
      </div>
      {canSkip && (
        <SecondaryLink
          label={texts.continueTextB2C ?? "Continue with personal account"}
          onClick={handleSkip}
          className="mt-3"
        />
      )}
    </AuthScreen>
  );
};
