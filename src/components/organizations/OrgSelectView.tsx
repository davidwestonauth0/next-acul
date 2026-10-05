import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input, SecondaryLink } from "../ui";

type OrgSelectViewProps = {
  orgSelectManager: any;
  onContinue: (org: string) => void;
};

// screen.data.organization_discovery mirrors the client's organization_discovery_methods
// setting (["EMAIL"], ["NAME"], or both) — it determines what the user is asked for, not
// a fixed "organization name" field. Defaults to NAME-only, matching Auth0's own fallback
// when a client has no discovery methods configured.
type DiscoveryMode = "EMAIL" | "NAME" | "BOTH";

function getDiscoveryMode(data: Record<string, unknown> | null | undefined): DiscoveryMode {
  const methods = (data?.organization_discovery as string[] | undefined ?? []).map((m) =>
    m.toUpperCase()
  );
  const hasEmail = methods.includes("EMAIL");
  const hasName = methods.includes("NAME") || methods.includes("ORGANIZATION_NAME");
  if (hasEmail && hasName) return "BOTH";
  if (hasEmail) return "EMAIL";
  return "NAME";
}

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({
  orgSelectManager,
  onContinue,
}) => {
  const orgRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (orgSelectManager.screen.texts ?? {}) as Record<string, string>;
  const discoveryMode = getDiscoveryMode(orgSelectManager.screen.data);
  // continueTextB2C ("Continue with personal account") is documented as only rendered
  // when the organization is optional for this transaction — i.e. organization.usage is
  // "allow", not "require". skipOrganizationSelection() is rejected by the server when
  // the organization is required, so this gate must match that server-side behavior
  // rather than always showing the option.
  const canSkip = orgSelectManager.organization?.usage === "allow";

  const fieldConfig = {
    EMAIL: {
      label: texts.emailPlaceholder ?? "Email address",
      description: texts.emailDescription ?? texts.description,
      type: "email" as const,
    },
    NAME: {
      label: texts.placeholder ?? "Organization name",
      description: texts.description,
      type: "text" as const,
    },
    BOTH: {
      label: texts.nameOrEmailPlaceholder ?? "Organization name or email address",
      description: texts.nameOrEmailDescription ?? texts.description,
      type: "text" as const,
    },
  }[discoveryMode];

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

  const handleSkip = async () => {
    setSubmitting(true);
    try {
      await orgSelectManager.skipOrganizationSelection();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={orgSelectManager}
      eyebrow={texts.logoAltText ?? "Organization"}
      title={texts.title ?? "Choose your organization"}
      subtitle={fieldConfig.description ?? "Enter the name of the organization you want to sign in to."}
      errors={orgSelectManager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={orgRef}
          name="organization"
          type={fieldConfig.type}
          label={fieldConfig.label}
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
        {canSkip && (
          <SecondaryLink
            label={texts.continueTextB2C ?? "Continue with personal account"}
            onClick={handleSkip}
            className="mt-3"
          />
        )}
      </form>
    </AuthScreen>
  );
};
